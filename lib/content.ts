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

export type Entry = {
  kind: Kind
  slug: string
  title: string
  description: string
  category: string
  tags: string[]
  /** Outil ou modèle visé (ex. « Veo 3 », « Claude »). */
  tool?: string
  /** Image ou vidéo d'aperçu : chemin dans public/ (ex. /previews/x.mp4) ou URL. */
  preview?: string
  /** Conseils d'utilisation affichés sous le texte, non copiés. */
  notes?: string
  /** Date de mise à jour au format AAAA-MM-JJ. */
  updated?: string
  /** Texte copié par le bouton. */
  body: string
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
      return {
        kind,
        slug: name.replace(/\.md$/, ""),
        title: asString(data.title, "title", file, true)!,
        description: asString(data.description, "description", file) ?? "",
        category: asString(data.category, "category", file) ?? "Divers",
        tags,
        tool: asString(data.tool, "tool", file),
        preview: asString(data.preview, "preview", file),
        notes: asString(data.notes, "notes", file),
        updated: asString(data.updated, "updated", file),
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
