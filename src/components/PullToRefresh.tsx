import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { RotateCw } from 'lucide-react'
import './PullToRefresh.css'

const releaseDistance = 86
const wheelReleaseDelay = 92
const wheelSequenceGap = 150
const reloadFeedbackDelay = 48

type Point = { x: number; y: number }
type TouchPull = { start: Point; span: number; offset: number; claimed: boolean }

function touchPair(touches: TouchList) {
  const [first, second] = Array.from(touches)
  return {
    center: { x: (first.clientX + second.clientX) / 2, y: (first.clientY + second.clientY) / 2 },
    span: Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY),
  }
}

function canPull(target: EventTarget | null) {
  if (window.scrollY > 1 || window.visualViewport && window.visualViewport.scale > 1.02) return false
  if (!(target instanceof Element)) return false
  if (target.closest('input, textarea, select, [contenteditable], .site-header, [role="dialog"]')) return false
  if (document.querySelector('#command-palette:not([inert] *), .menu-toggle[aria-expanded="true"]')) return false

  for (let element: Element | null = target; element && element !== document.body; element = element.parentElement) {
    if (element.scrollHeight > element.clientHeight + 1 && /auto|scroll|overlay/.test(getComputedStyle(element).overflowY)) {
      return false
    }
  }
  return true
}

