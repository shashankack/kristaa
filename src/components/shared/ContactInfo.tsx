import { EMAIL, PLANT_ADDRESS } from "@/lib/site"

export function ContactInfo() {
  return (
    <div className="info">
      <b>Email</b>
      <span>{EMAIL}</span>
      <b>Plant</b>
      <span style={{ whiteSpace: "pre-line" }}>{PLANT_ADDRESS}</span>
    </div>
  )
}

export default ContactInfo
