import { Link } from 'react-router'

const dates = [
  { name: 'Medjool', image: '/images/medjool-tray.webp', alt: 'Medjool dates arranged in a serving tray', origin: 'Grown in date-producing regions of Saudi Arabia', character: 'Large fruit with a soft bite and rich sweetness.', use: 'Gift, hospitality and retail assortments', packs: 'Bulk and retail-ready formats by inquiry' },
  { name: 'Ajwa', image: '/images/ajwa-variety.webp', alt: 'Dark dates arranged with almonds in a woven basket', origin: 'Associated with the Madinah region', character: 'Dark skin and a distinctive, tender texture.', use: 'Gift and premium retail assortments', packs: 'Bulk and retail-ready formats by inquiry' },
  { name: 'Safawi', image: '/images/safawi-dates.webp', alt: 'Safawi dates', origin: 'A Saudi date variety familiar to Madinah buyers', character: 'Deep colour with a soft, gently sweet character.', use: 'Retail, hospitality and wholesale', packs: 'Bulk and retail-ready formats by inquiry' },
  { name: 'Sukkari', image: '/images/sukkari-variety.webp', alt: 'Dates served with tea on an elegant table', origin: 'Saudi Arabia', character: 'Golden colour and soft, pronounced sweetness.', use: 'Retail, gifting and serving', packs: 'Bulk and retail-ready formats by inquiry' },
  { name: 'Khalas', image: '/images/khalas-variety.webp', alt: 'Dates presented with tea on a serving table', origin: 'Saudi Arabia', character: 'Balanced sweetness and a familiar date flavour.', use: 'Everyday retail and hospitality', packs: 'Bulk and retail-ready formats by inquiry' },
]

export default function Varieties() {
  return <main>
    <section className="mx-auto max-w-content px-gutter pb-10 pt-14 md:pb-14 md:pt-20">
      <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-primary">The date range</p>
      <h1 className="mt-3 max-w-3xl text-[length:var(--hero-mobile)] md:text-[length:var(--hero-size)]">Find the variety that fits your market.</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Compare character and intended use, then ask about the grade and pack format that suits your buyers.</p>
    </section>
    <section className="bg-secondary py-10 md:py-16" aria-label="Saudi date varieties">
      <div className="mx-auto grid max-w-content gap-6 px-gutter">
        {dates.map((date, index) => <article key={date.name} className={`grid overflow-hidden rounded-xl bg-card shadow-raised md:grid-cols-[0.72fr_1.28fr] ${index % 2 ? 'md:grid-cols-[1.28fr_0.72fr]' : ''}`}>
          <img className={`aspect-[4/3] h-full w-full object-cover ${index % 2 ? 'md:order-2' : ''}`} src={date.image} width="900" height="675" alt={date.alt} loading="lazy" />
          <div className="p-6 md:p-8">
            <h2 className="font-display text-3xl">{date.name}</h2>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              {[['Origin', date.origin], ['Character', date.character], ['Good for', date.use], ['Pack formats', date.packs]].map(([label, value]) => <div key={label}><dt className="font-label text-xs font-semibold uppercase tracking-[0.1em] text-primary">{label}</dt><dd className="mt-1 text-sm text-muted-foreground">{value}</dd></div>)}
            </dl>
          </div>
        </article>)}
      </div>
    </section>
    <section className="mx-auto flex max-w-content flex-col gap-5 px-gutter py-14 md:flex-row md:items-center md:justify-between md:py-20">
      <div><h2 className="text-3xl">Need a specific grade or pack?</h2><p className="mt-2 text-muted-foreground">Tell us your destination and the format you have in mind.</p></div>
      <Link to="/contact" className="inline-flex min-h-12 items-center justify-center rounded-md bg-accent px-6 font-semibold text-accent-foreground">Ask about availability</Link>
    </section>
  </main>
}
