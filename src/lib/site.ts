export const SITE_NAME = "KRISTAA"
export const SITE_URL = "www.kristaawater.com"
export const COMPANY = "KGP Beverages"
export const EMAIL = "support@kristaawater.com"
export const PLANT_ADDRESS = "KGP BEVERAGES\nKarwar Road, Hubli - 580 024."
export const TAGLINE = "Clarity in every sip"
export const COPYRIGHT = "\u00A9 2026 KGP Beverages \u00B7 www.kristaawater.com"

export const SIZE_OPTIONS = ["250 mL", "500 mL", "1 L", "All sizes"] as const
export type SizeOption = (typeof SIZE_OPTIONS)[number]

export type NavLink = { href: string; label: string }

export const HOME_LINK: NavLink = { href: "/", label: "Home" }
export const SHOP_LINK: NavLink = { href: "/shop", label: "Shop" }
export const QUALITY_LINK: NavLink = { href: "/quality", label: "Quality" }
export const MOMENTS_LINK: NavLink = { href: "/moments", label: "Moments" }
export const FAQ_LINK: NavLink = { href: "/faq", label: "FAQ" }
export const DEALERS_LINK: NavLink = { href: "/dealers", label: "Dealers" }
export const ENQUIRE_LINK: NavLink = { href: "/dealers", label: "Enquire" }

/** Links in the left cluster of the header (desktop). */
export const NAV_LEFT: NavLink[] = [SHOP_LINK, QUALITY_LINK, MOMENTS_LINK]
/** Plain link in the right cluster of the header (desktop), before the Enquire pill. */
export const NAV_RIGHT: NavLink[] = [FAQ_LINK]

/** Mobile menu links. Inner pages get Home first. */
export const NAV_MOBILE_HOME: NavLink[] = [
  SHOP_LINK,
  QUALITY_LINK,
  MOMENTS_LINK,
  FAQ_LINK,
  ENQUIRE_LINK,
]
export const NAV_MOBILE_INNER: NavLink[] = [HOME_LINK, ...NAV_MOBILE_HOME]

/** Footer "Explore" links. */
export const NAV_LINKS: NavLink[] = [
  SHOP_LINK,
  QUALITY_LINK,
  MOMENTS_LINK,
  FAQ_LINK,
  DEALERS_LINK,
]

export const LOGO_DARK_BG = "/assets/word_ow.webp"
export const LOGO_LIGHT_BG = "/assets/word_bg.webp"
