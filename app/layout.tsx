import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import { SiteNav } from "@/components/site-nav"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://skills.rimiscky.fr"),
  title: {
    default: "Skills vidéo et prompts · Rimiscky",
    template: "%s · skills.rimiscky.fr",
  },
  description: "Skills de génération vidéo IA et prompts texte, prêts à copier dans de futurs projets.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <SiteNav />
        {children}
      </body>
    </html>
  )
}
