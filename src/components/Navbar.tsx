import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { site } from '../data/site'
import { useScrolled } from '../hooks/useScroll'
import { useActiveSection } from '../hooks/useActiveSection'
import { cx } from '../utils/cx'

const links = [
  { label: 'Home', to: '/', id: 'home' },
  { label: 'Projects', to: '/#projects', id: 'projects' },
  { label: 'About', to: '/#about', id: 'about' },
  { label: 'Skills', to: '/#skills', id: 'skills' },
  { label: 'Experience', to: '/#experience', id: 'experience' },
  { label: 'Contact', to: '/#contact', id: 'contact' },
]

const sectionIds = ['home', 'featured', 'projects', 'about', 'skills', 'experience', 'contact']

export function Navbar() {
  const scrolled = useScrolled(16)
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const { pathname, hash } = useLocation()
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target) &&
        !toggleRef.current?.contains(event.target)
      ) {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const select = (to: string) => {
    setOpen(false)
    if (pathname + hash !== to) return
    const id = hash.slice(1) || 'home'
    document.getElementById(id)?.scrollIntoView()
  }

  const isActive = (id: string) => pathname === '/' && (
    id === active || (id === 'projects' && active === 'featured')
  )

  return (
    <header className={cx(
      'site-header fixed inset-x-0 top-0 z-40 border-b bg-ink',
      scrolled || open ? 'border-line' : 'border-transparent',
    )}>
      <nav className="container-x flex h-[4.5rem] items-center justify-between" aria-label="Primary">
        <Link to="/" onClick={() => select('/')} className="inline-flex min-h-11 items-center font-display text-[1.7rem] leading-none text-bone" aria-label="Emmanuel Idowu — home">
          {site.brand}
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map(({ id, label, to }) => (
            <Link
              key={id}
              to={to}
              onClick={() => select(to)}
              aria-current={isActive(id) ? 'location' : undefined}
              className={cx('nav-link', isActive(id) && 'nav-link-active')}
            >
              {label}
            </Link>
          ))}
          <a href={site.resumeUrl} target="_blank" rel="noreferrer" className="text-action ml-4">
            Résumé <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="relative lg:hidden">
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-bone"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>

          <div
            ref={menuRef}
            id="mobile-navigation"
            hidden={!open}
            className="mobile-navigation absolute top-full right-0 mt-3 rounded-2xl border border-line bg-surface p-3 shadow-lg"
          >
            <div className="flex flex-col">
              {links.map(({ id, label, to }) => (
                <Link
                  key={id}
                  to={to}
                  onClick={() => select(to)}
                  aria-current={isActive(id) ? 'location' : undefined}
                  className={cx('nav-link', isActive(id) && 'nav-link-active')}
                >
                  {label}
                </Link>
              ))}
              <a href={site.resumeUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="text-action mt-1 border-t border-line px-3">
                Download Résumé <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
