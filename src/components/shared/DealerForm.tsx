"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { EMAIL, SIZE_OPTIONS } from "@/lib/site"

import { PillButton } from "./PillButton"

type DealerFormProps = {
  /** e.g. from `?size=500 mL`. Ignored if it is not one of the known sizes. */
  defaultSize?: string
}

export function DealerForm({ defaultSize }: DealerFormProps) {
  const size = SIZE_OPTIONS.find((s) => s === defaultSize)

  return (
    <form
      className="form"
      action={`mailto:${EMAIL}`}
      method="post"
      encType="text/plain"
    >
      <div className="f">
        <Label htmlFor="n">Name</Label>
        <Input id="n" name="Name" type="text" placeholder="Your name" />
      </div>
      <div className="f">
        <Label htmlFor="p">Phone</Label>
        <Input id="p" name="Phone" type="tel" placeholder="Your phone number" />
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
    </form>
  )
}

export default DealerForm
