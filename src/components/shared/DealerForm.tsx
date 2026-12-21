"use client"

import { useState, type FormEvent } from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { EMAIL, SIZE_OPTIONS } from "@/lib/site"

import { PillButton } from "./PillButton"

type DealerFormProps = {
  /** e.g. from `?size=500 mL`. Ignored if it is not one of the known sizes. */
  defaultSize?: string
}

type FormStatus = "idle" | "sent"

export function DealerForm({ defaultSize }: DealerFormProps) {
  const size = SIZE_OPTIONS.find((s) => s === defaultSize)
  const [status, setStatus] = useState<FormStatus>("idle")

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("Name") ?? "").trim()
    const phone = String(data.get("Phone") ?? "").trim()
    const city = String(data.get("City") ?? "").trim()
    const chosenSize = String(data.get("Size") ?? "").trim()
    const message = String(data.get("Message") ?? "").trim()

    const lines = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      city ? `City: ${city}` : "",
      chosenSize ? `Size: ${chosenSize}` : "",
      message ? `Message: ${message}` : "",
    ].filter(Boolean)

    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `KRISTAA enquiry from ${name}`,
    )}&body=${encodeURIComponent(lines.join("\n"))}`

    const link = document.createElement("a")
    link.href = href
    link.click()
    setStatus("sent")
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="f">
        <Label htmlFor="n">Name</Label>
        <Input id="n" name="Name" type="text" placeholder="Your name" required />
      </div>
      <div className="f">
        <Label htmlFor="p">Phone</Label>
        <Input
          id="p"
          name="Phone"
          type="tel"
          placeholder="Your phone number"
          required
        />
      </div>
      <div className="f">
        <Label htmlFor="c">City</Label>
        <Input id="c" name="City" type="text" placeholder="Your city" />
      </div>
      <div className="f">
        <Label htmlFor="s">Size</Label>
        <select id="s" name="Size" defaultValue={size}>
          {SIZE_OPTIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="f full">
        <Label htmlFor="m">Message</Label>
        <Textarea id="m" name="Message" placeholder="Tell us what you need" />
      </div>
      <PillButton as="button" type="submit" variant="lt">
        Send enquiry
      </PillButton>
      {status === "sent" ? (
        <p className="form-status" role="status">
          Your email app should open with this enquiry. Send it to{" "}
          {EMAIL} and we will get back to you.
        </p>
      ) : null}
    </form>
  )
}

export default DealerForm
