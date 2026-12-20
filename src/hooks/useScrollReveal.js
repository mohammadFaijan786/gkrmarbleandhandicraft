import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

/**
 * Opt-in scroll reveal. Any element inside `scopeRef` carrying `data-reveal`
 * fades/slides in once when it enters the viewport.
 * - Batched (one ScrollTrigger per group, not per element).
 * - Skipped entirely when the user prefers reduced motion.
 * - Fully cleaned up on unmount / route change.
 */
export function useScrollReveal(
  scopeRef,
  { selector = '[data-reveal]', y = 28, stagger = 0.12, start = 'top 88%' } = {},
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const targets = gsap.utils.toArray(selector)
        if (!targets.length) return

        gsap.set(targets, { autoAlpha: 0, y })
        ScrollTrigger.batch(targets, {
          start,
          once: true,
          onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, stagger, overwrite: true }),
        })
      })

      return () => mm.revert()
    },
    { scope: scopeRef },
  )
}
