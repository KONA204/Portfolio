import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import type { createBrowserRouter } from 'react-router-dom'
import { getProject } from '../data/projects'
import { decodeProjectCover, projectCover } from './projectCoverSources'

gsap.registerPlugin(Flip)

type Router = ReturnType<typeof createBrowserRouter>
type CoverRole = 'card' | 'expanded'
type Flight = {
  key: string
  slug: string
  role: CoverRole
  layer: HTMLDivElement
  frame: HTMLSpanElement
  target?: HTMLElement
  animation?: gsap.core.Timeline
  scheduled?: number
  decoded?: boolean
}

let flight: Flight | undefined

function findCover(slug: string, role: CoverRole) {
  return document.querySelector<HTMLElement>(`[data-project-cover="${CSS.escape(slug)}"][data-cover-role="${role}"]`)
}

function projectSlug(pathname: string) {
  const slug = /^\/projects\/([^/]+)\/?$/.exec(pathname)?.[1]
  return slug && getProject(slug) ? slug : undefined
}

function setBounds(layer: HTMLElement, bounds: DOMRect, radius: string) {
  gsap.set(layer, { x: 0, y: 0, left: bounds.left, top: bounds.top, width: bounds.width, height: bounds.height, borderRadius: radius })
}

function removeFlight() {
  if (!flight) return
  if (flight.scheduled) cancelAnimationFrame(flight.scheduled)
  flight.animation?.kill()
  flight.target?.removeAttribute('data-cover-flight-target')
  flight.layer.remove()
  flight = undefined
}

function visible(box: DOMRect) {
  return box.width > 0 && box.height > 0 && box.bottom > 0 && box.top < window.innerHeight
}

function moveFlight(current: Flight) {
  const { layer, target } = current
  if (flight !== current || !target?.isConnected) return
  const bounds = target.getBoundingClientRect()
  const radius = getComputedStyle(target).borderRadius
  const previousBounds = layer.getBoundingClientRect()
  const previousRadius = getComputedStyle(layer).borderRadius
  current.animation?.kill()
  setBounds(layer, previousBounds, previousRadius)
  const first = Flip.getState(layer, { props: 'borderRadius' })
  setBounds(layer, bounds, radius)
  layer.style.willChange = 'transform'

  current.animation = Flip.from(first, {
    scale: false,
    duration: 0.7,
    ease: 'power3.inOut',
    onComplete: () => {
      if (flight !== current) return
      layer.style.removeProperty('will-change')
      const image = target.querySelector('img')
      // The live destination may pick a different srcset candidate. Keep the
      // decoded flight in place until that candidate is also ready to paint.
      void (image?.decode().catch(() => {}) ?? Promise.resolve()).then(() => {
        if (flight === current && !current.animation?.isActive()) removeFlight()
      })
    },
  })
}

export function arriveAtProjectCover(key: string) {
  const current = flight
  if (!current || current.key !== key) return
  const target = findCover(current.slug, current.role)
  if (!target) {
    removeFlight()
    return
  }
  current.target = target
  target.dataset.coverFlightTarget = ''

  // ScrollRestoration runs in the same React commit. Measure the destination
  // on the next frame, after it has put the gallery back at its previous offset.
  current.scheduled = requestAnimationFrame(() => {
    if (flight !== current) return
    const targetBounds = target.getBoundingClientRect()
    if (!visible(targetBounds)) {
      removeFlight()
      return
    }
    const startWidth = current.frame.clientWidth
    const endWidth = target.querySelector<HTMLElement>('.project-image-frame')?.clientWidth ?? targetBounds.width
    void decodeProjectCover(current.slug, Math.max(startWidth, endWidth)).then((image) => {
      if (flight !== current) return
      if (!image || !target.isConnected) {
        removeFlight()
        return
      }
      current.layer.style.setProperty('--cover-max', `${image.naturalWidth}px`)
      current.frame.replaceChildren(image)
      current.decoded = true
      moveFlight(current)
    })
  })
}

export function watchProjectCovers(router: Router) {
  let location = router.state.location
  const motion = matchMedia('(prefers-reduced-motion: reduce)')

  const onResize = () => {
    const ratio = String(window.devicePixelRatio)
    if (document.documentElement.style.getPropertyValue('--cover-dpr') !== ratio) {
      document.documentElement.style.setProperty('--cover-dpr', ratio)
    }
    if (flight?.decoded) moveFlight(flight)
  }
  const reduce = () => { if (motion.matches) removeFlight() }
  onResize()
  window.addEventListener('resize', onResize)
  motion.addEventListener('change', reduce)

  const unsubscribe = router.subscribe(({ historyAction, location: next }) => {
    if (next.key === location.key) return
    const previous = location
    location = next

    const leaving = projectSlug(previous.pathname)
    const arriving = projectSlug(next.pathname)
    const returningToCard = Boolean(leaving && (
      next.pathname === '/' || (historyAction === 'POP' && arriving && previous.state?.projectFrom === arriving)
    ))
    const slug = returningToCard ? leaving : arriving
    if (!slug || leaving === arriving || motion.matches) {
      removeFlight()
      return
    }

    const source = findCover(slug, returningToCard ? 'expanded' : 'card')
    const interrupted = flight?.slug === slug ? flight.layer : undefined
    const origin = interrupted ?? source
    const bounds = origin?.getBoundingClientRect()
    if (!origin || !bounds || !visible(bounds)) {
      removeFlight()
      return
    }

    const originStyle = getComputedStyle(origin)
    const radius = originStyle.borderRadius
    const pixelCap = originStyle.getPropertyValue('--cover-max')
    const still = origin.querySelector('img')
    const placeholder = still?.cloneNode() as HTMLImageElement | undefined
    if (placeholder && still?.currentSrc) {
      placeholder.removeAttribute('sizes')
      placeholder.removeAttribute('srcset')
      placeholder.loading = 'eager'
      placeholder.src = still.currentSrc
    }

    removeFlight()
    const cover = projectCover(slug)
    const layer = document.createElement('div')
    layer.className = 'project-visual project-cover-flight'
    layer.setAttribute('aria-hidden', 'true')
    layer.style.setProperty('--cover-ratio', String(cover.ratio))
    layer.style.setProperty('--cover-max', pixelCap || `${cover.largest.width}px`)
    const frame = document.createElement('span')
    frame.className = 'project-image-frame'
    if (placeholder && still?.complete && still.naturalWidth) frame.append(placeholder)
    layer.append(frame)
    setBounds(layer, bounds, radius)
    document.body.append(layer)

    flight = {
      key: next.key,
      slug,
      role: returningToCard ? 'card' : 'expanded',
      layer,
      frame,
    }
  })

  return () => {
    unsubscribe()
    removeFlight()
    window.removeEventListener('resize', onResize)
    motion.removeEventListener('change', reduce)
  }
}
