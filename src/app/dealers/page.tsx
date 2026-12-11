import type { Metadata } from "next"
import { Suspense } from "react"

import { SiteShell } from "@/components/layout/SiteShell"
import { DealerSection } from "@/components/shared/DealerSection"
import { PageHero } from "@/components/shared/PageHero"
import { Reveal } from "@/components/shared/Reveal"

import { DealersEnquiry } from "./DealersEnquiry"

export const metadata: Metadata = {
  title: "Dealers",
}

export default function DealersPage() {
  return (
    <SiteShell inner>
      <PageHero
        label="Dealers and bulk orders"
        title="Stock KRISTAA in your shop, hotel or event."
        description="Fill in the form and our team will get back to you with price, quantity and delivery details."
      />

      <Suspense fallback={<DealerSection label="Enquiry form" />}>
        <DealersEnquiry />
      </Suspense>

      <section className="sec">
        <Reveal className="wrap">
          <span className="lab">Why KRISTAA</span>
          <h2 className="h2">Good for your shelf</h2>
          <div className="steps">
            <div>
              <h3>Three sizes</h3>
              <p>250 mL, 500 mL and 1 L for every kind of buyer.</p>
            </div>
            <div>
              <h3>Made locally</h3>
              <p>Filled and sealed in Dharwad, Karnataka.</p>
            </div>
            <div>
              <h3>Bulk ready</h3>
              <p>Steady supply for shops, hotels, offices and events.</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="duo">
            <figure>
              <img
                src="/assets/m_hand.webp"
                alt="Hand holding a KRISTAA 1 L bottle"
                loading="lazy"
              />
            </figure>
            <figure>
              <img src="/assets/m_car.webp" alt="Cases of KRISTAA in a car" loading="lazy" />
            </figure>
          </Reveal>
        </div>
      </section>

      <div style={{ height: 80 }} />
    </SiteShell>
  )
}
