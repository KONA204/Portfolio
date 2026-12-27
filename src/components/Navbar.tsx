import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { site } from '../data/site'
import { scrollBehavior, useScrolled } from '../hooks/useScroll'
import { useActiveSection } from '../hooks/useActiveSection'
import { ThemeToggle } from './ThemeToggle'
import './Navbar.css'

const links = [
  { label: 'Work', id: 'featured' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
]
const sectionIds = ['home', 'featured', 'projects', 'about', 'skills', 'experience', 'contact']

export function Navbar() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDialogElement>(null)
  const { pathname, hash, key } = useLocation()
  const scrolled = useScrolled(key)
  const section = useActiveSection(sectionIds, key)
  const current = pathname.startsWith('/projects/') || section === 'projects' ? 'featured' : section

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const close = () => menuRef.current?.close()
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  const select = (event: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    menuRef.current?.close()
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

  const items = links.map(({ id, label }) => (
    <Link key={id} to={`/#${id}`} onClick={event => select(event, `/#${id}`)}
      aria-current={id === current ? 'location' : undefined}>
      {label}
    </Link>
  ))

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary" data-scrolled={scrolled}>
        <Link to="/" onClick={event => select(event, '/')} className="site-brand" aria-label={`${site.name} — home`}>
          {site.brand}
        </Link>
        <div className="nav-links">{items}</div>
        <div className="nav-actions">
          <a href={site.resumeUrl} target="_blank" rel="noreferrer" className="nav-resume">
            Résumé <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button type="button" className="menu-toggle" aria-label="Open menu"
            aria-expanded={open} aria-controls="mobile-navigation"
            onClick={() => { menuRef.current?.showModal(); setOpen(true) }}>
            <Menu aria-hidden="true" />
          </button>
          <ThemeToggle />
        </div>
      </nav>
      <dialog ref={menuRef} id="mobile-navigation" aria-label="Menu" onClose={() => setOpen(false)}
        onKeyDown={event => {
          if (event.key !== 'Tab') return
          const first = event.currentTarget.querySelector('button')
          const last = event.currentTarget.querySelector<HTMLAnchorElement>('a:last-child')
          if (event.shiftKey && event.target === first) {
            event.preventDefault()
            last?.focus()
          } else if (!event.shiftKey && event.target === last) {
            event.preventDefault()
            first?.focus()
          }
        }}>
        <button type="button" aria-label="Close menu" onClick={() => menuRef.current?.close()}>
          <X size={30} aria-hidden="true" />
        </button>
        <nav className="nav-links" aria-label="Mobile">{items}</nav>
      </dialog>
    </header>
  )
}
