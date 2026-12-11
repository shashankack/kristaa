import Link from "next/link"

import { PillButton } from "@/components/shared/PillButton"
import { Reveal } from "@/components/shared/Reveal"

const MOMENTS = [
  {
    src: "m_car.webp",
    alt: "KRISTAA cartons and bottles on a car seat",
    pos: "50% 50%",
    label: "On the go",
    tall: true,
  },
  {
    src: "m_still.webp",
    alt: "KRISTAA bottle beside a glass in warm light",
    pos: "72% 78%",
    label: "At home",
  },
  {
    src: "m_spiral.webp",
    alt: "KRISTAA 1 L bottle",
    pos: "50% 50%",
    label: "Family size",
  },
  {
    src: "m_hand.webp",
    alt: "A hand taking a KRISTAA 1 L bottle from a shelf",
    pos: "60% 40%",
    label: "On the shelf",
  },
  {
    src: "marble_table.png",
    alt: "KRISTAA bottles on a marble table",
    pos: "50% 50%",
    label: "At the party",
  },
]

export function MomentsBento() {
  return (
    <section className="sec" id="moments" style={{ paddingTop: 40 }}>
      <Reveal className="wrap">
        <span className="lab">Moments</span>
        <h2 className="h2">Made for every table</h2>
        <div className="mom bento">
          {MOMENTS.map((m) => (
            <Link
              key={m.src}
              href="/moments"
              className={m.tall ? "tall" : undefined}
            >
              <img
                src={`/assets/${m.src}`}
                alt={m.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: m.pos }}
              />
              <span>
                <b>{m.label}</b>
              </span>
            </Link>
          ))}
        </div>
        <div className="more">
          <PillButton href="/moments">See all moments</PillButton>
        </div>
      </Reveal>
    </section>
  )
}

export default MomentsBento
