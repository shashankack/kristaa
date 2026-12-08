"use client"

import { useEffect, useRef, useSyncExternalStore } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion"

const DESKTOP_SRC = "/assets/hero.mp4"
const MOBILE_SRC = "/assets/hero_m.mp4"

const subscribeNoop = () => () => {}
const getServerSrc = () => null
const getClientSrc = () =>
  window.matchMedia("(max-width:860px)").matches ? MOBILE_SRC : DESKTOP_SRC

const ease = [0.2, 0.7, 0.2, 1] as const

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLVideoElement>(null)
  const bg2Ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()

  const src = useSyncExternalStore(subscribeNoop, getClientSrc, getServerSrc)
  const mobile = src === MOBILE_SRC

  // Non-sticky parallax: as the page scrolls, push the hero media downward
  // so it exits slower than the cream collection panel sliding over it.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const mediaY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["0%", "35%"],
  )
  const mediaScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [1, 1] : [1, 1.08],
  )
  const copyOpacity = useTransform(
    scrollYProgress,
    [0, 0.4, 0.7],
    reduce ? [1, 1, 1] : [1, 0.4, 0],
  )
  const copyY = useTransform(
    scrollYProgress,
    [0, 0.7],
    reduce ? [0, 0] : [0, 56],
  )

  useEffect(() => {
    if (!src) return
    ;[bgRef.current, bg2Ref.current].forEach((v) => {
      if (!v || !v.querySelector("source")) return
      v.muted = true
      v.load()
      const p = v.play()
      if (p && p.catch) p.catch(() => {})
    })
  }, [src, mobile])

  return (
    <section className="hero" id="top" ref={sectionRef}>
      <motion.div
        className="hero-media"
        style={{ y: mediaY, scale: mediaScale }}
      >
        <video
          ref={bgRef}
          className="bg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          {src && <source src={src} type="video/mp4" />}
        </video>
        <video
          ref={bg2Ref}
          className="bg2"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          {mobile && src && <source src={src} type="video/mp4" />}
        </video>
      </motion.div>

      <motion.div className="in" style={{ opacity: copyOpacity, y: copyY }}>
        <motion.h1
          style={{ animation: "none" }}
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease }}
        >
          Clarity in every sip
        </motion.h1>
        <motion.p
          style={{ animation: "none" }}
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease }}
        >
          Packaged drinking water<span className="sd"> · </span>
          <br className="mb" />
          Dharwad, Karnataka
        </motion.p>
      </motion.div>
    </section>
  )
}

export default HeroSection
