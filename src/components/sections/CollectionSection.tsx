"use client"

import { useRef } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion"

import { HintArrowIcon } from "@/components/shared/Icons"
import { PillButton } from "@/components/shared/PillButton"
import { useRangePin } from "@/hooks/useRangePin"

type Product = {
  id: string
  tag: string
  size: string
  img: string
  alt: string
  points: [string, string]
}

const PRODUCTS: Product[] = [
  {
    id: "c1",
    tag: "Pocket size",
    size: "250 mL",
    img: "/assets/b250.webp",
    alt: "KRISTAA 250 mL bottle",
    points: [
      "Small, light and easy to carry",
      "Made for meetings, school bags and travel",
    ],
  },
  {
    id: "c2",
    tag: "Everyday",
    size: "500 mL",
    img: "/assets/b500.webp",
    alt: "KRISTAA 500 mL bottle",
    points: [
      "The all-day bottle for desk, car and gym",
      "Sealed, clean and batch marked",
    ],
  },
  {
    id: "c3",
    tag: "Family size",
    size: "1 L",
    img: "/assets/b1l.webp",
    alt: "KRISTAA 1 litre bottle",
    points: [
      "Plenty for the table, the road and the family",
      "Easy to pour, easy to recycle",
    ],
  },
]

export function CollectionSection() {
  const ref = useRef<HTMLElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  useRangePin(ref)
  const reduce = useReducedMotion()

  // Light scrub while the docked bottom panel settles — already visible on load
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 40%"],
  })
  const headY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [28, 0],
  )
  const headOpacity = useTransform(
    scrollYProgress,
    [0, 0.55],
    reduce ? [1, 1] : [0.85, 1],
  )

  return (
    <section
      className="sec"
      id="range"
      ref={ref}
      data-lenis-prevent-horizontal=""
    >
      <div className="pin">
        <motion.div
          ref={headRef}
          className="wrap range-head"
          style={{ y: headY, opacity: headOpacity }}
        >
          <span className="lab">The collection</span>
          <h2 className="h2">Three sizes. One standard of clean.</h2>
          <div className="hint">
            <HintArrowIcon />
            Swipe or scroll sideways
          </div>
        </motion.div>
        <div className="sl" tabIndex={0} aria-label="KRISTAA water sizes">
          {PRODUCTS.map((p) => (
            <div className="cd" id={p.id} key={p.id}>
              <div className="im">
                <img className="mt2" src="/assets/mountains_ow.webp" alt="" />
                <img className="bt" src={p.img} alt={p.alt} />
              </div>
              <div className="tx">
                <span className="tag">{p.tag}</span>
                <h3>
                  {p.size}
                  <br />
                  Packaged water
                </h3>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <PillButton href="/dealers" variant="lt">
                  Enquire
                </PillButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CollectionSection
