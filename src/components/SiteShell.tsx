import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, X } from 'lucide-react'
import { Brand } from '@/components/Brand'
import { PhotoCredits } from '@/components/PhotoCredits'

const links = [
  { to: '/', label: 'Home' },
  { to: '/varieties', label: 'Varieties' },
  { to: '/company', label: 'Company' },
  { to: '/export', label: 'Export' },
  { to: '/contact', label: 'Contact' },
  { to: '/order', label: 'Online order' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="relative z-20 border-b border-border bg-background/95">
      <div className="mx-auto flex min-h-20 max-w-content items-center justify-between gap-4 px-gutter">
        <Link to="/" aria-label="Madinah Dates home" onClick={() => setOpen(false)}><Brand /></Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {links.map(link => <NavLink key={link.to} to={link.to} className={({ isActive }) => `flex min-h-11 items-center text-[15px] font-medium transition-colors hover:text-primary ${isActive ? 'font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4' : 'text-foreground'}`}>{link.label}</NavLink>)}
        </nav>
        <Link className="hidden min-h-11 items-center rounded-md bg-accent px-5 font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-offset-4 md:inline-flex" to="/order">Online order</Link>
        <button type="button" className="grid size-11 place-items-center rounded-md border border-border md:hidden" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(v => !v)}>{open ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}</button>
      </div>
      {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute inset-x-0 top-full border-b border-border bg-background px-gutter pb-5 shadow-raised md:hidden">
        <div className="mx-auto grid max-w-content gap-1">
          <button type="button" className="mb-1 flex min-h-11 items-center justify-end gap-2 text-sm font-semibold" onClick={() => setOpen(false)}>Close menu <X size={18} strokeWidth={2} /></button>
          {links.map(link => <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className={({ isActive }) => `flex min-h-11 items-center border-t border-border ${isActive ? 'font-semibold text-primary' : 'text-foreground'}`}>{link.label}</NavLink>)}
          <Link to="/order" onClick={() => setOpen(false)} className="mt-2 flex min-h-12 items-center justify-center rounded-md bg-accent font-semibold text-accent-foreground">Online order</Link>
        </div>
      </nav>}
    </header>
  )
}

export function SiteFooter() {
  return <footer className="bg-[var(--brown-band)] text-[var(--brown-band-ink)]">
    <div className="mx-auto grid max-w-content gap-6 px-gutter py-10 md:grid-cols-[1fr_auto] md:items-end">
      <div><Brand light /><p className="mt-3 max-w-md text-sm opacity-85">Saudi dates, carefully selected and prepared for wholesale and export buyers.</p></div>
      <div className="flex flex-col items-start gap-3 md:items-end"><Link to="/contact" className="inline-flex min-h-11 items-center rounded-md bg-accent px-5 font-semibold text-accent-foreground">Discuss a date order</Link><p className="text-xs opacity-80">© {new Date().getFullYear()} Madinah Dates</p></div>
      <div className="md:col-span-2 md:justify-self-end"><PhotoCredits className="max-w-sm text-xs opacity-65" /></div>
    </div>
  </footer>
}
