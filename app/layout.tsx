import type React from "react"
import type { Metadata } from "next"
import { Oxygen } from "next/font/google"
import "./globals.css"

const oxygen = Oxygen({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-oxygen",
  weight: ["300", "400", "700"],
})

export const metadata: Metadata = {
  title: "V9 Furniture - Premium Sofas & Furniture",
  description:
    "Discover premium quality sofas and furniture at V9 Furniture. Get custom quotations for your perfect sofa with fabric and color options.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${oxygen.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
