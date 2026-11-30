import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'

const initial = { name: '', company: '', country: '', variety: '', volume: '' }

type Inquiry = typeof initial

export default function Contact() {
  const [values, setValues] = useState<Inquiry>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof Inquiry, string>>>({})
  const [sent, setSent] = useState(false)

  function update(field: keyof Inquiry, value: string) {
    setValues(current => ({ ...current, [field]: value }))
    setSent(false)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Partial<Record<keyof Inquiry, string>> = {}
    if (!values.name.trim()) next.name = 'Enter your name.'
    if (!values.company.trim()) next.company = 'Enter your company.'
    if (!values.country.trim()) next.country = 'Enter your country.'
    if (!values.variety) next.variety = 'Choose a variety or select “Not sure yet”.'
    if (!values.volume.trim()) next.volume = 'Add an estimated volume or write “To discuss”.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  const fieldClass = 'mt-1 min-h-12 w-full rounded-md border border-input bg-background px-3 text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring'

  return <main>
    <section className="mx-auto grid max-w-content gap-10 px-gutter py-14 md:grid-cols-[0.8fr_1.2fr] md:py-20">
      <div><p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-primary">Buyer inquiry</p><h1 className="mt-3 text-[length:var(--hero-mobile)] md:text-[length:var(--hero-size)]">Tell us what your market needs.</h1><p className="mt-5 max-w-md text-lg text-muted-foreground">Share the variety, destination and approximate volume. We’ll use those details to frame the next conversation.</p>
        <div className="mt-8 rounded-lg bg-secondary p-5"><h2 className="text-xl">A note about this form</h2><p className="mt-2 text-sm text-muted-foreground">This prototype validates your details in the browser but cannot send or store an inquiry. Please do not enter sensitive information.</p></div>
      </div>
      <div className="rounded-xl bg-secondary p-5 md:p-8">
        {sent ? <div role="status" className="rounded-lg bg-card p-6"><h2 className="text-2xl">Your inquiry details are ready.</h2><p className="mt-3 text-muted-foreground">This website has no message-delivery service yet, so nothing has been sent. Please contact the site owner through their verified business channel to share these details.</p><button type="button" className="mt-5 min-h-11 rounded-md bg-primary px-5 font-semibold text-primary-foreground" onClick={() => setSent(false)}>Review your details</button></div> : <form noValidate onSubmit={submit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="buyer-name" className="text-sm font-semibold">Your name</label><input id="buyer-name" className={fieldClass} autoComplete="name" value={values.name} onChange={e => update('name', e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <p id="name-error" className="mt-1 text-sm text-destructive">{errors.name}</p>}</div>
            <div><label htmlFor="buyer-company" className="text-sm font-semibold">Company</label><input id="buyer-company" className={fieldClass} autoComplete="organization" value={values.company} onChange={e => update('company', e.target.value)} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? 'company-error' : undefined} />{errors.company && <p id="company-error" className="mt-1 text-sm text-destructive">{errors.company}</p>}</div>
            <div><label htmlFor="buyer-country" className="text-sm font-semibold">Country</label><input id="buyer-country" className={fieldClass} autoComplete="country-name" value={values.country} onChange={e => update('country', e.target.value)} aria-invalid={Boolean(errors.country)} aria-describedby={errors.country ? 'country-error' : undefined} />{errors.country && <p id="country-error" className="mt-1 text-sm text-destructive">{errors.country}</p>}</div>
            <div><label htmlFor="buyer-variety" className="text-sm font-semibold">Variety</label><select id="buyer-variety" className={fieldClass} value={values.variety} onChange={e => update('variety', e.target.value)} aria-invalid={Boolean(errors.variety)} aria-describedby={errors.variety ? 'variety-error' : undefined}><option value="">Choose a variety</option><option>Medjool</option><option>Ajwa</option><option>Safawi</option><option>Sukkari</option><option>Khalas</option><option>Not sure yet</option></select>{errors.variety && <p id="variety-error" className="mt-1 text-sm text-destructive">{errors.variety}</p>}</div>
            <div className="sm:col-span-2"><label htmlFor="buyer-volume" className="text-sm font-semibold">Estimated volume</label><input id="buyer-volume" className={fieldClass} value={values.volume} onChange={e => update('volume', e.target.value)} aria-describedby={errors.volume ? 'volume-help volume-error' : 'volume-help'} aria-invalid={Boolean(errors.volume)} /><p id="volume-help" className="mt-1 text-xs text-muted-foreground">A rough quantity or “To discuss” is fine.</p>{errors.volume && <p id="volume-error" className="mt-1 text-sm text-destructive">{errors.volume}</p>}</div>
          </div>
          <button type="submit" className="mt-6 min-h-12 w-full rounded-md bg-accent px-6 font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5 sm:w-auto">Review inquiry details</button>
        </form>}
      </div>
    </section>
    <section className="bg-secondary py-8"><div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-4 px-gutter"><p className="text-sm text-muted-foreground">Need to check varieties before you write?</p><Link className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4" to="/varieties">Compare the date range</Link></div></section>
  </main>
}
