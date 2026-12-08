import type { Metadata, Viewport } from "next"

import { LenisProvider } from "@/components/providers/LenisProvider"

import "./globals.css"
import "./kristaa.css"

export const metadata: Metadata = {
  title: {
    default: "KRISTAA – Packaged Drinking Water",
    template: "%s – KRISTAA",
  },
  description:
    "KRISTAA packaged drinking water from KGP Beverages, Dharwad, Karnataka. 250 mL, 500 mL and 1 L bottles for homes, shops, hotels and events.",
  icons: {
    icon: "/assets/favicon.png",
    apple: "/assets/apple-touch-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#5A1228",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  )
}
