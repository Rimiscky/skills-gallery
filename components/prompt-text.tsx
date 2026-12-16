/** Affiche le texte d'une fiche en mettant en évidence les variables [EN_MAJUSCULES] à remplacer. */
export function PromptText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]\n]+\])/g)
  return (
    <pre className="overflow-x-auto rounded-lg bg-muted p-4 font-mono text-sm leading-6 whitespace-pre-wrap">
      <code>
        {parts.map((part, i) =>
          /^\[[^\]\n]+\]$/.test(part) ? (
            <mark
              key={i}
              className="rounded bg-chart-4/25 px-0.5 text-foreground dark:bg-chart-3/25"
            >
              {part}
            </mark>
          ) : (
            part
          ),
        )}
      </code>
    </pre>
  )
}
