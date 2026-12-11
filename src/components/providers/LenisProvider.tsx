"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";

type LenisProviderProps = {
  children: ReactNode;
};

export function LenisProvider({ children }: LenisProviderProps) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        // Longer duration = creamier feel while dragging through #range
        duration: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
        // Lower multipliers = more wheel/finger travel needed per page distance
        touchMultiplier: 0.9,
        wheelMultiplier: 0.45,
        anchors: true,
        // Respect OS reduced-motion
        stopInertiaOnNavigate: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}

export default LenisProvider;
