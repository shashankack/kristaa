import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

import { FloatingEnquire } from "./FloatingEnquire"
import { SiteFooter } from "./SiteFooter"
import { SiteHeader } from "./SiteHeader"

type SiteShellProps = {
  children: ReactNode
  /** Inner pages use the `.inner` modifier and a mobile menu that includes Home. */
  inner?: boolean
}

export function SiteShell({ children, inner = false }: SiteShellProps) {
  return (
    <div className={cn("k2", inner && "inner")}>
      <SiteHeader variant={inner ? "inner" : "home"} />
      {children}
      <SiteFooter />
      <FloatingEnquire />
    </div>
  )
}

export default SiteShell
