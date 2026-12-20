import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

/**
 * Scroll motion for the process timeline, scoped and auto-cleaned.
 *  - the gold spine fills as you scroll ([data-tl-line], scrubbed)
 *  - each step badge lights up when you reach it ([data-tl-badge], toggles data-active)
 *  - copy rises in and the photo is revealed with a wipe ([data-tl-text], [data-tl-media])
 * Markup defaults to the FINISHED state (all badges active, spine full). Motion is only applied for users who have not
 * asked for reduced motion, so everyone else simply sees the complete timeline.
 */
export function useProcessTimeline(rootRef) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const root = rootRef.current
        const wrap = root?.querySelector('[data-tl]')
        const line = root?.querySelector('[data-tl-line]')
        if (!wrap || !line) return

        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top 65%', end: 'bottom 70%', scrub: 0.4 },
          },
        )

        gsap.utils.toArray('[data-tl-step]', root).forEach((step) => {
          const badge = step.querySelector('[data-tl-badge]')
          const text = step.querySelector('[data-tl-text]')
          const media = step.querySelector('[data-tl-media]')

          badge.dataset.active = 'false'
          ScrollTrigger.create({
            trigger: step,
            start: 'top 62%',
            onEnter: () => (badge.dataset.active = 'true'),
            onLeaveBack: () => (badge.dataset.active = 'false'),
          })

          gsap.from(text, {
            autoAlpha: 0,
            y: 36,
            duration: 0.9,
            scrollTrigger: { trigger: step, start: 'top 78%', once: true },
          })
          gsap.fromTo(
            media,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.2,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
              scrollTrigger: { trigger: step, start: 'top 75%', once: true },
            },
          )
        })
      })

      return () => mm.revert()
    },
    { scope: rootRef },
  )
}
