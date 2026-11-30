export default function Company() {
  return <main>
    <section className="mx-auto grid max-w-content gap-9 px-gutter py-14 md:grid-cols-[0.86fr_1.14fr] md:items-center md:py-20">
      <div><p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-primary">Madinah Dates</p><h1 className="mt-3 text-[length:var(--hero-mobile)] md:text-[length:var(--hero-size)]">A date order starts with the right details.</h1><p className="mt-5 max-w-lg text-lg text-muted-foreground">We help buyers specify the Saudi varieties, grade and pack format they need for their market.</p></div>
      <img className="aspect-[4/3] w-full rounded-xl object-cover shadow-raised" src="/images/date-packing.webp" width="1200" height="900" alt="Dates being prepared at a packing facility for wholesale orders" fetchPriority="high" />
    </section>
    <section className="bg-secondary py-14 md:py-20" aria-labelledby="checks-heading">
      <div className="mx-auto grid max-w-content gap-10 px-gutter md:grid-cols-[0.72fr_1.28fr]">
        <div><h2 id="checks-heading" className="text-3xl md:text-4xl">The checks that shape a clear order.</h2><p className="mt-4 text-muted-foreground">The exact specification depends on variety and destination. These are the details buyers can align before an order moves ahead.</p></div>
        <ol className="border-t border-border">
          {[['Variety', 'Confirm the date type and intended use.'], ['Grade', 'Agree the size and quality specification for the order.'], ['Pack', 'Choose bulk or retail-ready presentation as applicable.'], ['Destination', 'Confirm destination requirements and shipping documents.']].map(([title, text], i) => <li key={title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-border py-5"><span className="font-display text-2xl text-primary">0{i + 1}</span><div><h3 className="text-xl">{title}</h3><p className="mt-1 text-muted-foreground">{text}</p></div></li>)}
        </ol>
      </div>
    </section>
    <section className="mx-auto grid max-w-content gap-8 px-gutter py-14 md:grid-cols-[1fr_0.9fr] md:items-center md:py-20">
      <img className="aspect-[3/2] w-full rounded-xl object-cover" src="/images/date-export.webp" width="1200" height="800" alt="Cargo containers at a port, representing the export leg of a date order" loading="lazy" />
      <div><h2 className="text-3xl md:text-4xl">Made for a conversation with a buyer.</h2><p className="mt-4 text-muted-foreground">We keep the first step practical: variety, volume, pack format and destination. Share what you know, and we can identify what still needs confirming.</p></div>
    </section>
  </main>
}
