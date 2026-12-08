import type { Metadata } from "next"

import { SiteShell } from "@/components/layout/SiteShell"
import { CtaBanner } from "@/components/shared/CtaBanner"
import { PageHero } from "@/components/shared/PageHero"
import { Reveal } from "@/components/shared/Reveal"

export const metadata: Metadata = {
  title: "Moments",
}

const GALLERY = [
  {
    src: "/assets/m_car.webp",
    alt: "On the go",
    title: "On the go",
    caption: "Cases and bottles, ready for the road.",
  },
  {
    src: "/assets/m_marble.webp",
    alt: "At the table",
    title: "At the table",
    caption: "Set for guests, meetings and meals.",
  },
  {
    src: "/assets/m_still.webp",
    alt: "At home",
    title: "At home",
    caption: "Simple, clear and always on hand.",
  },
  {
    src: "/assets/m_hand.webp",
    alt: "On the shelf",
    title: "On the shelf",
    caption: "Cold, sealed and easy to find.",
  },
  {
    src: "/assets/m_dappled.webp",
    alt: "In the sun",
    title: "In the sun",
    caption: "Small enough for every pocket.",
  },
  {
    src: "/assets/m_glow.webp",
    alt: "In your hand",
    title: "In your hand",
    caption: "The everyday 500 mL.",
  },
  {
    src: "/assets/m_spiral.webp",
    alt: "Family size",
    title: "Family size",
    caption: "The 1 L bottle for sharing.",
  },
  {
    src: "/assets/m_ledge.webp",
    alt: "Everyday",
    title: "Everyday",
    caption: "The 500 mL, always ready.",
  },
] as const

export default function MomentsPage() {
  return (
    <SiteShell inner>
      <PageHero
        label="Moments"
        title="Made for every table."
        description="At work, at the pool, at the party or at dinner. KRISTAA fits right in."
      />

      <section className="sec">
        <Reveal className="wrap">
          <span className="lab">Gallery</span>
          <h2 className="h2">Where KRISTAA goes</h2>
          <div className="gal">
            {GALLERY.map((item) => (
              <figure key={item.title}>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>
                  <b>{item.title}</b>
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      <CtaBanner />
    </SiteShell>
  )
}
