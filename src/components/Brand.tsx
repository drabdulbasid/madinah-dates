import { TreePalm } from 'lucide-react'

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 ${light ? 'text-[var(--brown-band-ink)]' : 'text-foreground'}`}>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground" aria-hidden="true">
        <TreePalm size={22} strokeWidth={2} />
      </span>
      <span className="font-display text-lg font-semibold leading-tight">Madinah Dates</span>
    </span>
  )
}