export function PullToRefresh({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const indicatorRef = useRef<HTMLDivElement>(null)
  const iconRef = useRef<HTMLSpanElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const { key } = useLocation()

  useEffect(() => {
    const stage = stageRef.current
    const indicator = indicatorRef.current
    const icon = iconRef.current
    const label = labelRef.current
    if (!stage || !indicator || !icon || !label) return

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let distance = 0
    let velocity = 0
    let lastMove = 0
    let frame = 0
    let reloadTimer = 0
    let refreshing = false
    let touch: TouchPull | null = null
    let wheelTimer = 0
    let wheelRaw = 0
    let wheelEvents = 0
    let lastWheel = -Infinity
    let wheelStarted = 0

    const draw = (amount: number) => {
      if (amount > 0 && !media.matches) stage.style.transform = `translateY(${amount.toFixed(2)}px)`
      else stage.style.removeProperty('transform')
      const progress = Math.min(amount / releaseDistance, 1)
      indicator.style.opacity = refreshing ? '1' : String(Math.min(amount / 34, 1))
      indicator.style.transform = `translate(-50%, ${media.matches ? 0 : -11 + progress * 13}px)`
      icon.style.transform = media.matches ? '' : `rotate(${progress * 290}deg)`

      const phase = refreshing ? 'refreshing' : amount === 0 ? 'idle' : progress >= 1 ? 'ready' : 'pulling'
      if (indicator.dataset.phase !== phase) {
        indicator.dataset.phase = phase
        label.textContent = {
          idle: '',
          pulling: 'Pull to refresh',
          ready: 'Ready to reload',
          refreshing: 'Refreshing…',
        }[phase]
      }
    }

    const stopFrame = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const hold = (raw: number) => {
      const now = performance.now()
      // Follow the initial drag directly, then add resistance as the page opens.
      const next = 160 * (1 - Math.exp(-Math.max(0, raw) / 160))
      velocity = lastMove ? (next - distance) * 1000 / Math.max(now - lastMove, 10) : 0
      lastMove = now
      distance = next
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0
          draw(distance)
        })
      }
    }

    const finish = (refresh: boolean) => {
      stopFrame()
      refreshing = refresh
      const goal = refresh ? releaseDistance : 0
      const offset = distance - goal
      const speed = performance.now() - lastMove < 75 ? Math.max(-420, Math.min(420, velocity)) : 0
      lastMove = 0
      const started = performance.now()

      if (refresh) {
        draw(Math.max(distance, goal))
        reloadTimer = window.setTimeout(() => window.location.reload(), media.matches ? 0 : reloadFeedbackDelay)
      }

      // A critically damped spring can be grabbed again while it is settling.
      const settle = (now: number) => {
        frame = 0
        const t = (now - started) / 1000
        const displacement = (offset + (speed + 32 * offset) * t) * Math.exp(-32 * t)
        const stillMoving = !media.matches && t < 0.25 && (t < 0.06 || Math.abs(displacement) > 0.55)
        distance = stillMoving ? Math.max(0, Math.min(160, goal + displacement)) : goal
        draw(distance)
        if (stillMoving) frame = requestAnimationFrame(settle)
      }
      settle(started)
    }

    const rawPosition = () => -160 * Math.log(1 - Math.min(distance, 159) / 160)

    const onTouchStart = (event: TouchEvent) => {
      if (refreshing || wheelTimer) return
      if (event.touches.length !== 2 || !canPull(event.target)) {
        if (touch && distance > 0) finish(false)
        touch = null
        return
      }
      const { center, span } = touchPair(event.touches)
      stopFrame()
      touch = { start: center, span, offset: rawPosition(), claimed: false }
    }

    const onTouchMove = (event: TouchEvent) => {
      if (!touch || event.touches.length !== 2 || refreshing) return
      const { center, span } = touchPair(event.touches)
      const dx = center.x - touch.start.x
      const dy = center.y - touch.start.y
      if (
        Math.abs(span - touch.span) > 20 ||
        Math.abs(dx) > Math.max(10, Math.abs(dy) * 1.2) ||
        !touch.claimed && dy < -8
      ) {
        if (distance > 0) finish(false)
        touch = null
        return
      }
      if (!touch.claimed && (dy < 5 || !event.cancelable || window.scrollY > 1)) return

      touch.claimed = true
      event.preventDefault()
      hold(touch.offset + dy)
    }

    const onTouchEnd = (event: TouchEvent) => {
      if (!touch) return
      if (distance > 0) finish(touch.claimed && event.type === 'touchend' && distance >= releaseDistance)
      touch = null
    }

    const endWheel = () => {
      wheelTimer = 0
      finish(wheelEvents >= 4 && lastWheel - wheelStarted >= 30 && distance >= releaseDistance)
      wheelEvents = 0
      wheelRaw = 0
    }

    const onWheel = (event: WheelEvent) => {
      if (refreshing || touch) return
      const { deltaMode, deltaX, deltaY, ctrlKey, metaKey, shiftKey } = event
      if (ctrlKey || metaKey || shiftKey || deltaMode !== WheelEvent.DOM_DELTA_PIXEL || Math.abs(deltaX) > Math.abs(deltaY)) {
        if (wheelEvents > 0) cancel()
        return
      }

      const now = performance.now()
      const freshSequence = now - lastWheel > wheelSequenceGap
      lastWheel = now
      if (!wheelEvents) {
        // Only start after a quiet gap so momentum from lower on the page cannot refresh it.
        if (!freshSequence || deltaY >= 0 || Math.abs(deltaY) > 65 || !canPull(event.target)) return
        stopFrame()
        wheelStarted = now
        wheelRaw = rawPosition()
      }

      wheelRaw = Math.max(0, wheelRaw - deltaY)
      if (wheelRaw === 0 && deltaY > 0) {
        cancel()
        return
      }

      window.clearTimeout(wheelTimer)
      wheelTimer = window.setTimeout(endWheel, wheelReleaseDelay)

      if (event.cancelable) event.preventDefault()
      wheelEvents += 1
      hold(wheelRaw)
    }

    const cancel = () => {
      touch = null
      window.clearTimeout(wheelTimer)
      wheelTimer = 0
      wheelEvents = 0
      if (!refreshing && distance > 0) finish(false)
    }

    const onScroll = () => {
      if ((touch || wheelEvents > 0) && window.scrollY > 1) cancel()
    }

    document.documentElement.classList.add('has-pull-to-refresh')
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('touchcancel', onTouchEnd, { passive: true })
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('blur', cancel)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      document.documentElement.classList.remove('has-pull-to-refresh')
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('touchcancel', onTouchEnd)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('blur', cancel)
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(wheelTimer)
      window.clearTimeout(reloadTimer)
      stopFrame()
      refreshing = false
      draw(0)
    }
  }, [key])

  return (
    <div className="pull-refresh">
      <div className="pull-refresh-indicator" ref={indicatorRef} data-phase="idle" role="status">
        <span ref={iconRef} aria-hidden="true"><RotateCw size={17} /></span>
        <span className="pull-refresh-label" ref={labelRef} />
      </div>
      <div className="pull-refresh-stage" ref={stageRef}>{children}</div>
    </div>
  )
}
