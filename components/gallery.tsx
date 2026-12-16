"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Search } from "lucide-react"

import { CopyButton } from "@/components/copy-button"
import { PreviewMedia } from "@/components/preview-media"
import type { Entry, Kind } from "@/lib/content"
import { cn } from "@/lib/utils"

const KIND_LABEL: Record<Kind, string> = {
  "skills-video": "Skill vidéo",
  prompts: "Prompt",
}

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()
}

function Chips({
  label,
  all,
  options,
  value,
  onChange,
  capitalize = false,
}: {
  label: string
  all: string
  options: string[]
  value: string | null
  onChange: (value: string | null) => void
  capitalize?: boolean
}) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label={label}>
      {[null, ...options].map((option) => (
        <button
          key={option ?? "all"}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={cn(
            "rounded-full border px-3 py-1 text-xs transition-colors",
            capitalize && "first-letter:uppercase",
            value === option
              ? "border-transparent bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-foreground",
          )}
        >
          {option ?? all}
        </button>
      ))}
    </div>
  )
}

export function Gallery({ entries, showKind = false }: { entries: Entry[]; showKind?: boolean }) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<string | null>(null)
  const [format, setFormat] = useState<string | null>(null)

  const categories = useMemo(
    () => [...new Set(entries.map((e) => e.category))].sort((a, b) => a.localeCompare(b, "fr")),
    [entries],
  )

  const formats = useMemo(
    () => [...new Set(entries.flatMap((e) => (e.format ? [e.format] : [])))].sort(),
    [entries],
  )

  const visible = useMemo(() => {
    const q = normalize(query.trim())
    return entries.filter((entry) => {
      if (category && entry.category !== category) return false
      if (format && entry.format !== format) return false
      if (!q) return true
      const haystack = normalize(
        [entry.title, entry.description, entry.category, entry.tool ?? "", entry.format ?? "", ...entry.variants.map((v) => v.label), ...entry.tags, entry.body].join(" "),
      )
      return q.split(/\s+/).every((word) => haystack.includes(word))
    })
  }, [entries, query, category, format])

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1 sm:max-w-sm">
          <span className="sr-only">Rechercher</span>
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un titre, un outil, un mot du prompt…"
            className="h-9 w-full rounded-md border bg-background pr-3 pl-9 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          />
        </label>
        {categories.length > 1 && (
          <Chips label="Filtrer par catégorie" all="Toutes" options={categories} value={category} onChange={setCategory} />
        )}
      </div>
      {formats.length > 1 && (
        <div className="-mt-3 mb-6">
          <Chips label="Filtrer par format" all="Tous les formats" options={formats} value={format} onChange={setFormat} capitalize />
        </div>
      )}
      {visible.length === 0 ? (
        <p className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
          {entries.length === 0 ? "Aucune fiche pour l'instant." : "Aucun résultat pour cette recherche."}
        </p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((entry) => (
            <li
              key={`${entry.kind}/${entry.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-shadow focus-within:ring-2 focus-within:ring-ring hover:shadow-lg"
            >
              {entry.preview && (
                <div className="aspect-[4/3] overflow-hidden border-b bg-muted">
                  <PreviewMedia src={entry.preview} alt={`Aperçu de ${entry.title}`} className="object-contain" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex flex-wrap items-center gap-1.5 text-xs">
                  {showKind && (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-primary-foreground">
                      {KIND_LABEL[entry.kind]}
                    </span>
                  )}
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-secondary-foreground">
                    {entry.category}
                  </span>
                  {(entry.format || entry.duration) && (
                    <span className="rounded-full border px-2 py-0.5 text-muted-foreground first-letter:uppercase">
                      {[entry.format, entry.duration].filter(Boolean).join(" · ")}
                    </span>
                  )}
                  {entry.tool && <span className="text-muted-foreground">· {entry.tool}</span>}
                  {entry.variants.map((variant) => (
                    <span key={variant.slug} className="rounded-full border border-dashed px-2 py-0.5 text-muted-foreground">
                      {variant.label}
                    </span>
                  ))}
                </div>
                <h2 className="font-medium">
                  {/* Lien étiré : toute la carte ouvre la fiche, le bouton Copier reste au-dessus. */}
                  <Link
                    href={`/${entry.kind}/${entry.slug}`}
                    className="outline-none after:absolute after:inset-0"
                  >
                    {entry.title}
                  </Link>
                </h2>
                {entry.description && (
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{entry.description}</p>
                )}
                {!entry.preview && (
                  <div className="mt-3 rounded-md bg-muted px-3 py-2">
                    <p className="line-clamp-4 font-mono text-xs leading-5 whitespace-pre-line text-muted-foreground">
                      {entry.body}
                    </p>
                  </div>
                )}
                <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                  <div className="flex flex-wrap gap-1">
                    {entry.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-xs text-muted-foreground">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <CopyButton text={entry.body} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
