import { site } from '../data/site'

export function StatusBadge() {
  return (
    <span className="status-badge inline-flex items-center gap-2 text-mist">
      <span className="status-dot size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
      {site.statusLabel}
    </span>
  )
}
