"use client"

import { useEffect, useState, type RefObject } from "react"

/**
 * Header hides on scroll down and returns on scroll up (same thresholds as the
 * original script). Always visible near the top or while the mobile menu is open.
 * Returns `true` when the header should carry the `hid` class.
 */
export function useHideOnScroll(menuRef: RefObject<HTMLInputElement | null>) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.pageYOffset
    let queued = false

    const run = () => {
      queued = false
      const y = window.pageYOffset
      const dy = y - last
      if (y < 80 || menuRef.current?.checked) setHidden(false)
      else if (dy > 6) setHidden(true)
      else if (dy < -6) setHidden(false)
      if (Math.abs(dy) > 6) last = y
    }

    const onScroll = () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(run)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [menuRef])

  return hidden
}

/**
 * True while the point 44px above the viewport bottom is inside any element
 * matching `selector` (used to invert the floating Enquire button).
 * Re-evaluated on scroll/resize and whenever `deps` change (e.g. route).
 */
export function useOverElements(selector: string, deps: unknown[] = []) {
  const [over, setOver] = useState(false)

  useEffect(() => {
    let queued = false

    const run = () => {
      queued = false
      const y = window.innerHeight - 44
      const els = document.querySelectorAll(selector)
      let on = false
      for (let i = 0; i < els.length; i++) {
        const r = els[i].getBoundingClientRect()
        if (r.top <= y && r.bottom >= y) {
          on = true
          break
        }
      }
      setOver(on)
    }

    const onScroll = () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(run)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    run()
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selector, ...deps])

  return over
}
