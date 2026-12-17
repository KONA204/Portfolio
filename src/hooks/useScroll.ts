import { useEffect, useState } from 'react'

export function scrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
}

export function useScrollDirection(locationKey: string) {
  const [state, setState] = useState({ scrolled: false, hidden: false })

  useEffect(() => {
    let frame = 0
    let turningPoint = Math.max(0, window.scrollY)
    let hidden = false
    let previous: { scrolled: boolean; hidden: boolean } | undefined

    const update = () => {
      frame = 0
      const y = Math.max(0, window.scrollY)
      if (y < 120) {
        hidden = false
        turningPoint = y
      } else if (hidden) {
        turningPoint = Math.max(turningPoint, y)
        if (turningPoint - y >= 10) {
          hidden = false
          turningPoint = y
        }
      } else {
        turningPoint = Math.min(turningPoint, y)
        if (y - turningPoint >= 22) {
          hidden = true
          turningPoint = y
        }
      }
      const scrolled = y > 16
      if (previous?.scrolled === scrolled && previous.hidden === hidden) return
      previous = { scrolled, hidden }
      setState(previous)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [locationKey])

  return state
}
