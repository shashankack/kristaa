"use client"

import { ReactLenis } from "lenis/react"
import type { ReactNode } from "react"
import "lenis/dist/lenis.css"

type LenisProviderProps = {
  children: ReactNode
}

export function LenisProvider({ children }: LenisProviderProps) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        // Longer duration = creamier feel while dragging through #range
        duration: 1.35,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1.4,
        // Slightly dampened wheel so #range needs more intention to travel
        wheelMultiplier: 0.8,
        anchors: true,
        // Respect OS reduced-motion
        stopInertiaOnNavigate: true,
      }}
    >
      {children}
    </ReactLenis>
  )
}

export default LenisProvider
