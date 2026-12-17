import { useRef, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { Moon, Sun } from 'lucide-react'

const themeKey = 'portfolio-theme'

function inkShape(x: number, y: number, radius: number, spread: number) {
  const points = Array.from({ length: 24 }, (_, index) => {
    const angle = index / 24 * Math.PI * 2
    const edge = 1 + 0.09 * Math.sin(6 * angle + spread * 5) + 0.05 * Math.cos(9 * angle - spread * 3)
    return [x + Math.cos(angle) * radius * spread * edge, y + Math.sin(angle) * radius * spread * edge]
  })
  const at = (index: number) => points[(index + points.length) % points.length]
  const pair = (point: number[]) => point.map((value) => value.toFixed(2)).join(' ')
  const curves = points.map((current, index) => {
    const before = at(index - 1)
    const next = at(index + 1)
    const after = at(index + 2)
    const first = current.map((value, axis) => value + (next[axis] - before[axis]) / 6)
    const second = next.map((value, axis) => value - (after[axis] - current[axis]) / 6)
    return `C ${pair(first)} ${pair(second)} ${pair(next)}`
  })
  return `path("M ${pair(points[0])} ${curves.join(' ')} Z")`
}

export function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const preference = useRef(dark)
  const wipe = useRef<ViewTransition | null>(null)

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement
    const next = !preference.current
    preference.current = next

    const apply = () => {
      root.dataset.theme = next ? 'dark' : 'light'
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#181715' : '#f7f5ef')
      try {
        localStorage.setItem(themeKey, root.dataset.theme)
      } catch {
        // The current theme remains usable when storage is unavailable.
      }
      setDark(next)
    }

    wipe.current?.skipTransition()
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply()
      return
    }

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = event.detail > 0 ? event.clientX : bounds.left + bounds.width / 2
    const y = event.detail > 0 ? event.clientY : bounds.top + bounds.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 1.26
    window.dispatchEvent(new Event('portfolio:theme-wipe'))
    root.dataset.themeWipe = ''
    const transition = document.startViewTransition(() => {
      if (preference.current === next) flushSync(apply)
    })
    wipe.current = transition

    void transition.ready.then(() => {
      if (wipe.current !== transition) return
      root.animate(
        [
          { clipPath: inkShape(x, y, radius, 0), offset: 0 },
          { clipPath: inkShape(x, y, radius, 0.38), offset: 0.33 },
          { clipPath: inkShape(x, y, radius, 0.73), offset: 0.65 },
          { clipPath: inkShape(x, y, radius, 1), offset: 1 },
        ],
        { duration: 500, easing: 'cubic-bezier(0.32, 0.72, 0, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    }).catch(() => {
      // A newer view transition can supersede this one.
    })

    void transition.finished.finally(() => {
      if (wipe.current !== transition) return
      wipe.current = null
      delete root.dataset.themeWipe
    }).catch(() => {})
  }

  return (
    <button
      type="button"
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className="theme-toggle fixed z-30 inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-surface text-bone hover:border-accent/60 hover:text-accent"
    >
      <Moon className="theme-moon size-[18px]" aria-hidden="true" />
      <Sun className="theme-sun size-[18px]" aria-hidden="true" />
    </button>
  )
}
