import { FaqList } from "@/components/shared/FaqList"
import { HOME_FAQ } from "@/lib/faq"

export function FaqPreview() {
  return (
    <section className="faq" id="faq">
      <div className="wrap" style={{ maxWidth: 860 }}>
        <span className="lab">FAQ</span>
        <h2 className="h2" style={{ marginBottom: 36 }}>
          Good to know
        </h2>
        <FaqList items={HOME_FAQ} />
      </div>
    </section>
  )
}

export default FaqPreview
