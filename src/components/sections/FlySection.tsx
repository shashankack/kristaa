"use client"

import { useRef } from "react"

import { useFlyScroll } from "@/hooks/useFlyScroll"

const FLY_IMAGES: { src: string; x: number; y: number }[] = [
  { src: "trio.webp", x: -30, y: -22 },
  { src: "pool.jpg", x: 30, y: -24 },
  { src: "mist.webp", x: 36, y: 16 },
  { src: "elevator.jpg", x: -36, y: 18 },
  { src: "blue1l.webp", x: -8, y: -32 },
  { src: "frost.webp", x: 20, y: 28 },
  { src: "motion.jpg", x: -22, y: 2 },
]

export function FlySection() {
  const ref = useRef<HTMLElement>(null)
  useFlyScroll(ref)

  return (
    <section id="fly" aria-label="KRISTAA in motion" ref={ref}>
      <div className="stage">
        <div className="fis">
          {FLY_IMAGES.map((im) => (
            <img
              key={im.src}
              className="fi"
              src={`/assets/${im.src}`}
              alt=""
              data-x={im.x}
              data-y={im.y}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
        <h2 className="ft2">
          Hydration,
          <br />
          refined.
        </h2>
        <div className="vbox">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/assets/fly_row.mp4" type="video/mp4" />
          </video>
          <p className="vcap">
            Packaged drinking water<span className="sd"> · </span>
            <br className="mb" />
            Dharwad, Karnataka
          </p>
        </div>
      </div>
    </section>
  )
}

export default FlySection
