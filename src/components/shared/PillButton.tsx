import Link from "next/link"
import type { MouseEventHandler } from "react"

import { cn } from "@/lib/utils"

import { ArrowIcon, ChatIcon } from "./Icons"

type PillButtonProps = {
  href?: string
  children: string
  variant?: "default" | "lt"
  className?: string
  as?: "a" | "button"
  type?: "button" | "submit" | "reset"
  onClick?: MouseEventHandler<HTMLElement>
  icon?: "arrow" | "chat"
  disabled?: boolean
}

function PillContent({
  children,
  icon,
}: {
  children: string
  icon: "arrow" | "chat"
}) {
  return (
    <>
      <span className="tf">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <span className="pi" aria-hidden="true">
        {icon === "chat" ? (
          <ChatIcon />
        ) : (
          <span className="ai">
            <ArrowIcon />
            <ArrowIcon />
          </span>
        )}
      </span>
    </>
  )
}

export function PillButton({
  href,
  children,
  variant = "default",
  className,
  as = "a",
  type = "button",
  onClick,
  icon = "arrow",
  disabled = false,
}: PillButtonProps) {
  const classes = cn("pillbtn", variant === "lt" && "lt", className)
  const content = <PillContent icon={icon}>{children}</PillContent>

  if (as === "button") {
    return (
      <button
        className={classes}
        type={type}
        disabled={disabled}
        onClick={onClick as MouseEventHandler<HTMLButtonElement> | undefined}
      >
        {content}
      </button>
    )
  }

  const target = href ?? "#"

  if (target.startsWith("/")) {
    return (
      <Link
        className={classes}
        href={target}
        onClick={onClick as MouseEventHandler<HTMLAnchorElement> | undefined}
      >
        {content}
      </Link>
    )
  }

  return (
    <a
      className={classes}
      href={target}
      onClick={onClick as MouseEventHandler<HTMLAnchorElement> | undefined}
    >
      {content}
    </a>
  )
}

export default PillButton
