import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { CopyButton } from "@/components/copy-button"
import { PreviewMedia } from "@/components/preview-media"
import { PromptText } from "@/components/prompt-text"
import { getEntries, getEntry, isKind, KINDS } from "@/lib/content"

const REPO = "https://github.com/Rimiscky/skills-gallery/blob/main"

export const dynamicParams = false

export function generateStaticParams() {
  return getEntries().map((entry) => ({ kind: entry.kind, slug: entry.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/[kind]/[slug]">): Promise<Metadata> {
  const { kind, slug } = await params
  const entry = isKind(kind) ? getEntry(kind, slug) : undefined
  return entry ? { title: entry.title, description: entry.description } : {}
}

export default async function EntryPage({ params }: PageProps<"/[kind]/[slug]">) {
  const { kind, slug } = await params
  const entry = isKind(kind) ? getEntry(kind, slug) : undefined
  if (!entry) notFound()

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav className="mb-6 text-sm">
        <Link href={`/${entry.kind}`} className="text-muted-foreground hover:text-foreground">
          ← {KINDS[entry.kind].label}
        </Link>
      </nav>

      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="mb-1 text-sm text-muted-foreground">
            {entry.category}
            {entry.tool && ` · ${entry.tool}`}
            {entry.format && ` · format ${entry.format}`}
            {entry.duration && ` · ${entry.duration}`}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">{entry.title}</h1>
          {entry.description && <p className="mt-2 text-muted-foreground">{entry.description}</p>}
        </div>
        <CopyButton text={entry.body} size="default" variant="default" label="Copier le texte" />
      </header>

      {entry.preview && (
        <div className="mb-6 flex justify-center overflow-hidden rounded-xl border bg-muted">
          {/* Hauteur plafonnée : les aperçus verticaux (9:16) restent entiers. */}
          <PreviewMedia
            src={entry.preview}
            alt={`Aperçu de ${entry.title}`}
            controls
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />
        </div>
      )}

      <PromptText text={entry.body} />

      {entry.notes && (
        <section className="mt-8">
          <h2 className="mb-2 font-medium">Conseils</h2>
          <p className="text-sm leading-6 whitespace-pre-line text-muted-foreground">{entry.notes}</p>
        </section>
      )}

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-6 text-sm text-muted-foreground">
        <div className="flex flex-wrap gap-2">
          {entry.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
        <a
          href={`${REPO}/content/${entry.kind}/${entry.slug}.md`}
          className="underline-offset-4 hover:underline"
        >
          Modifier la fiche sur GitHub ↗
        </a>
      </footer>
    </main>
  )
}
