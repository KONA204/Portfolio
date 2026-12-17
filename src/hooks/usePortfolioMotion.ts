import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePortfolioMotion(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const main = root.current
    if (!main) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', (context) => {
      const hero = main.querySelector('#home')
      let finishEntrance: (() => void) | undefined
      if (hero && (!window.location.hash || window.location.hash === '#home') && window.scrollY < 120) {
        const entrance = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
          .from('[data-hero-name]', { y: 16, opacity: 0.2, duration: 0.45 })
          .from('[data-hero-role]', { opacity: 0.4, duration: 0.34 }, 0.025)
          .from('[data-hero-copy]', { y: 8, opacity: 0.3, duration: 0.37 }, 0.06)
          .from('[data-hero-actions]', { y: 5, opacity: 0.7, duration: 0.32 }, 0.085)

        finishEntrance = () => { entrance.progress(1) }
        hero.addEventListener('focusin', finishEntrance)
        window.addEventListener('portfolio:theme-wipe', finishEntrance, { once: true })
      }

      main.querySelectorAll<HTMLElement>(':scope > section:not(#home)').forEach((section) => {
        const visual = section.querySelector('.featured-visual img')
        if (visual) {
          gsap.timeline({
            scrollTrigger: { trigger: visual.parentElement, start: 'top bottom', end: 'top 57%', scrub: 0.14 },
          }).fromTo(visual, { opacity: 0.62 }, { opacity: 1, ease: 'none' })
          return
        }

        const heading = section.querySelector('[data-section-heading]') ?? section.querySelector('h2')
        if (!heading || heading.getBoundingClientRect().top < window.innerHeight) return
        gsap.timeline({
          scrollTrigger: { trigger: heading, start: 'top 93%', once: true },
        }).from(heading, { duration: 0.42, ease: 'power3.out', y: 9, opacity: 0.44, clearProps: 'transform,opacity' })
      })

      const work = Array.from(main.querySelectorAll('[data-work-reveal]'))
      ScrollTrigger.batch(work, {
        start: 'top 94%',
        once: true,
        batchMax: 2,
        interval: 0.035,
        onEnter: (cards) => {
          const covers = cards
            .filter((card) => {
              const bounds = card.getBoundingClientRect()
              return bounds.top < window.innerHeight && bounds.bottom > 0 && !card.querySelector('[data-cover-flight-target]')
            })
            .map((card) => card.querySelector('.project-cover'))
            .filter((cover): cover is HTMLElement => cover instanceof HTMLElement)
          if (covers.length) context.add(() => {
            gsap.fromTo(covers, { y: 14, opacity: 0.68 }, {
              y: 0, opacity: 1, duration: 0.42, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity',
            })
          })
        },
      })

      return () => {
        if (finishEntrance) {
          hero?.removeEventListener('focusin', finishEntrance)
          window.removeEventListener('portfolio:theme-wipe', finishEntrance)
        }
      }
    }, main)

    return () => media.revert()
  }, [root])
}
