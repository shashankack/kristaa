import type { Metadata } from "next"

import { SiteShell } from "@/components/layout/SiteShell"
import { CtaBanner } from "@/components/shared/CtaBanner"
import { PageHero } from "@/components/shared/PageHero"
import { Reveal } from "@/components/shared/Reveal"

export const metadata: Metadata = {
  title: "Quality",
}

export default function QualityPage() {
  return (
    <SiteShell inner>
      <PageHero
        label="Quality"
        title="Every moment deserves better hydration."
        description="From the source to the seal, every bottle of KRISTAA is handled with care and checked before it leaves our plant."
      />

      <section className="sec">
        <Reveal className="wrap">
          <span className="lab">Our process</span>
          <h2 className="h2">From source to seal</h2>
          <div className="steps">
            <div>
              <h3>Sourced</h3>
              <p>Water is collected and treated at our plant in Dharwad.</p>
            </div>
            <div>
              <h3>Purified</h3>
              <p>It goes through multi-stage filtration and purification.</p>
            </div>
            <div>
              <h3>Tested</h3>
              <p>Every batch is tested before dispatch.</p>
            </div>
            <div>
              <h3>Sealed</h3>
              <p>Bottles are filled, sealed and batch marked.</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="sec">
        <Reveal className="wrap">
          <span className="lab">In your hand</span>
          <h2 className="h2">Clean you can see</h2>
          <p className="lead">
            A clear bottle, a tight seal and a batch mark on every pack, so you always know what you
            are drinking.
          </p>
          <div className="duo">
            <figure>
              <img src="/assets/m_ledge.webp" alt="KRISTAA 500 mL bottle" loading="lazy" />
            </figure>
            <figure>
              <img
                src="/assets/m_marble.webp"
                alt="KRISTAA bottle on a restaurant table"
                loading="lazy"
                style={{ objectPosition: "50% 22%" }}
              />
            </figure>
          </div>
        </Reveal>
      </section>

      <CtaBanner />
    </SiteShell>
  )
}
