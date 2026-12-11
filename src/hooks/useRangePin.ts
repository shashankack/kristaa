"use client"

import { useEffect, useRef, type RefObject } from "react"
import { useLenis } from "lenis/react"
import type Lenis from "lenis"

/**
 * Pinned horizontal slider for `#range`.
 * Vertical scroll progress drives `.sl` sideways. Track height is long so
 * more vertical scroll is needed for less horizontal travel. Lenis smooths
 * the vertical axis; we lerp scrollLeft for creamier card motion.
 *
 * Horizontal travel finishes before the section ends (B < 1) so there is
 * breathing room before the next section. Snap is desktop-only and soft —
 * mobile snap fought Lenis and caused exit glitches.
 *
 * `--vh` / pin height stay frozen after first measure so mobile URL-bar
 * show/hide does not resize the layout mid-scroll.
 */
export function useRangePin(sectionRef: RefObject<HTMLElement | null>) {
  const paintRef = useRef<() => void>(() => {})
  const lenisRef = useRef<Lenis | null>(null)
  const settleRaf = useRef(0)

  const lenis = useLenis(() => {
    paintRef.current()
  })
  lenisRef.current = lenis ?? null

  useEffect(() => {
    const w = sectionRef.current
    const t = w?.querySelector<HTMLElement>(".sl")
    const pn = w?.querySelector<HTMLElement>(".pin")
    if (!w || !t || !pn) return

    const d = document.documentElement
    let lw = 0
    let H = 0

    const setVh = (force = false) => {
      const nextW = window.innerWidth
      // Freeze height after first paint; only refresh on real width/orientation changes
      if (!force && H && Math.abs(nextW - lw) < 2) return
      lw = nextW
      H = window.innerHeight
      d.style.setProperty("--vh", H / 100 + "px")
    }

    setVh(true)
    w.classList.add("js")

    let tm: ReturnType<typeof setTimeout> | undefined
    let snapTimer: ReturnType<typeof setTimeout> | undefined
    let touching = false
    let snapping = false
    // Finish card travel ~28% early so leftover scroll is buffer before #quality
    const A = 0.05
    const B = 0.72
    const LERP = 0.1
    let currentX = 0
    let hasX = false
    let settling = false

    const isMobile = () => window.innerWidth <= 860

    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3)
    const mapProgress = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p))
      return clamped * 0.35 + easeOutCubic(clamped) * 0.65
    }

    const geo = () => {
      const r = w.getBoundingClientRect()
      return {
        r,
        tot: r.height - H,
        O: 0,
        mx: Math.max(0, t.scrollWidth - t.clientWidth),
        top: r.top + window.pageYOffset,
      }
    }

    const prog = (g: ReturnType<typeof geo>) => {
      const s = g.tot > 0 ? (g.O - g.r.top) / (g.tot + g.O) : 0
      return Math.max(0, Math.min(1, (s - A) / (B - A)))
    }

    const pin = (g: ReturnType<typeof geo>) => {
      const st = pn.style
      st.left = "0"
      st.right = "0"
      st.width = "100%"
      // Always lock pin to frozen H — never height:auto with top/bottom:0,
      // which resizes when the mobile URL bar shows/hides.
      st.setProperty("height", H + "px", "important")
      if (g.r.top > 0) {
        st.position = "absolute"
        st.top = "0"
        st.bottom = "auto"
      } else if (g.r.bottom <= H) {
        st.position = "absolute"
        st.top = "auto"
        st.bottom = "0"
      } else {
        st.position = "fixed"
        st.top = "0"
        st.bottom = "auto"
      }
    }

    let lastPH = 0
    const fit = () => {
      if (!isMobile()) {
        if (lastPH) {
          lastPH = 0
          t.style.height = ""
          for (let j = 0; j < t.children.length; j++)
            (t.children[j] as HTMLElement).style.height = ""
        }
        return
      }
      // Use frozen pin height, not live clientHeight (URL bar safe)
      const ph = H
      if (Math.abs(ph - lastPH) < 2) return
      lastPH = ph
      const cs = getComputedStyle(pn)
      const pb = parseFloat(cs.paddingBottom) || 0
      const pt = parseFloat(cs.paddingTop) || 0
      const head = w.querySelector<HTMLElement>(".range-head")
      const headH = head ? head.offsetHeight : 0
      const sh = Math.max(280, ph - pt - pb - headH - 8)
      t.style.height = sh + "px"
      const ts = getComputedStyle(t)
      const ch =
        sh -
        (parseFloat(ts.paddingTop) || 0) -
        (parseFloat(ts.paddingBottom) || 0)
      for (let j = 0; j < t.children.length; j++)
        (t.children[j] as HTMLElement).style.height = ch + "px"
    }

    const ensureSettle = () => {
      if (settling) return
      settling = true
      const tick = () => {
        paint()
        if (settling) settleRaf.current = requestAnimationFrame(tick)
      }
      settleRaf.current = requestAnimationFrame(tick)
      window.setTimeout(() => {
        settling = false
      }, 120)
    }

    const paint = () => {
      const g = geo()
      pin(g)
      fit()
      const target = mapProgress(prog(g)) * g.mx
      if (!hasX) {
        currentX = target
        hasX = true
      } else {
        currentX += (target - currentX) * LERP
        if (Math.abs(target - currentX) < 0.25) currentX = target
        else ensureSettle()
      }
      t.scrollLeft = currentX
    }

    paintRef.current = () => {
      paint()
      ensureSettle()
    }

    const snap = () => {
      // Mobile: no snap — it fights Lenis and glitches when leaving the section
      if (isMobile() || touching || snapping) return
      const g = geo()
      if (g.tot <= 0 || g.mx <= 0) return
      const s = (g.O - g.r.top) / (g.tot + g.O)
      // Stay clear of enter/exit zones and the post-card buffer
      if (s <= A + 0.04 || s >= B - 0.04) return
      const p = prog(g)
      const cs = t.children
      const pl = parseFloat(getComputedStyle(t).paddingLeft) || 0
      const ps: number[] = []
      let best = 0
      let bd = 9
      let i: number
      for (i = 0; i < cs.length; i++)
        ps.push(
          Math.max(
            0,
            Math.min(1, ((cs[i] as HTMLElement).offsetLeft - pl) / g.mx),
          ),
        )
      ps[ps.length - 1] = 1
      for (i = 0; i < ps.length; i++) {
        const dd = Math.abs(ps[i] - p)
        if (dd < bd) {
          bd = dd
          best = i
        }
      }
      // Soft snap — ignore tiny offsets
      if (bd < 0.04) return
      snapping = true
      const top = g.top - g.O + (A + ps[best] * (B - A)) * (g.tot + g.O)
      const l = lenisRef.current
      if (l) l.scrollTo(top, { duration: 0.9, force: true })
      else window.scrollTo({ top, behavior: "smooth" })
      snapTimer = setTimeout(() => {
        snapping = false
      }, 900)
    }

    const onScroll = () => {
      clearTimeout(tm)
      if (!snapping && !isMobile()) tm = setTimeout(snap, 320)
    }
    const onTouchStart = () => {
      touching = true
      clearTimeout(tm)
    }
    const onTouchEnd = () => {
      touching = false
    }
    const onResize = () => {
      setVh()
      lastPH = 0
      hasX = false
      paint()
    }
    const onOrient = () => {
      // Wait a beat for the browser to settle the new viewport
      window.setTimeout(() => {
        setVh(true)
        lastPH = 0
        hasX = false
        paint()
      }, 120)
    }
    const onLoad = () => {
      setVh(true)
      lastPH = 0
      hasX = false
      paint()
    }

    window.addEventListener("touchstart", onTouchStart, { passive: true })
    window.addEventListener("touchend", onTouchEnd, { passive: true })
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    window.addEventListener("orientationchange", onOrient)
    window.addEventListener("load", onLoad)

    paint()

    return () => {
      cancelAnimationFrame(settleRaf.current)
      settling = false
      paintRef.current = () => {}
      window.removeEventListener("touchstart", onTouchStart)
      window.removeEventListener("touchend", onTouchEnd)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("orientationchange", onOrient)
      window.removeEventListener("load", onLoad)
      clearTimeout(tm)
      clearTimeout(snapTimer)
      w.classList.remove("js")
      pn.removeAttribute("style")
      t.style.height = ""
      for (let j = 0; j < t.children.length; j++)
        (t.children[j] as HTMLElement).style.height = ""
    }
  }, [sectionRef])
}

export default useRangePin
