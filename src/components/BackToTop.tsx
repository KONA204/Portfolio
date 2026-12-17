import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { scrollBehavior } from '../hooks/useScroll'

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let visible = false
    const onScroll = () => {
      const next = window.scrollY > 600
      if (next === visible) return
      visible = next
      setVisible(visible)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => {
        if (document.activeElement instanceof HTMLElement && document.activeElement.matches(':focus-visible')) {
          document.querySelector<HTMLElement>('.site-brand')?.focus({ preventScroll: true })
        }
        window.scrollTo({ top: 0, behavior: scrollBehavior() })
      }}
      className="back-to-top pressable fixed z-30 inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-surface text-bone hover:border-accent/60 hover:text-accent"
      aria-label="Back to top"
      inert={!visible}
      data-visible={visible}
    >
      <ArrowUp className="action-icon action-icon-up size-5" aria-hidden="true" />
    </button>
  )
}
