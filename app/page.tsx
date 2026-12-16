import { Gallery } from "@/components/gallery"
import { getEntries } from "@/lib/content"

export default function Home() {
  const entries = getEntries()

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="mb-10 max-w-2xl">
        <p className="mb-2 text-sm font-medium text-muted-foreground">skills.rimiscky.fr</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Skills vidéo et prompts</h1>
        <p className="mt-3 text-muted-foreground">
          Workflows de génération vidéo IA et prompts texte, rangés par catégorie. Le bouton
          « Copier » met le texte complet dans le presse-papiers ; les variables entre crochets,
          comme [SUJET], sont à remplacer.
        </p>
      </header>
      <Gallery entries={entries} showKind />
    </main>
  )
}
