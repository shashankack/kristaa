import { SiteShell } from "@/components/layout/SiteShell"
import { CollectionSection } from "@/components/sections/CollectionSection"
import { FaqPreview } from "@/components/sections/FaqPreview"
import { FlySection } from "@/components/sections/FlySection"
import { HeroSection } from "@/components/sections/HeroSection"
import { MarqueeSection } from "@/components/sections/MarqueeSection"
import { MomentsBento } from "@/components/sections/MomentsBento"
import { QualityPreview } from "@/components/sections/QualityPreview"
import { StorySection } from "@/components/sections/StorySection"
import { DealerSection } from "@/components/shared/DealerSection"
import { ScrollTop } from "@/components/shared/ScrollTop"

export default function HomePage() {
  return (
    <SiteShell>
      <ScrollTop />
      <HeroSection />
      <CollectionSection />
      <QualityPreview />
      <FlySection />
      <StorySection />
      <MarqueeSection />
      <MomentsBento />
      <DealerSection />
      <FaqPreview />
    </SiteShell>
  )
}
