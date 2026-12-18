import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'
import { scrollBehavior, useScrollDirection } from '../hooks/useScroll'
import { useActiveSection } from '../hooks/useActiveSection'
import { cx } from '../utils/cx'
import { ThemeToggle } from './ThemeToggle'
import './Navbar.css'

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
  const [open, setOpen] = useState(false)
  const [instantMenu, setInstantMenu] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const markerRef = useRef<HTMLSpanElement>(null)
  const { pathname, hash, key } = useLocation()
  const { scrolled, hidden } = useScrollDirection(key)
  const section = useActiveSection(sectionIds, key)
  const current = pathname === '/'
    ? (section === 'featured' ? 'projects' : section || hash.slice(1) || 'home')
    : pathname.startsWith('/projects/') ? 'projects' : ''
  const targetId = hidden ? current : hovered ?? current

  useLayoutEffect(() => {
    const rail = railRef.current
    const marker = markerRef.current
    if (!rail || !marker) return

    const placeMarker = () => {
      const item = rail.querySelector<HTMLElement>(`[data-nav-id="${targetId}"]`)
      marker.dataset.visible = String(Boolean(item?.offsetWidth))
      if (!item?.offsetWidth) return
      marker.style.setProperty('--marker-x', `${item.offsetLeft}px`)
      marker.style.setProperty('--marker-scale', String(item.offsetWidth / 100))
    }

    placeMarker()
    const observer = new ResizeObserver(placeMarker)
    observer.observe(rail)
    return () => observer.disconnect()
  }, [targetId])

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setInstantMenu(true)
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
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    desktop.addEventListener('change', onBreakpoint)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [open])

  const select = (event: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    setHovered(null)
    setInstantMenu(event.detail === 0)
    setOpen(false)
    if (pathname + hash !== to) return
    event.preventDefault()
    const target = document.getElementById(hash.slice(1) || 'home')
    if (event.detail === 0 && target) {
      target.tabIndex = -1
      target.focus({ preventScroll: true })
    }
    if (hash) target?.scrollIntoView({ behavior: scrollBehavior() })
    else window.scrollTo({ top: 0, behavior: scrollBehavior() })
  }

  return (
    <header
      className="site-header fixed inset-x-0 top-0 z-40"
      data-scrolled={scrolled}
      data-hidden={hidden && !open}
    >
      <div className="container-x">
        <nav className="nav-shell" aria-label="Primary">
          <Link to="/" onClick={(event) => select(event, '/')} className="site-brand" aria-label={`${site.name} — home`}>
            <span className="nav-monogram" aria-hidden="true">{site.initials}</span>
            <span>{site.name}</span>
          </Link>

          <div ref={railRef} className="desktop-navigation hidden lg:flex" onPointerLeave={() => setHovered(null)}>
            <span ref={markerRef} className="nav-marker" aria-hidden="true" />
            {links.map(({ id, label, to }) => (
              <Link
                key={id}
                to={to}
                data-nav-id={id}
                onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(id) }}
                onClick={(event) => select(event, to)}
                aria-current={id === current ? 'location' : undefined}
                className={cx('nav-link', id === current && 'nav-link-active')}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="nav-actions">
            <ThemeToggle />
            <a href={site.resumeUrl} target="_blank" rel="noreferrer" className="nav-resume hidden lg:inline-flex">
              Résumé <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={(event) => {
                setInstantMenu(event.detail === 0)
                setOpen((value) => !value)
              }}
              className="menu-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              <span className="menu-label">{open ? 'Close' : 'Menu'}</span>
              <span className="menu-icon" aria-hidden="true"><span /><span /></span>
            </button>

            <div
              ref={menuRef}
              id="mobile-navigation"
              inert={!open}
              data-open={open}
              data-instant={instantMenu}
              className="mobile-navigation"
            >
              <div className="flex flex-col">
                {links.map(({ id, label, to }) => (
                  <Link
                    key={id}
                    to={to}
                    onClick={(event) => select(event, to)}
                    aria-current={id === current ? 'location' : undefined}
                    className={cx('nav-link', id === current && 'nav-link-active')}
                  >
                    {label}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                ))}
                <a href={site.resumeUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="nav-mobile-resume">
                  Download Résumé <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
