"use client"

import { useEffect, type RefObject } from "react"

/**
 * `#fly` scroll gallery. Port of the original IIFE: the tall section pins its
 * `.stage`; scroll progress `p` flies each `.fi` image (data-x / data-y, in
 * vw / vh) toward the viewer, fades out the `.ft2` title, then opens a clipped
 * `.vbox` video from a small pill to full-bleed and finally reveals `.vcap`.
 */
export function useFlyScroll(sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const w = sectionRef.current
    if (!w) return
    const st = w.querySelector<HTMLElement>(".stage")
    const tt = w.querySelector<HTMLElement>(".ft2")
    const vb = w.querySelector<HTMLElement>(".vbox")
    const cap = w.querySelector<HTMLElement>(".vcap")
    const fis = Array.from(w.querySelectorAll<HTMLElement>(".fi"))
    if (!st || !tt || !vb || !cap) return

    let q = false
    const cl = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
    const ease = (t: number) =>
      t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2

    const f = () => {
      q = false
      const h = window.innerHeight
      const r = w.getBoundingClientRect()
      const tot = r.height - h
      const s = st.style

      if (r.top > 0) {
        s.position = "absolute"
        s.top = "0"
        s.bottom = "auto"
      } else if (r.bottom <= h) {
        s.position = "absolute"
        s.top = "auto"
        s.bottom = "0"
      } else {
        s.position = "fixed"
        s.top = "0"
        s.bottom = "auto"
      }
      s.height = h + "px"
      if (r.top > h || r.bottom < 0) return

      const p = cl(-r.top / Math.max(1, tot))
      const n = fis.length

      fis.forEach((el, i) => {
        const a = (i / n) * 0.42
        const t = cl((p - a) / 0.3)
        const x = +(el.dataset.x ?? 0)
        const y = +(el.dataset.y ?? 0)
        const k = 0.4 + t * 2.4
        const sc = 0.35 + t * 1.6
        const o = t < 0.15 ? t / 0.15 : t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1
        el.style.opacity = t <= 0 || t >= 1 ? "0" : o.toFixed(3)
        el.style.transform =
          "translate(-50%,-50%) translate(" +
          x * k +
          "vw," +
          y * k +
          "vh) scale(" +
          sc.toFixed(3) +
          ")"
      })

      const to = p < 0.5 ? 1 : 1 - cl((p - 0.5) / 0.1)
      tt.style.opacity = String(to)
      tt.style.transform =
        "translate(-50%,-50%) scale(" +
        (1 - cl((p - 0.45) / 0.2) * 0.15) +
        ")"

      const v = ease(cl((p - 0.52) / 0.38))
      const W = window.innerWidth
      const d0 = 56
      const cw = d0 + (W - d0) * v
      const ch = d0 + (h - d0) * v
      const ix = (W - cw) / 2
      const iy = (h - ch) / 2
      const rad =
        v < 0.5 ? d0 / 2 + (24 - d0 / 2) * (v / 0.5) : 24 * (1 - (v - 0.5) / 0.5)
      const cp =
        "inset(" +
        iy.toFixed(1) +
        "px " +
        ix.toFixed(1) +
        "px " +
        iy.toFixed(1) +
        "px " +
        ix.toFixed(1) +
        "px round " +
        rad.toFixed(1) +
        "px)"
      vb.style.clipPath = cp
      vb.style.setProperty("-webkit-clip-path", cp)
      vb.style.visibility = p < 0.5 ? "hidden" : "visible"
      cap.style.opacity = String(cl((p - 0.9) / 0.08))
    }

    const onScroll = () => {
      if (!q) {
        q = true
        requestAnimationFrame(f)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", f)
    window.addEventListener("load", f)
    f()

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", f)
      window.removeEventListener("load", f)
      st.removeAttribute("style")
      tt.removeAttribute("style")
      vb.removeAttribute("style")
      cap.removeAttribute("style")
      fis.forEach((el) => {
        el.style.opacity = ""
        el.style.transform = ""
      })
    }
  }, [sectionRef])
}

export default useFlyScroll
