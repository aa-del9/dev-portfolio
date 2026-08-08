import type { Metadata } from "next"
import { JetBrains_Mono, Lora } from "next/font/google"

import "./globals.css"
import { getRemoteConfigState } from "@/lib/remote-config"
import { cn } from "@/lib/utils"
import { RemoteConfigStoreProvider } from "@/stores/remote-config-store"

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const remoteConfigValues = await getRemoteConfigState()

  const { isAppDown } = remoteConfigValues.server

  return (
    <html
      lang="en"
      className={cn(
        "dark antialiased font-mono",
        fontMono.variable,
        fontSerif.variable,
      )}
    >
      <body className="bg-bg text-text">
        {isAppDown ? (
          <main className="flex min-h-svh items-center justify-center px-6">
            <p className="font-mono text-sm text-text-dim">
              {"// cooking. back soon."}
            </p>
          </main>
        ) : (
          <RemoteConfigStoreProvider initialState={remoteConfigValues.client}>
            {children}
          </RemoteConfigStoreProvider>
        )}
      </body>
    </html>
  )
}
