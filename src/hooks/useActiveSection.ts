import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[], locationKey: string): string {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null)
    const home = sections[0]?.parentElement
    let positions: { id: string; top: number }[] = []
    let previous: string | undefined
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.scrollY + 160
      const current = positions.findLast((section) => section.top <= line)?.id ?? ''
      if (current === previous) return
      previous = current
      setActive(current)
    }

    const measure = () => {
      const y = window.scrollY
      positions = sections.map((section) => ({ id: section.id, top: section.getBoundingClientRect().top + y }))
      if (!frame) frame = requestAnimationFrame(update)
    }

    if (!home) {
      setActive('')
      return
    }

    const observer = new ResizeObserver(measure)
    for (const section of home.children) observer.observe(section)
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(frame)
    }
  }, [ids, locationKey])

  return active
}
