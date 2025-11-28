import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

// <CHANGE> Updated metadata for UnlockInMe
export const metadata: Metadata = {
  title: "UnlockIn.Me - Share & Monetize Your Content",
  description: "Upload files and generate shareable links to monetize your content",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#1E3A8A",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
