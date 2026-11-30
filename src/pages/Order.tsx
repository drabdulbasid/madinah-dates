import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'

const products = [
  { name: 'Medjool', arabic: 'مجدول', image: '/images/medjool-tray.webp', alt: 'Medjool dates arranged in a serving tray' },
  { name: 'Ajwa', arabic: 'عجوة', image: '/images/ajwa-variety.webp', alt: 'Dark Ajwa dates in a woven basket' },
  { name: 'Safawi', arabic: 'صفاوي', image: '/images/safawi-dates.webp', alt: 'Deep-brown Safawi dates' },
  { name: 'Sukkari', arabic: 'سكري', image: '/images/sukkari-variety.webp', alt: 'Sukkari dates served with tea' },
  { name: 'Khalas', arabic: 'خلاص', image: '/images/khalas-variety.webp', alt: 'Khalas dates presented for serving' },
]

type Cart = Record<string, number>

export default function Order() {
  const [cart, setCart] = useState<Cart>({})
  const [country, setCountry] = useState('')
  const [payment, setPayment] = useState('')
  const [error, setError] = useState('')
  const [review, setReview] = useState(false)
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)

  function changeQuantity(name: string, quantity: number) {
    setCart(current => ({ ...current, [name]: Math.max(0, quantity) }))
    setReview(false)
    setError('')
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!count) return setError('Choose at least one date variety and quantity to continue.')
    if (!country.trim()) return setError('Enter the delivery country so shipping can be reviewed.')
    if (!payment) return setError('Select your preferred payment arrangement.')
    setError('')
    setReview(true)
  }

  return <main>
    <section className="mx-auto grid max-w-content gap-8 px-gutter py-12 md:grid-cols-[0.8fr_1.2fr] md:items-end md:py-16">
      <div><p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-primary">Online order request</p><h1 className="mt-3 text-[length:var(--hero-mobile)] md:text-[length:var(--hero-size)]">Build a date order, your way.</h1><p className="mt-4 max-w-xl text-lg text-muted-foreground">Select varieties and quantities to request an order review. Final availability, pricing, delivery and payment terms must be confirmed with the business.</p></div>
      <div className="flex items-center gap-4 rounded-xl bg-secondary p-5 md:justify-self-end"><span className="font-display text-4xl text-primary" aria-hidden="true">{count}</span><span className="text-sm text-muted-foreground">{count === 1 ? 'item selected' : 'items selected'}<br />No payment is taken here.</span></div>
    </section>

    <section className="bg-secondary py-10 md:py-14" aria-label="Choose dates and order details">
      <form className="mx-auto grid max-w-content gap-8 px-gutter lg:grid-cols-[1.35fr_0.65fr]" onSubmit={submit} noValidate>
        <div>
          <h2 className="text-2xl md:text-3xl">Choose your dates</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {products.map(product => <li key={product.name} className="grid grid-cols-[6rem_1fr] gap-4 overflow-hidden rounded-xl bg-card p-3 shadow-raised">
              <img className="h-24 w-24 rounded-md object-cover" src={product.image} width="600" height="600" loading="lazy" alt={product.alt} />
              <div className="flex min-w-0 flex-col justify-between py-1"><div className="flex items-baseline justify-between gap-2"><h3 className="font-display text-xl">{product.name}</h3><span className="text-sm text-muted-foreground" lang="ar" dir="rtl">{product.arabic}</span></div>
                <label htmlFor={`quantity-${product.name}`} className="text-xs font-semibold text-muted-foreground">Quantity (units to discuss)</label>
                <input id={`quantity-${product.name}`} className="min-h-11 w-full rounded-md border border-input bg-background px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring" type="number" min="0" step="1" inputMode="numeric" value={cart[product.name] || ''} onChange={event => changeQuantity(product.name, Number(event.target.value))} aria-label={`${product.name} quantity`} />
              </div>
            </li>)}
          </ul>
        </div>

        <aside className="h-fit rounded-xl bg-card p-5 shadow-raised md:p-7">
          <h2 className="font-display text-2xl">Delivery & payment preference</h2>
          <p className="mt-2 text-sm text-muted-foreground">These details help frame a quote; no charge or booking is made.</p>
          <div className="mt-6"><label htmlFor="delivery-country" className="text-sm font-semibold">Delivery country</label><input id="delivery-country" className="mt-1 min-h-12 w-full rounded-md border border-input bg-background px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring" autoComplete="country-name" value={country} onChange={event => { setCountry(event.target.value); setReview(false); setError('') }} /></div>
          <fieldset className="mt-6"><legend className="text-sm font-semibold">Preferred payment arrangement</legend><div className="mt-2 grid gap-2">
            {[['invoice', 'Invoice / bank transfer'], ['card', 'Card payment, if available'], ['discuss', 'Discuss payment options']].map(([value, label]) => <label key={value} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-border px-3"><input type="radio" name="payment" value={value} checked={payment === value} onChange={() => { setPayment(value); setReview(false); setError('') }} className="size-4 accent-primary" /> <span className="text-sm">{label}</span></label>)}
          </div></fieldset>
          <p className="mt-5 rounded-lg bg-secondary p-4 text-sm text-muted-foreground">Payment methods, currency, secure checkout and any applicable fees must be confirmed directly. This form does not collect payment details.</p>
          {error && <p className="mt-4 text-sm font-medium text-destructive" role="alert">{error}</p>}
          <button type="submit" className="mt-5 min-h-12 w-full rounded-md bg-accent px-5 font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">Review order request</button>
        </aside>
      </form>
    </section>

    {review && <section className="mx-auto max-w-content px-gutter py-10" aria-live="polite"><div className="rounded-xl bg-primary p-6 text-primary-foreground md:p-8"><h2 className="font-display text-2xl">Your order request is prepared.</h2><p className="mt-2 max-w-2xl">{count} {count === 1 ? 'unit' : 'units'} requested across {Object.values(cart).filter(quantity => quantity > 0).length} date {Object.values(cart).filter(quantity => quantity > 0).length === 1 ? 'variety' : 'varieties'}, delivery to {country}, with your preference noted. Nothing has been sent and no payment has been taken: this site has no order or payment service connected.</p><Link to="/contact" className="mt-5 inline-flex min-h-11 items-center rounded-md bg-accent px-5 font-semibold text-accent-foreground">Continue with an inquiry</Link></div></section>}
  </main>
}
