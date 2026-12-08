const SEQUENCE = ["Pure", "Clear", "Crisp", "Kristaa"] as const

function MarqueeGroup({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div className="mqw-group" aria-hidden={ariaHidden || undefined}>
      {/* Repeat twice inside each group so the strip is always wider than the viewport */}
      {[0, 1].map((copy) =>
        SEQUENCE.map((w, i) => (
          <span
            key={`${copy}-${w}`}
            className={(i + copy * SEQUENCE.length) % 2 === 1 ? "o" : undefined}
          >
            {w}
          </span>
        )),
      )}
    </div>
  )
}

/** Infinite horizontal word marquee — Pure / Clear / Crisp / Kristaa */
export function MarqueeSection() {
  return (
    <section className="mqw" aria-hidden="true">
      <div className="mqw-track">
        <MarqueeGroup />
        <MarqueeGroup ariaHidden />
      </div>
    </section>
  )
}

export default MarqueeSection
