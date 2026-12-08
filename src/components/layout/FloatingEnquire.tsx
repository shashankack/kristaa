"use client"

import { usePathname } from "next/navigation"

import { useOverElements } from "@/hooks/useScrollEffects"
import { cn } from "@/lib/utils"
import { PillButton } from "@/components/shared/PillButton"

export function FloatingEnquire() {
  const pathname = usePathname()
  // Light variant while floating over the dark `.dealer` block or the footer.
  const inv = useOverElements(".dealer,.ft", [pathname])

  return (
    <div className={cn("fl", inv && "inv")}>
      <PillButton href="/dealers" icon="chat">
        Enquire
      </PillButton>
    </div>
  )
}

export default FloatingEnquire
