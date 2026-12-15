import fs from "node:fs"
import path from "node:path"

import matter from "gray-matter"

/**
 * Le contenu vit dans content/<kind>/<slug>.md :
 * l'en-tête YAML décrit la fiche, le corps est le texte copié par le bouton « Copier ».
 */
export const KINDS = {
  "skills-video": {
    label: "Skills vidéo",
    singular: "Skill vidéo",
    description:
      "Workflows et prompts de génération vidéo IA, prêts à coller dans Veo, Kling, Sora, Higgsfield…",
  },
  prompts: {
    label: "Prompts",
    singular: "Prompt",
    description: "Prompts texte réutilisables pour l'écriture, le code, la recherche ou le marketing.",
  },
} as const

export type Kind = keyof typeof KINDS

export const kindList = Object.keys(KINDS) as Kind[]

export function isKind(value: string): value is Kind {
  return value in KINDS
}

export const FORMATS = ["vertical", "horizontal", "carré"] as const
export type Format = (typeof FORMATS)[number]

export type Entry = {
  kind: Kind
  slug: string
  title: string
  description: string
  category: string
  tags: string[]
  /** Outil ou modèle visé (ex. « Veo 3 », « Claude »). */
  tool?: string
  /** Orientation de la vidéo produite. */
  format?: Format
  /** Durée de la vidéo produite, affichée telle quelle (ex. « 30 s »). */
  duration?: string
  /** Image ou vidéo d'aperçu : chemin dans public/ (ex. /previews/x.mp4) ou URL. */
  preview?: string
  /** Conseils d'utilisation affichés sous le texte, non copiés. */
  notes?: string
  /** Date de mise à jour au format AAAA-MM-JJ. */
  updated?: string
  /** Variantes du prompt (After Effects, Premiere Pro…), définies dans content/_variantes/. */
  variants: Variant[]
  /** Texte copié par le bouton. */
  body: string
}

export type Variant = {
  slug: string
  label: string
  description: string
  /** Bloc ajouté à la fin du texte de la fiche quand on copie cette variante. */
  addon: string
}

const CONTENT_DIR = path.join(process.cwd(), "content")

function asString(value: unknown, field: string, file: string, required = false) {
  if (value === undefined || value === null || value === "") {
    if (required) throw new Error(`${file} : le champ « ${field} » est obligatoire.`)
    return undefined
  }
  // YAML transforme 2026-12-15 en Date : on la remet en texte.
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return String(value)
}

const VARIANTS_DIR = path.join(CONTENT_DIR, "_variantes")

function readVariant(slug: string, file: string): Variant {
  const source = path.join(VARIANTS_DIR, `${slug}.md`)
  if (!fs.existsSync(source)) {
    throw new Error(`${file} : la variante « ${slug} » n'existe pas dans content/_variantes/.`)
  }
  const { data, content } = matter(fs.readFileSync(source, "utf8"))
  return {
    slug,
    label: asString(data.label, "label", `content/_variantes/${slug}.md`, true)!,
    description: asString(data.description, "description", source) ?? "",
    addon: content.trim(),
  }
}

/** Texte complet d'une variante : le prompt de la fiche suivi du bloc de la variante. */
export function variantText(entry: Pick<Entry, "body">, variant: Variant) {
  return `${entry.body}\n\n${variant.addon}`
}

function readKind(kind: Kind): Entry[] {
  const dir = path.join(CONTENT_DIR, kind)
  if (!fs.existsSync(dir)) return []

  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md") && !name.startsWith("_"))
    .map((name) => {
      const file = `content/${kind}/${name}`
      const { data, content } = matter(fs.readFileSync(path.join(dir, name), "utf8"))
      const tags = Array.isArray(data.tags) ? data.tags.map(String) : []
      const format = asString(data.format, "format", file)?.toLowerCase()
      if (format && !FORMATS.includes(format as Format)) {
        throw new Error(`${file} : « format » doit valoir ${FORMATS.join(", ")}.`)
      }
      // Un nombre seul est lu comme des secondes : « duration: 30 » donne « 30 s ».
      const duration = typeof data.duration === "number" ? `${data.duration} s` : asString(data.duration, "duration", file)
      return {
        kind,
        slug: name.replace(/\.md$/, ""),
        title: asString(data.title, "title", file, true)!,
        description: asString(data.description, "description", file) ?? "",
        category: asString(data.category, "category", file) ?? "Divers",
        tags,
        tool: asString(data.tool, "tool", file),
        format: format as Format | undefined,
        duration,
        preview: asString(data.preview, "preview", file),
        notes: asString(data.notes, "notes", file),
        updated: asString(data.updated, "updated", file),
        variants: (Array.isArray(data.variants) ? data.variants.map(String) : []).map((slug) =>
          readVariant(slug, file),
        ),
        body: content.trim(),
      }
    })
    .sort(
      (a, b) =>
        (b.updated ?? "").localeCompare(a.updated ?? "") || a.title.localeCompare(b.title, "fr"),
    )
}

export function getEntries(kind?: Kind): Entry[] {
  return kind ? readKind(kind) : kindList.flatMap(readKind)
}

export function getEntry(kind: Kind, slug: string): Entry | undefined {
  return readKind(kind).find((entry) => entry.slug === slug)
}
