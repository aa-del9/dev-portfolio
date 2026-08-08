import type { Metadata } from "next"
import { JetBrains_Mono, Lora } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const fontSerif = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
})

export const metadata: Metadata = {
  title: "Aadel Asad — Frontend Engineer",
  description:
    "Frontend engineer at Vyro (Chatly). Leads frontend at Oryns Solutions. Based in Islamabad.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "dark antialiased font-mono",
        fontMono.variable,
        fontSerif.variable,
      )}
    >
      <body className="bg-bg text-text">{children}</body>
    </html>
  )
}
