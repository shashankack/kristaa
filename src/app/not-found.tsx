"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"

import { PillButton } from "@/components/shared/PillButton"
import { LOGO_DARK_BG, TAGLINE } from "@/lib/site"

const EASE = [0.25, 0.1, 0.25, 1] as const

export default function NotFound() {
  const reduce = useReducedMotion()

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: EASE },
  })

  return (
    <div className="k2 nf-screen">
      <section className="nf-full" aria-labelledby="nf-title">
        <div className="nf-top">
          <Link href="/" className="nf-logo" aria-label="KRISTAA home">
            <img src={LOGO_DARK_BG} alt="KRISTAA" />
          </Link>
          <p className="nf-tag">{TAGLINE}</p>
        </div>

        <div className="nf-center wrap">
          <motion.span className="lab" {...fadeUp(0)}>
            Error 404
          </motion.span>
          <motion.h1 id="nf-title" {...fadeUp(0.12)}>
            This page
            <br />
            drifted away.
          </motion.h1>
          <motion.p {...fadeUp(0.28)}>
            The link may be broken, or the page may have moved. Head back to clear water.
          </motion.p>

          <motion.div
            className="nf-actions"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
          >
            <PillButton href="/" variant="lt">
              Back home
            </PillButton>
            <PillButton href="/shop">Shop the range</PillButton>
          </motion.div>

          <motion.ul
            className="nf-links"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
          >
            <li>
              <Link href="/quality">Quality</Link>
            </li>
            <li>
              <Link href="/moments">Moments</Link>
            </li>
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
            <li>
              <Link href="/dealers">Dealers</Link>
            </li>
          </motion.ul>
        </div>
      </section>
    </div>
  )
}
