import type { Metadata } from "next"

import { SiteShell } from "@/components/layout/SiteShell"
import { CtaBanner } from "@/components/shared/CtaBanner"
import { FaqList } from "@/components/shared/FaqList"
import { PageHero } from "@/components/shared/PageHero"
import { Reveal } from "@/components/shared/Reveal"
import { PAGE_FAQ } from "@/lib/faq"

export const metadata: Metadata = {
  title: "FAQ",
}

export default function FaqPage() {
  return (
    <SiteShell inner>
      <PageHero
        label="FAQ"
        title="Good to know."
        description="Quick answers to the questions we hear most."
      />

      <section className="faq">
        <Reveal className="wrap" style={{ maxWidth: 860 }}>
          <FaqList items={PAGE_FAQ} />
        </Reveal>
      </section>

      <CtaBanner />
    </SiteShell>
  )
}
