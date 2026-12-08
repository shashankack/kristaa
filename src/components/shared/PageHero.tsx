"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

type PageHeroProps = {
  label: string
  title: ReactNode
  description?: ReactNode
}

// Matches the original `up` keyframes: opacity 0 -> 1, translateY 30px -> 0.
const EASE = [0.25, 0.1, 0.25, 1] as const

export function PageHero({ label, title, description }: PageHeroProps) {
  const reduce = useReducedMotion()

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: EASE },
    // The static CSS also animates these (`animation: up ...`); let framer drive instead.
    style: { animation: "none" } as const,
  })

  return (
    <section className="ph">
      <div className="wrap">
        <motion.span className="lab" {...fadeUp(0)}>
          {label}
        </motion.span>
        <motion.h1 {...fadeUp(0.1)}>{title}</motion.h1>
        {description && <motion.p {...fadeUp(0.3)}>{description}</motion.p>}
      </div>
    </section>
  )
}

export default PageHero
