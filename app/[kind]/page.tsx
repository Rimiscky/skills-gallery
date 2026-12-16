import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Gallery } from "@/components/gallery"
import { getEntries, isKind, KINDS, kindList } from "@/lib/content"

export const dynamicParams = false

export function generateStaticParams() {
  return kindList.map((kind) => ({ kind }))
}

export async function generateMetadata({ params }: PageProps<"/[kind]">): Promise<Metadata> {
  const { kind } = await params
  return isKind(kind) ? { title: KINDS[kind].label, description: KINDS[kind].description } : {}
}

export default async function KindPage({ params }: PageProps<"/[kind]">) {
  const { kind } = await params
  if (!isKind(kind)) notFound()

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{KINDS[kind].label}</h1>
        <p className="mt-3 text-muted-foreground">{KINDS[kind].description}</p>
      </header>
      <Gallery entries={getEntries(kind)} />
    </main>
  )
}
