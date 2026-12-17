import { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation, useNavigationType } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { BackToTop } from './components/BackToTop'
import { DevMode } from './components/DevMode'
import { ThemeToggle } from './components/ThemeToggle'
import { PullToRefresh } from './components/PullToRefresh'
import { arriveAtProjectCover } from './components/projectCoverTransition'

function FocusDestination() {
  const { pathname, hash, key, state } = useLocation()
  const navigationType = useNavigationType()
  const openedCard = useRef<{ slug: string; originKey: string } | null>(null)

  useEffect(() => {
    if (state?.originKey && pathname.startsWith('/projects/')) {
      openedCard.current = { slug: pathname.split('/').at(-1) ?? '', originKey: state.originKey }
    }

    if (navigationType === 'POP' && pathname === '/') {
      if (openedCard.current?.originKey === key) {
        document.querySelector<HTMLElement>(`[data-project-origin="${CSS.escape(openedCard.current.slug)}"]`)
          ?.focus({ preventScroll: true })
      }
      return
    }

    if (key === 'default') return

    const target = hash ? document.getElementById(hash.slice(1)) : (
      state?.fromGallery || state?.focusPage ? document.querySelector<HTMLElement>('main h1') : null
    )
    if (target) {
      target.tabIndex = -1
      target.focus({ preventScroll: true })
    }
  }, [pathname, hash, key, state, navigationType])

  return null
}

export default function App() {
  const { key } = useLocation()
  useLayoutEffect(() => { arriveAtProjectCover(key) }, [key])
  return (
    <div className="relative min-h-dvh bg-ink text-fog">
      <ScrollRestoration getKey={(location) => location.key === 'default' ? location.pathname + location.search + location.hash : location.key} />
      <FocusDestination />
      <Navbar />
      <PullToRefresh>
        <Outlet />
        <Footer />
      </PullToRefresh>
      <BackToTop />
      <ThemeToggle />
      <DevMode />
    </div>
  )
}
