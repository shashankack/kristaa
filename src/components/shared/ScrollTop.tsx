"use client"

import { useEffect } from "react"
import { useLenis } from "lenis/react"

/** Match original index.html scroll-restoration reset on load. */
export function ScrollTop() {
  const lenis = useLenis()

  useEffect(() => {
    try {
      history.scrollRestoration = "manual"
    } catch {
      /* ignore */
    }
    if (location.hash) return

    const goTop = () => {
      if (lenis) lenis.scrollTo(0, { immediate: true })
      else window.scrollTo(0, 0)
    }

    goTop()
    const t1 = setTimeout(goTop, 60)
    const t2 = setTimeout(goTop, 250)
    const t3 = setTimeout(goTop, 600)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [lenis])

  return null
}

export default ScrollTop
