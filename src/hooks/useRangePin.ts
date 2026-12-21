"use client"

import { useEffect, useRef, type RefObject } from "react"
import { useLenis } from "lenis/react"
import type Lenis from "lenis"

/**
 * Pinned horizontal slider for `#range`.
 * Vertical scroll progress drives `.sl` sideways. Horizontal wheel / swipe /
 * drag on the collection also moves the cards and keeps vertical progress in sync.
 *
 * Horizontal travel finishes before the section ends (B < 1) so there is
 * breathing room before the next section. Snap is desktop-only and soft.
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
      if (!force && H && Math.abs(nextW - lw) < 2) return
      lw = nextW
      H = window.innerHeight
      d.style.setProperty("--vh", H / 100 + "px")
    }

    setVh(true)
    w.classList.add("js")

    let tm: ReturnType<typeof setTimeout> | undefined
    let snapTimer: ReturnType<typeof setTimeout> | undefined
    let idleTimer: ReturnType<typeof setTimeout> | undefined
    let touching = false
    let snapping = false
    const A = 0.05
    const B = 0.72
    const LERP = 0.1
    let currentX = 0
    let hasX = false
    let settling = false
    let userDrivingX = false
    let writtenX = 0
    let writtenAt = 0

    let dragPointer: number | null = null
    let dragStartX = 0
    let dragStartScroll = 0
    let dragMoved = false
    let touchAxis: "x" | "y" | null = null
    let touchStartX = 0
    let touchStartY = 0
    let touchStartScroll = 0

    const isMobile = () => window.innerWidth <= 860

    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3)
    const mapProgress = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p))
      return clamped * 0.35 + easeOutCubic(clamped) * 0.65
    }
    const unmapProgress = (x: number) => {
      const target = Math.max(0, Math.min(1, x))
      let lo = 0
      let hi = 1
      for (let i = 0; i < 18; i++) {
        const mid = (lo + hi) / 2
        if (mapProgress(mid) < target) lo = mid
        else hi = mid
      }
      return (lo + hi) / 2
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

    const isPinned = (g: ReturnType<typeof geo>) =>
      g.r.top <= 1 && g.r.bottom >= H - 1

    const pin = (g: ReturnType<typeof geo>) => {
      const st = pn.style
      st.left = "0"
      st.right = "0"
      st.width = "100%"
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

    const writeX = (x: number) => {
      writtenX = x
      writtenAt = performance.now()
      t.scrollLeft = x
    }

    const syncVerticalFromX = () => {
      const g = geo()
      if (g.mx <= 0 || g.tot <= 0) return
      const x = Math.max(0, Math.min(g.mx, t.scrollLeft))
      const p = unmapProgress(x / g.mx)
      const top = g.top - g.O + (A + p * (B - A)) * (g.tot + g.O)
      const l = lenisRef.current
      if (l) l.scrollTo(top, { immediate: true, force: true })
      else window.scrollTo(0, top)
      currentX = x
      hasX = true
    }

    const beginUserX = () => {
      userDrivingX = true
      currentX = t.scrollLeft
      hasX = true
      clearTimeout(tm)
    }

    const scheduleUserXIdle = () => {
      clearTimeout(idleTimer)
      idleTimer = setTimeout(() => {
        if (dragPointer !== null) return
        if (isPinned(geo())) syncVerticalFromX()
        userDrivingX = false
        paint()
      }, 140)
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
      if (userDrivingX) {
        currentX = t.scrollLeft
        hasX = true
        return
      }
      const target = mapProgress(prog(g)) * g.mx
      if (!hasX) {
        currentX = target
        hasX = true
      } else {
        currentX += (target - currentX) * LERP
        if (Math.abs(target - currentX) < 0.25) currentX = target
        else ensureSettle()
      }
      writeX(currentX)
    }

    paintRef.current = () => {
      paint()
      ensureSettle()
    }

    const snap = () => {
      if (isMobile() || touching || snapping || userDrivingX) return
      const g = geo()
      if (g.tot <= 0 || g.mx <= 0) return
      const s = (g.O - g.r.top) / (g.tot + g.O)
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
      if (!snapping && !isMobile() && !userDrivingX) tm = setTimeout(snap, 320)
    }

    const onSlScroll = () => {
      if (
        performance.now() - writtenAt < 48 &&
        Math.abs(t.scrollLeft - writtenX) < 1.5
      )
        return
      const g = geo()
      if (g.r.bottom <= 0 || g.r.top >= H) return
      beginUserX()
      scheduleUserXIdle()
    }

    const onWheel = (e: WheelEvent) => {
      const g = geo()
      if (!isPinned(g) || g.mx <= 0) return
      const ax = Math.abs(e.deltaX)
      const ay = Math.abs(e.deltaY)
      const horizontal = e.shiftKey ? ay > 0.2 : ax > ay && ax > 0.2
      if (!horizontal) return
      e.preventDefault()
      const dx = e.shiftKey ? e.deltaY : e.deltaX
      beginUserX()
      const next = Math.max(0, Math.min(g.mx, t.scrollLeft + dx))
      writeX(next)
      currentX = next
      scheduleUserXIdle()
    }

    const interactiveTarget = (node: EventTarget | null) => {
      if (!(node instanceof Element)) return false
      return !!node.closest("a,button,input,textarea,select,label")
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return
      if (interactiveTarget(e.target)) return
      const g = geo()
      if (!isPinned(g) || g.mx <= 0) return
      dragPointer = e.pointerId
      dragStartX = e.clientX
      dragStartScroll = t.scrollLeft
      dragMoved = false
      t.setPointerCapture?.(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (dragPointer !== e.pointerId) return
      const dx = e.clientX - dragStartX
      if (!dragMoved && Math.abs(dx) < 4) return
      dragMoved = true
      e.preventDefault()
      beginUserX()
      const g = geo()
      const next = Math.max(0, Math.min(g.mx, dragStartScroll - dx))
      writeX(next)
      currentX = next
    }

    const onPointerUp = (e: PointerEvent) => {
      if (dragPointer !== e.pointerId) return
      dragPointer = null
      if (dragMoved) scheduleUserXIdle()
      else userDrivingX = false
    }

    const onClickCapture = (e: MouseEvent) => {
      if (!dragMoved) return
      e.preventDefault()
      e.stopPropagation()
      dragMoved = false
    }

    const onTouchStart = (e: TouchEvent) => {
      touching = true
      clearTimeout(tm)
      touchAxis = null
      if (e.touches.length !== 1) return
      const g = geo()
      if (g.r.bottom <= 0 || g.r.top >= H) return
      touchStartX = e.touches[0].clientX
      touchStartY = e.touches[0].clientY
      touchStartScroll = t.scrollLeft
    }
    const onTouchMove = (e: TouchEvent) => {
      if (!touching || e.touches.length !== 1) return
      const g = geo()
      if (!isPinned(g) || g.mx <= 0) return
      const dx = e.touches[0].clientX - touchStartX
      const dy = e.touches[0].clientY - touchStartY
      if (!touchAxis) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
        touchAxis = Math.abs(dx) > Math.abs(dy) ? "x" : "y"
      }
      if (touchAxis !== "x") return
      // Drive the track ourselves — native overflow inside a fixed pin is
      // unreliable on iOS, and vertical page scroll must stay available.
      if (e.cancelable) e.preventDefault()
      beginUserX()
      const next = Math.max(0, Math.min(g.mx, touchStartScroll - dx))
      writeX(next)
      currentX = next
    }
    const onTouchEnd = () => {
      touching = false
      if (touchAxis === "x") scheduleUserXIdle()
      touchAxis = null
    }
    const onResize = () => {
      setVh()
      lastPH = 0
      hasX = false
      paint()
    }
    const onOrient = () => {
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

    t.addEventListener("scroll", onSlScroll, { passive: true })
    w.addEventListener("wheel", onWheel, { passive: false })
    t.addEventListener("pointerdown", onPointerDown)
    t.addEventListener("click", onClickCapture, true)
    window.addEventListener("pointermove", onPointerMove, { passive: false })
    window.addEventListener("pointerup", onPointerUp)
    window.addEventListener("pointercancel", onPointerUp)
    w.addEventListener("touchstart", onTouchStart, { passive: true })
    w.addEventListener("touchmove", onTouchMove, { passive: false })
    w.addEventListener("touchend", onTouchEnd, { passive: true })
    w.addEventListener("touchcancel", onTouchEnd, { passive: true })
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    window.addEventListener("orientationchange", onOrient)
    window.addEventListener("load", onLoad)

    paint()

    return () => {
      cancelAnimationFrame(settleRaf.current)
      settling = false
      paintRef.current = () => {}
      t.removeEventListener("scroll", onSlScroll)
      w.removeEventListener("wheel", onWheel)
      t.removeEventListener("pointerdown", onPointerDown)
      t.removeEventListener("click", onClickCapture, true)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
      window.removeEventListener("pointercancel", onPointerUp)
      w.removeEventListener("touchstart", onTouchStart)
      w.removeEventListener("touchmove", onTouchMove)
      w.removeEventListener("touchend", onTouchEnd)
      w.removeEventListener("touchcancel", onTouchEnd)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("orientationchange", onOrient)
      window.removeEventListener("load", onLoad)
      clearTimeout(tm)
      clearTimeout(snapTimer)
      clearTimeout(idleTimer)
      w.classList.remove("js")
      pn.removeAttribute("style")
      t.style.height = ""
      for (let j = 0; j < t.children.length; j++)
        (t.children[j] as HTMLElement).style.height = ""
    }
  }, [sectionRef])
}

export default useRangePin
