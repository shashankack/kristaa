"use client"

import { useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { useHideOnScroll } from "@/hooks/useScrollEffects"
import {
  DEALERS_LINK,
  LOGO_DARK_BG,
  LOGO_LIGHT_BG,
  NAV_LEFT,
  NAV_MOBILE_HOME,
  NAV_MOBILE_INNER,
  NAV_RIGHT,
  type NavLink,
} from "@/lib/site"
import { MenuIcon } from "@/components/shared/Icons"
import { PillButton } from "@/components/shared/PillButton"

type SiteHeaderProps = {
  variant?: "home" | "inner"
}

export function SiteHeader({ variant = "home" }: SiteHeaderProps) {
  const pathname = usePathname() ?? "/"
  const menuRef = useRef<HTMLInputElement>(null)
  const hidden = useHideOnScroll(menuRef)

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)

  const closeMenu = () => {
    const box = document.getElementById("mn") as HTMLInputElement | null
    if (box) box.checked = false
  }

  const renderLink = (l: NavLink, onClick?: () => void) => {
    const active = isActive(l.href)
    return (
      <Link
        key={l.href}
        href={l.href}
        className={active ? "on" : undefined}
        aria-current={active ? "page" : undefined}
        onClick={onClick}
      >
        {l.label}
      </Link>
    )
  }

  const mobileLinks = variant === "inner" ? NAV_MOBILE_INNER : NAV_MOBILE_HOME

  return (
    <header className={hidden ? "hid" : undefined}>
      <input
        type="checkbox"
        id="mn"
        className="sr"
        aria-label="Open menu"
        ref={menuRef}
      />
      <div className="nv">
        <div className="l lk">{NAV_LEFT.map((l) => renderLink(l))}</div>
        <Link className="lg" href="/" aria-label="KRISTAA home">
          <img className="d" src={LOGO_DARK_BG} alt="KRISTAA" />
          <img className="w" src={LOGO_LIGHT_BG} alt="" />
        </Link>
        <div className="r lk">
          {NAV_RIGHT.map((l) => renderLink(l))}
          <PillButton href={DEALERS_LINK.href}>{DEALERS_LINK.label}</PillButton>
        </div>
        <label htmlFor="mn" className="burger">
          <MenuIcon />
        </label>
        <nav className="mm" aria-label="Menu">
          {mobileLinks.map((l) => renderLink(l, closeMenu))}
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader
