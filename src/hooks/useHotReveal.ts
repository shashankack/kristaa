"use client"

import { useEffect, type RefObject } from "react"

/**
 * Grow-in for the `.hot` image block in `#quality`: as it enters the viewport
 * it rises (translate3d), scales 0.78 -> 1 and fades in (cubic ease-out).
 * Port of the `hot` branch of the original `fx()` scroll handler.
 * Viewport height is cached and only refreshed when the width changes.
 */
export function useHotReveal(hotRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const hot = hotRef.current
    if (!hot) return

    let lw = 0
    let H = 0
    let queued = false

    const setH = () => {
      if (window.innerWidth !== lw || !H) {
        lw = window.innerWidth
        H = window.innerHeight
      }
    }

    const fx = () => {
      queued = false
      setH()
      const r = hot.getBoundingClientRect()
      const p = Math.max(0, Math.min(1, (H - r.top) / (H * 0.75)))
      const e = 1 - Math.pow(1 - p, 3)
      hot.style.transform =
        "translate3d(0," +
        Math.round((1 - e) * 110) +
        "px,0) scale(" +
        (0.78 + 0.22 * e).toFixed(3) +
        ")"
      hot.style.opacity = (0.25 + 0.75 * Math.min(1, p * 1.6)).toFixed(2)
    }

    const onScroll = () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(fx)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", fx)
    fx()

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", fx)
      hot.style.transform = ""
      hot.style.opacity = ""
    }
  }, [hotRef])
}

export default useHotReveal
