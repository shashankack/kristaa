"use client"

import { useRef } from "react"

import { PillButton } from "@/components/shared/PillButton"
import { Reveal } from "@/components/shared/Reveal"
import { useParallax } from "@/hooks/useParallax"

export function StorySection() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref)

  return (
    <section className="sec story" id="story" ref={ref}>
      <div className="wrap">
        <div className="sgrid">
          <Reveal className="sm">
            <span className="lab">Made to be held</span>
            <h2 className="h2">Clear. Crisp. Made for every day.</h2>
            <p className="lead">
              Every KRISTAA bottle is filled and sealed at our plant in Dharwad,
              Karnataka, and marked with its batch.
            </p>
            <ul className="tick">
              <li>Three sizes, from pocket to family</li>
              <li>Sealed and batch marked</li>
              <li>Easy to recycle</li>
            </ul>
            <PillButton href="/shop">Shop the range</PillButton>
          </Reveal>
          <div className="sp">
            <figure className="s1 px" data-s="0.05">
              <img
                src="/assets/m_glow.webp"
                alt="A hand holding a KRISTAA 500 mL bottle in warm light"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <figure className="s2 px" data-s="-0.09">
              <img
                src="/assets/m_dappled.webp"
                alt="KRISTAA 250 mL bottle in dappled sunlight"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StorySection
