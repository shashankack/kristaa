import { PillButton } from "./PillButton"

export function CtaBanner() {
  return (
    <section className="cta">
      <div className="wrap">
        <span className="lab">Dealers and bulk orders</span>
        <h2 className="h2">Want KRISTAA in your shop, hotel or event?</h2>
        <PillButton href="/dealers" variant="lt">
          Send an enquiry
        </PillButton>
      </div>
    </section>
  )
}

export default CtaBanner
