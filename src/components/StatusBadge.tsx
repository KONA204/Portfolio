import { site } from '../data/site'

export function StatusBadge() {
  return (
    <span className="inline-flex items-center gap-2.5 text-sm text-mist">
      <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
      {site.statusLabel}
    </span>
  )
}
