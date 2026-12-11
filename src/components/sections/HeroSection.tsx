"use client"

import { useEffect, useRef } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion"

const DESKTOP_SRC = "/assets/hero.mp4"
const MOBILE_SRC = "/assets/hero_m.mp4"

const ease = [0.2, 0.7, 0.2, 1] as const

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLVideoElement>(null)
  const bg2Ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()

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
    ;[bgRef.current, bg2Ref.current].forEach((v) => {
      if (!v) return
      v.muted = true
      const p = v.play()
      if (p && p.catch) p.catch(() => {})
    })
  }, [])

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
          preload="metadata"
          aria-hidden="true"
        >
          {/* media= avoids SSR/client src swap that shifted the hero on phones */}
          <source src={MOBILE_SRC} type="video/mp4" media="(max-width:860px)" />
          <source src={DESKTOP_SRC} type="video/mp4" />
        </video>
        <video
          ref={bg2Ref}
          className="bg2"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src={MOBILE_SRC} type="video/mp4" media="(max-width:860px)" />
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
