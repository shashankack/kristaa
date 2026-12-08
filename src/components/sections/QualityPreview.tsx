"use client"

import { useRef } from "react"

import { Reveal } from "@/components/shared/Reveal"
import { useHotReveal } from "@/hooks/useHotReveal"

export function QualityPreview() {
  const hotRef = useRef<HTMLDivElement>(null)
  useHotReveal(hotRef)

  return (
    <section className="sec" id="quality" style={{ paddingTop: 60 }}>
      <Reveal className="wrap">
        <span className="lab">Quality</span>
        <h2 className="h2">Every moment deserves better hydration</h2>
        <div
          ref={hotRef}
          className="hot"
          role="img"
          aria-label="KRISTAA 500 mL bottles in a row"
        >
          <div className="zi" />
        </div>
      </Reveal>
    </section>
  )
}

export default QualityPreview
