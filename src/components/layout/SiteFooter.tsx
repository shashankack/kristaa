import Link from "next/link"

import {
  COPYRIGHT,
  EMAIL,
  LOGO_DARK_BG,
  NAV_LINKS,
  PLANT_ADDRESS,
  TAGLINE,
} from "@/lib/site"
import { PillButton } from "@/components/shared/PillButton"

export function SiteFooter() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft1">
          <Link href="/" className="fwm" aria-label="KRISTAA home">
            <img src={LOGO_DARK_BG} alt="KRISTAA" />
          </Link>
          <p>{TAGLINE}</p>
          <PillButton href="/dealers" variant="lt">
            Enquire now
          </PillButton>
        </div>
        <div className="ft2">
          <nav aria-label="Footer">
            <b>Explore</b>
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div>
            <b>Plant</b>
            <span style={{ whiteSpace: "pre-line" }}>{PLANT_ADDRESS}</span>
          </div>
          <div>
            <b>Email</b>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
        <div className="ft3">
          <small>{COPYRIGHT}</small>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
