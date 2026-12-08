"use client"

import type { CSSProperties, ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

import { cn } from "@/lib/utils"

const tags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  footer: motion.footer,
  ul: motion.ul,
  li: motion.li,
  figure: motion.figure,
  span: motion.span,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
} as const

export type RevealTag = keyof typeof tags

type RevealProps = {
  as?: RevealTag
  className?: string
  children?: ReactNode
  style?: CSSProperties
  id?: string
}

// Matches the original `reveal` keyframes: opacity 0 -> 1, translateY 40px -> 0.
export function Reveal({
  as = "div",
  className,
  children,
  style,
  id,
}: RevealProps) {
  const reduce = useReducedMotion()
  const Tag = tags[as] as typeof motion.div

  return (
    <Tag
      id={id}
      className={cn("rv", className)}
      // The static CSS drives `.rv` with a scroll timeline; let framer drive instead.
      style={{ ...style, animation: "none" }}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Tag>
  )
}

export default Reveal
