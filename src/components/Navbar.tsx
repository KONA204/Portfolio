import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { site } from '../data/site'
import { usePrefersReducedMotion, useScrolled } from '../hooks/useScroll'
import { useActiveSection } from '../hooks/useActiveSection'
import { cx } from '../utils/cx'

const links = [
  { label: 'Home', to: '/', id: 'home' },
  { label: 'About', to: '/#about', id: 'about' },
  { label: 'Skills', to: '/#skills', id: 'skills' },
  { label: 'Experience', to: '/#experience', id: 'experience' },
  { label: 'Projects', to: '/#projects', id: 'projects' },
  { label: 'Contact', to: '/#contact', id: 'contact' },
]

export function Navbar() {
  const scrolled = useScrolled(16)
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const reduced = usePrefersReducedMotion()
  const { pathname } = useLocation()
  const active = useActiveSection(links.map((l) => l.id))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!open) return

    const onPointerDown = (e: PointerEvent) => {
      if (
        e.target instanceof Node &&
        !menuRef.current?.contains(e.target) &&
        !toggleRef.current?.contains(e.target)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const go = (to: string) => {
    setOpen(false)
    if (to.includes('#') && to.startsWith('/')) {
      const [path, hash] = to.split('#')
      if (window.location.pathname !== path) {
        window.location.href = to
        return
      }
      document.getElementById(hash)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
      return
    }
    window.location.href = to
  }

  return (
    <>
      <header
        className={cx(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          scrolled
            ? 'border-b border-line bg-ink/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav className="container-x flex h-16 items-center justify-between" aria-label="Primary">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="font-mono text-sm font-semibold tracking-[0.28em] text-bone transition-colors hover:text-accent"
            aria-label="Emmanuel Idowu — home"
          >
            {site.brand.toUpperCase()}
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((l) => {
              const isActive = pathname === '/' && active === l.id
              return (
                <NavLink
                  key={l.id}
                  to={l.to}
                  onClick={() => {
                    if (l.to.includes('#')) {
                      const [, hash] = l.to.split('#')
                      document.getElementById(hash)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
                    }
                  }}
                  className={cx(
                    'rounded-full px-3.5 py-1.5 text-sm transition-colors',
                    isActive ? 'bg-surface text-bone' : 'text-mist hover:text-bone',
                  )}
                >
                  {l.label}
                </NavLink>
              )
            })}
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-sm text-bone transition-colors hover:border-accent/60 hover:text-accent"
            >
              Résumé
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="relative lg:hidden">
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-bone transition-colors hover:border-accent/50"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <AnimatePresence>
              {open && (
                <motion.div
                  ref={menuRef}
                  id="mobile-navigation"
                  className="absolute top-full right-0 z-50 mt-2 w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-line-strong bg-ink/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl"
                  initial={reduced ? false : { opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="mb-2 border-b border-line px-2 pb-3 font-mono text-xs tracking-widest text-mist uppercase">
                    Navigation
                  </div>
                  <nav className="flex flex-col gap-1" aria-label="Mobile">
                    {links.map((l, i) => (
                      <motion.button
                        key={l.id}
                        type="button"
                        onClick={() => go(l.to)}
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-base font-medium text-fog transition-colors hover:bg-surface hover:text-accent"
                        initial={reduced ? false : { opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.03 * i, duration: 0.2 }}
                      >
                        {l.label}
                        <span className="font-mono text-[10px] text-mist">0{i + 1}</span>
                      </motion.button>
                    ))}
                    <a
                      href={site.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setOpen(false)}
                      className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-accent/40 bg-accent-soft px-4 py-3 text-sm font-medium text-accent"
                    >
                      Download Résumé
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </header>
    </>
  )
}
