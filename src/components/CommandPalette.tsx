import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Command, CornerDownLeft, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { site } from '../data/site'
import { cx } from '../utils/cx'

type CommandItem = {
  label: string
  hint?: string
  to?: string
  url?: string
}

const destinations: CommandItem[] = [
  { label: 'Home', hint: '⌘', to: '/' },
  { label: 'About', hint: '→', to: '/#about' },
  { label: 'Skills', hint: '→', to: '/#skills' },
  { label: 'Projects', hint: '→', to: '/#projects' },
  { label: 'Experience', hint: '→', to: '/#experience' },
  { label: 'Resume', hint: '↗', url: site.resumeUrl },
  { label: 'Contact', hint: '→', to: '/#contact' },
  { label: 'GitHub', hint: '↗', url: site.socials.github.url },
  { label: 'LinkedIn', hint: '↗', url: site.socials.linkedin.url },
].filter((command) => command.to || command.url)

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const trigger = useRef<HTMLButtonElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()
    return search ? destinations.filter((command) => command.label.toLowerCase().includes(search)) : destinations
  }, [query])

  const close = (restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) returnFocus.current?.focus({ preventScroll: true })
  }

  const setOrigin = (fromButton: boolean) => {
    const wrapper = frame.current
    if (!wrapper) return
    const button = fromButton ? trigger.current?.getBoundingClientRect() : null
    const bounds = wrapper.getBoundingClientRect()
    wrapper.style.setProperty('--palette-x', button ? `${button.left + button.width / 2 - bounds.left - bounds.width / 2}px` : '0px')
    wrapper.style.setProperty('--palette-y', button ? `${button.top + button.height / 2 - bounds.top - 30}px` : '10px')
    // Resolve the closed transform before the open state reverses it.
    panel.current?.getBoundingClientRect()
  }

  useEffect(() => {
    const onShortcut = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        event.preventDefault()
        setOpen(false)
        returnFocus.current?.focus({ preventScroll: true })
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !event.repeat) {
        event.preventDefault()
        if (open) {
          setOpen(false)
          returnFocus.current?.focus({ preventScroll: true })
        } else {
          returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
          setOrigin(false)
          setQuery('')
          setIndex(0)
          setOpen(true)
        }
      }
    }

    window.addEventListener('keydown', onShortcut)
    return () => window.removeEventListener('keydown', onShortcut)
  }, [open])

  useLayoutEffect(() => {
    if (open) input.current?.focus({ preventScroll: true })
  }, [open])

  const run = (command: CommandItem) => {
    close(!command.to)
    if (command.to) void navigate(command.to, { state: { focusPage: true } })
    if (command.url) window.open(command.url, '_blank', 'noopener,noreferrer')
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Tab') {
      const controls = frame.current?.querySelectorAll<HTMLElement>('input, button')
      if (!controls?.length) return
      const first = controls[0]
      const last = controls[controls.length - 1]
      const boundary = event.shiftKey ? first : last
      if (document.activeElement === boundary) {
        event.preventDefault()
        const next = event.shiftKey ? last : first
        next.focus()
      }
    }

    if (event.target !== input.current || !filtered.length) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const delta = event.key === 'ArrowDown' ? 1 : -1
      setIndex((index) => (index + delta + filtered.length) % filtered.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      run(filtered[index])
    }
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={(event) => {
          setOrigin(event.detail > 0)
          returnFocus.current = trigger.current
          setQuery('')
          setIndex(0)
          setOpen(true)
        }}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface/60 px-3 py-1.5 meta-text text-mist hover:border-accent/50 hover:text-fog"
        aria-label="Open command palette"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="command-palette"
      >
        <Search className="size-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Search…</span>
        <kbd className="hidden items-center gap-1 rounded border border-line bg-ink px-1.5 py-0.5 meta-text text-mist sm:inline-flex">
          <Command className="size-2.5" aria-hidden="true" />K
        </kbd>
      </button>

      {createPortal(
        <div
          className="command-overlay fixed inset-0 z-[60] flex items-start justify-center p-4 pt-[14dvh]"
          data-open={open}
          inert={!open}
          onClick={(event) => { if (event.currentTarget === event.target) close() }}
        >
          <div ref={frame} className="command-frame relative w-full max-w-lg">
            <div
              ref={panel}
              id="command-palette"
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              onKeyDown={onKeyDown}
              className="command-panel overflow-hidden rounded-2xl border border-line-strong bg-surface text-bone shadow-2xl shadow-black/30"
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <Search className="size-4 shrink-0 text-mist" aria-hidden="true" />
                <input
                  ref={input}
                  value={query}
                  onChange={(event) => { setQuery(event.target.value); setIndex(0) }}
                  placeholder="Search the portfolio…"
                  className="h-14 w-full bg-transparent text-base placeholder:text-mist"
                  aria-label="Search commands"
                />
                <kbd className="rounded border border-line bg-ink px-1.5 py-0.5 meta-text text-mist">ESC</kbd>
              </div>

              <ul className="command-results overflow-y-auto p-2">
                {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-mist">No matches found.</li>}
                {filtered.map((command, itemIndex) => (
                  <li key={command.label}>
                    <button
                      type="button"
                      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setIndex(itemIndex) }}
                      onClick={() => run(command)}
                      className={cx(
                        'flex min-h-11 w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm',
                        itemIndex === index ? 'bg-accent-soft text-accent' : 'text-fog hover:bg-card',
                      )}
                    >
                      <span className="font-medium">{command.label}</span>
                      <span className="inline-flex items-center gap-1 meta-text text-mist" aria-hidden="true">
                        {command.hint === '↗' ? <ArrowUpRight className="size-3.5" /> : command.hint}
                        {itemIndex === index && <CornerDownLeft className="size-3.5 text-accent" />}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
