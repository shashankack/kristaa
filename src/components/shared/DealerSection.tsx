import { ContactInfo } from "./ContactInfo"
import { DealerForm } from "./DealerForm"

type DealerSectionProps = {
  /** Small label above the heading. Home: "Dealers and bulk orders", dealers page: "Enquiry form". */
  label?: string
  title?: string
  defaultSize?: string
}

/** The full `.dealer#contact` block: heading, form and contact info. */
export function DealerSection({
  label = "Dealers and bulk orders",
  title = "Stock KRISTAA in your shop, hotel or event.",
  defaultSize,
}: DealerSectionProps) {
  return (
    <section className="dealer" id="contact">
      <img className="mt" src="/assets/mountains_ow.webp" alt="" />
      <div className="wrap">
        <div className="two">
          <div>
            <span className="lab">{label}</span>
            <h2 className="h2">{title}</h2>
            <DealerForm defaultSize={defaultSize} />
          </div>
          <ContactInfo />
        </div>
      </div>
    </section>
  )
}

export default DealerSection
