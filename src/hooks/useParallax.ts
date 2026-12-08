"use client"

import { useEffect, type RefObject } from "react"

/**
 * Vertical parallax for every `.px` element inside `rootRef`. Each element's
 * `data-s` is its speed (negative = moves the other way). Skipped entirely for
 * `prefers-reduced-motion: reduce`. Port of the original `.px` script.
 */
export function useParallax(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const ps = Array.from(root.querySelectorAll<HTMLElement>(".px"))
    if (!ps.length || window.matchMedia("(prefers-reduced-motion:reduce)").matches)
      return

    let z = false

    const g = () => {
      z = false
      const h = window.innerHeight
      ps.forEach((p) => {
        const r = p.getBoundingClientRect()
        if (r.bottom < -120 || r.top > h + 120) return
        const c = (r.top + r.height / 2 - h / 2) / h
        p.style.transform =
          "translate3d(0," +
          (c * +(p.dataset.s ?? 0) * -300).toFixed(1) +
          "px,0)"
      })
    }

    const onScroll = () => {
      if (!z) {
        z = true
        requestAnimationFrame(g)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", g)
    g()

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", g)
      ps.forEach((p) => {
        p.style.transform = ""
      })
    }
  }, [rootRef])
}

export default useParallax
