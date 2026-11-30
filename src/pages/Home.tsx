import { Link } from 'react-router'

const varieties = [
  { name: 'Medjool', arabic: 'مجدول', image: '/images/medjool-tray.webp', alt: 'Medjool dates arranged in a serving tray', note: 'Large, soft and richly sweet' },
  { name: 'Ajwa', arabic: 'عجوة', image: '/images/ajwa-variety.webp', alt: 'Dark dates arranged with almonds in a woven basket', note: 'Distinctive dark fruit from Madinah' },
  { name: 'Safawi', arabic: 'صفاوي', image: '/images/safawi-dates.webp', alt: 'Deep-brown Safawi dates', note: 'A tender, gently sweet date' },
  { name: 'Sukkari', arabic: 'سكري', image: '/images/sukkari-variety.webp', alt: 'Dates served with tea on an elegant table', note: 'Golden fruit with a soft texture' },
  { name: 'Khalas', arabic: 'خلاص', image: '/images/khalas-variety.webp', alt: 'Dates presented with tea on a serving table', note: 'Balanced sweetness for everyday use' },
]

export default function Home() {
  return <main>
    <section className="mx-auto grid max-w-content items-center gap-8 px-gutter pb-14 pt-8 md:grid-cols-[0.88fr_1.12fr] md:gap-12 md:py-16">
      <div className="order-1 md:order-1">
        <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-primary">Saudi dates · Wholesale & export</p>
        <h1 className="mt-4 max-w-xl text-[length:var(--hero-mobile)] md:text-[length:var(--hero-size)]">Saudi dates, selected for every order.</h1>
        <p className="mt-5 max-w-lg text-lg text-muted-foreground">From familiar favourites to distinctive Madinah varieties, find the dates and pack formats your market needs.</p>
        <p className="mt-3 font-display text-3xl font-semibold text-primary" lang="ar" dir="rtl">تمور المدينة</p>
        <Link to="/contact" className="mt-6 inline-flex min-h-12 items-center rounded-md bg-accent px-6 font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5">Discuss your order</Link>
        <Link to="/varieties" className="ml-5 inline-flex min-h-12 items-center font-semibold text-primary underline decoration-border underline-offset-4">Explore varieties</Link>
      </div>
      <figure className="relative order-2 md:order-2">
        <img className="aspect-[4/3] w-full rounded-xl object-cover shadow-raised" src="/images/medjool-dates-hero.webp" width="1200" height="900" alt="Close view of Medjool dates on a wooden tray, showing their size and glossy skin" fetchPriority="high" />
        <figcaption className="absolute bottom-4 left-4 rounded-md bg-background/95 px-4 py-3 text-sm font-semibold text-foreground">Selected Saudi date varieties</figcaption>
      </figure>
    </section>

    <section className="bg-secondary py-14 md:py-20" aria-labelledby="range-heading">
      <div className="mx-auto max-w-content px-gutter">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><h2 id="range-heading" className="max-w-xl text-3xl md:text-4xl">Five varieties, distinct character.</h2><p className="mt-3 max-w-xl text-muted-foreground">Choose by texture, sweetness and the people you serve.</p></div>
          <Link to="/varieties" className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">See the full range</Link>
        </div>
        <ul className="mt-8 flex snap-x gap-4 overflow-x-auto pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring md:grid md:grid-cols-6 md:overflow-visible" tabIndex={0} aria-label="Scroll through date varieties">
          {varieties.map(item => <li key={item.name} className={`w-[72vw] max-w-64 shrink-0 snap-start md:w-auto md:max-w-none ${item.name === 'Medjool' ? 'md:col-span-2' : ''}`}>
            <article className="h-full overflow-hidden rounded-lg bg-card shadow-raised">
              <img className="aspect-square w-full object-cover" src={item.image} width="600" height="600" loading="lazy" alt={item.alt} />
              <div className="p-4"><div className="flex items-baseline justify-between gap-2"><h3 className="font-display text-xl">{item.name}</h3><span className="font-display text-lg text-primary" lang="ar" dir="rtl">{item.arabic}</span></div><p className="mt-1 text-sm text-muted-foreground">{item.note}</p></div>
            </article>
          </li>)}
        </ul>
        <p className="text-xs text-muted-foreground md:hidden">Swipe to explore the varieties.</p>
      </div>
    </section>

    <section className="bg-[var(--brown-band)] text-[var(--brown-band-ink)]" aria-labelledby="journey-heading">
      <div className="mx-auto grid max-w-content gap-8 px-gutter pt-16 pb-16 md:grid-cols-[0.7fr_1.3fr] md:items-start md:pt-20 md:pb-16">
        <div><p className="font-label text-xs font-semibold uppercase tracking-[0.14em] opacity-75">From selection to shipment</p><h2 id="journey-heading" className="mt-3 max-w-md text-3xl md:text-4xl">A clear path from date to destination.</h2><p className="mt-4 max-w-sm opacity-85">We coordinate the details buyers need to move a date order forward.</p></div>
        <ol className="grid gap-0 sm:grid-cols-2">
          {[['01', 'Select', 'Choose the variety and intended market.'], ['02', 'Prepare', 'Align grade and pack requirements.'], ['03', 'Confirm', 'Review order and shipping documentation needs.'], ['04', 'Dispatch', 'Coordinate shipment details for the destination.']].map(([number, title, text]) => <li key={number} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-[color-mix(in_oklch,var(--brown-band-ink)_28%,transparent)] py-5">
            <span className="font-display text-xl text-accent">{number}</span><div><h3 className="text-xl">{title}</h3><p className="mt-1 text-sm opacity-80">{text}</p></div>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="mx-auto grid max-w-content gap-8 px-gutter py-16 md:grid-cols-[1fr_0.9fr] md:items-center md:py-20">
      <div><h2 className="max-w-xl text-3xl md:text-4xl">Start with the market you serve.</h2><p className="mt-4 max-w-xl text-muted-foreground">Share a variety, pack preference and estimated volume. We’ll help shape the next conversation around your requirements.</p><Link to="/contact" className="mt-6 inline-flex min-h-12 items-center rounded-md bg-accent px-6 font-semibold text-accent-foreground">Send an order inquiry</Link></div>
      <img className="aspect-[3/2] w-full rounded-xl object-cover" src="/images/date-packing.webp" width="1200" height="800" loading="lazy" alt="Date packing operation preparing fruit for wholesale orders" />
    </section>
  </main>
}
