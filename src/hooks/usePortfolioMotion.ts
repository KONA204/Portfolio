import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export function usePortfolioMotion(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const main = root.current
    if (!main) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let cleanupHero: (() => void) | undefined
      const defaults = { duration: 0.8, ease: 'power3.out' }
      const hero = main.querySelector<HTMLElement>('#home')
      const name = hero?.querySelector<HTMLElement>('[data-hero-name]')
      const currentHash = window.location.hash

      if (hero && name && (!currentHash || currentHash === '#home') && window.scrollY < hero.offsetHeight) {
        // React Bits Split Text pattern, with the words in the shared hero timeline.
        const split = SplitText.create(name, { type: 'words', aria: 'auto' })
        const [status, role, intro] = hero.querySelectorAll('[data-hero-reveal]')
        const entrance = gsap.timeline({ defaults })
          .from(status, { y: 8, opacity: 0, clearProps: 'transform,opacity' })
          .from(split.words, { yPercent: 30, opacity: 0, stagger: 0.08 }, 0.08)
          .from([role, intro], { y: 14, opacity: 0, stagger: 0.08, clearProps: 'transform,opacity' }, 0.16)

        // Make the focused action fully visible when someone tabs in mid-entrance.
        const finishEntrance = () => entrance.progress(1)
        hero.addEventListener('focusin', finishEntrance)
        entrance.eventCallback('onComplete', () => split.revert())

        cleanupHero = () => {
          hero.removeEventListener('focusin', finishEntrance)
          split.revert()
        }
      }

      const sections = main.querySelectorAll<HTMLElement>(':scope > section:not(#home)')
      sections.forEach((section) => {
        const heading = section.querySelector('[data-section-heading]') ?? section.querySelector('h2')
        if (!heading || heading.getBoundingClientRect().top < window.innerHeight) return
        const targets = heading.hasAttribute('data-section-heading') ? heading.children : heading
        gsap.timeline({
          defaults: { duration: 0.7, ease: 'power3.out' },
          scrollTrigger: { trigger: heading, start: 'top 92%', once: true },
        }).from(targets, { y: 12, opacity: 0, stagger: 0.07, clearProps: 'transform,opacity' })
      })

      return cleanupHero
    }, main)

    media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', (context) => {
      const links = main.querySelectorAll<HTMLElement>('.project-link, .featured-link')
      const cleanups = Array.from(links, (link) => {
        const card = link.closest('.project-card')
        const arrow = link.querySelector('.project-arrow')
        const cover = link.querySelector('.featured-visual img')
        const animate = (active: boolean) => context.add(() => {
          const options = { duration: 0.6, ease: 'power3.out', overwrite: 'auto' as const }
          if (card && arrow) {
            gsap.to(card, { ...options, y: active ? -5 : 0 })
            gsap.to(arrow, { ...options, x: active ? 2 : 0, y: active ? -2 : 0 })
          }
          if (cover) gsap.to(cover, { ...options, scale: active ? 1.035 : 1 })
        })
        const enter = (event: PointerEvent) => {
          if (event.pointerType !== 'touch') animate(true)
        }
        const leave = () => animate(false)
        link.addEventListener('pointerenter', enter)
        link.addEventListener('pointerleave', leave)
        return () => {
          link.removeEventListener('pointerenter', enter)
          link.removeEventListener('pointerleave', leave)
        }
      })
      return () => cleanups.forEach((cleanup) => cleanup())
    }, main)

    return () => media.revert()
  }, [root])
}
