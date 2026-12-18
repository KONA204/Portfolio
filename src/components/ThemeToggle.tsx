import { useRef, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { Moon, Sun } from 'lucide-react'

const themeKey = 'portfolio-theme'

const wipeFrames = [
  { offset: 0, spread: 0, dropDistance: 0, dropSize: 0 },
  { offset: 0.14, spread: 0.08, dropDistance: 0.12, dropSize: 0 },
  { offset: 0.3, spread: 0.21, dropDistance: 0.34, dropSize: 0.012 },
  { offset: 0.47, spread: 0.38, dropDistance: 0.57, dropSize: 0.022 },
  { offset: 0.64, spread: 0.58, dropDistance: 0.72, dropSize: 0.018 },
  { offset: 0.82, spread: 0.83, dropDistance: 0.84, dropSize: 0 },
  { offset: 1, spread: 1, dropDistance: 1, dropSize: 0 },
]

function smoothOutline(points: number[][]) {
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
  return `M ${pair(points[0])} ${curves.join(' ')} Z`
}

function oilWipeFrames(x: number, y: number) {
  const dx = x > innerWidth / 2 ? -x : innerWidth - x
  const dy = y > innerHeight / 2 ? -y : innerHeight - y
  const direction = Math.atan2(dy, dx)
  const radius = Math.hypot(dx, dy) * 1.14
  const dropAngle = direction + 0.17

  return wipeFrames.map(({ offset, spread, dropDistance, dropSize }) => {
    const liquid = Math.sin(Math.PI * spread ** 0.65)
    const edge = smoothOutline(Array.from({ length: 32 }, (_, index) => {
      const angle = index / 32 * Math.PI * 2
      const relative = angle - direction
      const thickness = 1 + liquid * (
        0.23 * Math.cos(relative) +
        0.16 * Math.cos(3 * relative + spread * 4) +
        0.11 * Math.sin(5 * relative - spread * 7) +
        0.065 * Math.cos(8 * relative + spread * 9)
      )
      const reach = radius * spread * thickness
      return [x + Math.cos(angle) * reach, y + Math.sin(angle) * reach]
    }))

    // Keep the droplet's path commands in every frame so the paths can interpolate.
    const dropX = x + Math.cos(dropAngle) * radius * dropDistance
    const dropY = y + Math.sin(dropAngle) * radius * dropDistance
    const drop = smoothOutline(Array.from({ length: 8 }, (_, index) => {
      const angle = index / 8 * Math.PI * 2
      const length = Math.cos(angle) * radius * dropSize
      const width = Math.sin(angle) * radius * dropSize * 0.52
      return [
        dropX + Math.cos(dropAngle) * length - Math.sin(dropAngle) * width,
        dropY + Math.sin(dropAngle) * length + Math.cos(dropAngle) * width,
      ]
    }))

    return { offset, clipPath: `path("${edge} ${drop}")` }
  })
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
    window.dispatchEvent(new Event('portfolio:theme-wipe'))
    root.dataset.themeWipe = ''
    const transition = document.startViewTransition(() => {
      if (preference.current === next) flushSync(apply)
    })
    wipe.current = transition

    void transition.ready.then(() => {
      if (wipe.current !== transition) return
      root.animate(
        oilWipeFrames(x, y),
        { duration: 660, easing: 'cubic-bezier(0.36, 0.22, 0.28, 1)', pseudoElement: '::view-transition-new(root)' },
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
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      data-dark={dark}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className="theme-toggle"
    >
      <span className="theme-icons" aria-hidden="true">
        <Moon className="theme-moon size-[18px]" />
        <Sun className="theme-sun size-[18px]" />
      </span>
      <span className="theme-label" aria-hidden="true">{dark ? 'Light' : 'Dark'}</span>
    </button>
  )
}
