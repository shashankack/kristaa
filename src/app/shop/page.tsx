import type { Metadata } from "next"

import { SiteShell } from "@/components/layout/SiteShell"
import { CtaBanner } from "@/components/shared/CtaBanner"
import { PageHero } from "@/components/shared/PageHero"
import { PillButton } from "@/components/shared/PillButton"
import { Reveal } from "@/components/shared/Reveal"

export const metadata: Metadata = {
  title: "Shop",
}

const PRODUCTS = [
  {
    tag: "Pocket size",
    title: (
      <>
        250 mL
        <br />
        Packaged water
      </>
    ),
    img: "/assets/b250.webp",
    alt: "KRISTAA 250 mL bottle",
    bestFor: "Meetings, school bags, travel",
    pack: "Sealed bottle, batch marked",
    bullets: [
      "Small, light and easy to carry",
      "Fits in any bag or cup holder",
    ],
    href: "/dealers?size=250%20mL",
  },
  {
    tag: "Everyday",
    title: (
      <>
        500 mL
        <br />
        Packaged water
      </>
    ),
    img: "/assets/b500.webp",
    alt: "KRISTAA 500 mL bottle",
    bestFor: "Desk, car and gym",
    pack: "Sealed bottle, batch marked",
    bullets: ["The all-day bottle", "Easy grip, easy to refill a glass"],
    href: "/dealers?size=500%20mL",
  },
  {
    tag: "Family size",
    title: (
      <>
        1 L
        <br />
        Packaged water
      </>
    ),
    img: "/assets/b1l.webp",
    alt: "KRISTAA 1 L bottle",
    bestFor: "The table, the road, the family",
    pack: "Sealed bottle, batch marked",
    bullets: ["Plenty to share", "Easy to pour, easy to recycle"],
    href: "/dealers?size=1%20L",
  },
] as const

export default function ShopPage() {
  return (
    <SiteShell inner>
      <PageHero
        label="Shop"
        title="Three sizes. One standard of clean."
        description="Pick the bottle that fits the moment. Every size is filled and sealed at our plant in Dharwad, Karnataka."
      />

      <section className="sec">
        <div className="wrap">
          <span className="lab">The range</span>
          <h2 className="h2">Our bottles</h2>
          <div className="plist">
            {PRODUCTS.map((p) => (
              <Reveal key={p.tag} className="cd">
                <div className="im">
                  <img className="bt" src={p.img} alt={p.alt} loading="lazy" decoding="async" />
                </div>
                <div className="tx">
                  <span className="tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <dl>
                    <dt>Best for</dt>
                    <dd>{p.bestFor}</dd>
                    <dt>Pack</dt>
                    <dd>{p.pack}</dd>
                  </dl>
                  <ul>
                    {p.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <PillButton href={p.href} variant="lt">
                    Enquire
                  </PillButton>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="split">
            <div className="sx">
              <span className="lab">Cases and bulk</span>
              <h2 className="h2">Stock up for the week, the shop or the event.</h2>
              <p className="lead">
                Sizes come in sealed cases. Tell us how many and where, and we will send a quote.
              </p>
              <PillButton href="/dealers">Ask for a quote</PillButton>
            </div>
            <figure className="sf">
              <img
                src="/assets/cooler.jpg"
                alt="Cases of KRISTAA bottles on ice"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <Reveal className="wrap">
          <span className="lab">How to order</span>
          <h2 className="h2">Three simple steps</h2>
          <div className="steps">
            <div>
              <h3>Tell us</h3>
              <p>Send the size, quantity and your city through the dealer form.</p>
            </div>
            <div>
              <h3>Get a quote</h3>
              <p>Our team gets back to you with price and timing.</p>
            </div>
            <div>
              <h3>Delivered</h3>
              <p>We dispatch from Dharwad to your shop, hotel or event.</p>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBanner />
    </SiteShell>
  )
}
