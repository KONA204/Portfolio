import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Command, CornerDownLeft, Search } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { site } from '../data/site'
import { usePrefersReducedMotion } from '../hooks/useScroll'
import { cx } from '../utils/cx'

type Command = {
  label: string
  hint?: string
  action: () => void
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const reduced = usePrefersReducedMotion()
  const navigate = useNavigate()

  const commands = useMemo<Command[]>(() => {
    const go = (to: string) => navigate(to)
    const scrollTo = (id: string) =>
      document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
    const actions: Command[] = [
      { label: 'Home', hint: '⌘', action: () => { setOpen(false); go('/') } },
      { label: 'About', hint: '→', action: () => { setOpen(false); go('/#about'); scrollTo('about') } },
      { label: 'Skills', hint: '→', action: () => { setOpen(false); go('/#skills'); scrollTo('skills') } },
      { label: 'Projects', hint: '→', action: () => { setOpen(false); go('/#projects'); scrollTo('projects') } },
      { label: 'Experience', hint: '→', action: () => { setOpen(false); go('/#experience'); scrollTo('experience') } },
      { label: 'Resume', hint: '↗', action: () => { setOpen(false); window.open(site.resumeUrl, '_blank') } },
      { label: 'Contact', hint: '→', action: () => { setOpen(false); go('/#contact'); scrollTo('contact') } },
    ]
    if (site.socials.github.url) actions.push({ label: 'GitHub', hint: '↗', action: () => { setOpen(false); window.open(site.socials.github.url, '_blank') } })
    if (site.socials.linkedin.url) actions.push({ label: 'LinkedIn', hint: '↗', action: () => { setOpen(false); window.open(site.socials.linkedin.url, '_blank') } })
    return actions
  }, [navigate, reduced])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((c) => c.label.toLowerCase().includes(q))
  }, [commands, query])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (open) {
      setQuery('')
      setIndex(0)
      setTimeout(() => inputRef.current?.focus(), 30)
    }
  }, [open])

  useEffect(() => setIndex(0), [query])

  const run = (cmd: Command) => cmd.action()

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => (i + 1) % Math.max(filtered.length, 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => (i - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1))
    } else if (e.key === 'Enter' && filtered[index]) {
      e.preventDefault()
      run(filtered[index])
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface/60 px-3 py-1.5 font-mono text-xs text-mist transition-colors hover:border-accent/50 hover:text-fog"
        aria-label="Open command palette"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Search…</span>
        <kbd className="hidden items-center gap-1 rounded border border-line bg-ink px-1.5 py-0.5 text-[10px] text-mist sm:inline-flex">
          <Command className="h-2.5 w-2.5" />K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/70 p-4 pt-[14vh] backdrop-blur-sm"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl shadow-black/50"
              initial={reduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <Search className="h-4 w-4 shrink-0 text-mist" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Search the portfolio…"
                  className="h-14 w-full bg-transparent text-base text-bone outline-none placeholder:text-mist/70"
                  aria-label="Search commands"
                />
                <kbd className="rounded border border-line bg-ink px-1.5 py-0.5 font-mono text-[10px] text-mist">
                  ESC
                </kbd>
              </div>
              <ul className="max-h-72 overflow-y-auto p-2" role="listbox">
                {filtered.length === 0 && (
                  <li className="px-3 py-8 text-center text-sm text-mist">No matches found.</li>
                )}
                {filtered.map((c, i) => (
                  <li key={c.label} role="option" aria-selected={i === index}>
                    <button
                      type="button"
                      onMouseEnter={() => setIndex(i)}
                      onClick={() => run(c)}
                      className={cx(
                        'flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors',
                        i === index ? 'bg-accent-soft text-accent' : 'text-fog hover:bg-card',
                      )}
                    >
                      <span className="font-medium">{c.label}</span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-mist">
                        {c.hint === '↗' ? <ArrowUpRight className="h-3.5 w-3.5" /> : c.hint}
                        {i === index && <CornerDownLeft className="h-3.5 w-3.5 text-accent" />}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[11px] text-mist">
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="rounded border border-line bg-ink px-1">↑</kbd>
                  <kbd className="rounded border border-line bg-ink px-1">↓</kbd>
                  to navigate
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="rounded border border-line bg-ink px-1">↵</kbd>
                  to select
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
