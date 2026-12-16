"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const LINKS = [
  { href: "/", label: "Tout" },
  { href: "/skills-video", label: "Skills vidéo" },
  { href: "/prompts", label: "Prompts" },
]

export function SiteNav() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2 sm:h-14 sm:flex-nowrap sm:py-0 sm:px-6">
        <Link href="/" className="font-semibold tracking-tight">
          skills.rimiscky.fr
        </Link>
        <nav aria-label="Sections" className="-mx-2 flex w-full items-center gap-1 overflow-x-auto text-sm sm:mx-0 sm:ml-auto sm:w-auto">
          {/* Lien vers la bibliothèque de composants, site frère. */}
          <a
            href="https://ui.rimiscky.fr"
            className="rounded-md px-2.5 py-1.5 whitespace-nowrap text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            Composants ↗
          </a>
          {LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-2.5 py-1.5 whitespace-nowrap hover:bg-accent hover:text-foreground",
                  active ? "bg-secondary font-medium text-foreground" : "text-muted-foreground",
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
