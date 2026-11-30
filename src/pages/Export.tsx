const steps = [
  ['Sourcing', 'Name the variety and the market it is intended for.'],
  ['Specification', 'Discuss grade, pack style and expected volume.'],
  ['Preparation', 'Align the order details before packing is confirmed.'],
  ['Documents', 'Identify paperwork requirements for the destination.'],
  ['Shipment', 'Coordinate timing and shipment details for the order.'],
  ['Delivery', 'Track the agreed handoff and destination arrangements.'],
]

export default function Export() {
  return <main>
    <section className="mx-auto grid max-w-content gap-8 px-gutter py-14 md:grid-cols-[1fr_0.9fr] md:items-center md:py-20">
      <div><p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-primary">Wholesale · Import · Export</p><h1 className="mt-3 text-[length:var(--hero-mobile)] md:text-[length:var(--hero-size)]">Move Saudi dates with a clear plan.</h1><p className="mt-5 max-w-xl text-lg text-muted-foreground">A practical sequence for buyers arranging date supply across markets, from first specification to destination.</p></div>
      <img className="aspect-[4/3] w-full rounded-xl object-cover shadow-raised" src="/images/date-export.webp" width="1200" height="900" alt="Freight containers waiting at a port for international shipment" fetchPriority="high" />
    </section>
    <section className="bg-[var(--brown-band)] text-[var(--brown-band-ink)]" aria-labelledby="steps-heading">
      <div className="mx-auto max-w-content px-gutter py-14 md:py-20">
        <h2 id="steps-heading" className="max-w-2xl text-3xl md:text-4xl">Six details take an order from request to route.</h2>
        <ol className="mt-9 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([title, text], i) => <li key={title} className="border-t border-[color-mix(in_oklch,var(--brown-band-ink)_28%,transparent)] py-5">
            <p className="font-label text-xs font-semibold tracking-[0.12em] text-accent">STEP 0{i + 1}</p><h3 className="mt-2 text-2xl">{title}</h3><p className="mt-2 max-w-sm text-sm opacity-85">{text}</p>
          </li>)}
        </ol>
      </div>
    </section>
    <section className="mx-auto grid max-w-content gap-7 px-gutter py-14 md:grid-cols-2 md:items-center md:py-20">
      <div><h2 className="text-3xl md:text-4xl">Pack formats depend on the order.</h2><p className="mt-4 max-w-xl text-muted-foreground">Bulk and retail-ready options can be discussed against variety, grade and destination. Share your preferred presentation so requirements can be checked together.</p></div>
      <img className="aspect-[3/2] w-full rounded-xl object-cover" src="/images/date-packing.webp" width="1200" height="800" loading="lazy" alt="Date preparation and packing work for wholesale supply" />
    </section>
  </main>
}
