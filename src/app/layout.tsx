import type { Metadata, Viewport } from "next"
import Script from "next/script"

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
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/favicon.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/assets/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: "#5A1228",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

/** Freeze --vh before paint so #range / pin heights don't jump after hydration. */
const VH_BOOT =
  "try{var h=window.innerHeight;document.documentElement.style.setProperty('--vh',(h/100)+'px')}catch(e){}"

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="vh-boot" strategy="beforeInteractive">
          {VH_BOOT}
        </Script>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  )
}
