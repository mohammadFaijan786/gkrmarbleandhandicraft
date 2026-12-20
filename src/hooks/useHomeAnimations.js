import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

/**
 * All Home page GSAP motion in one scoped, auto-cleaned context.
 * Elements opt in with data attributes (see pages/Home.jsx). Everything is skipped for
 * prefers-reduced-motion users, who simply see the finished layout.
 *
 * heroProgress: { current: 0..1 }, written here while the hero scrolls away, read by the three.js scene.
 */
export function useHomeAnimations(rootRef, heroProgress) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const $ = (sel) => gsap.utils.toArray(sel)

        /* ---------- page scroll progress bar ---------- */
        gsap.fromTo(
          '[data-progress]',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
          },
        )

        /* ---------- hero intro ---------- */
        gsap.set('[data-hero-word]', { yPercent: 115 })
        gsap
          .timeline({ defaults: { ease: 'power4.out' } })
          .from('[data-hero-media]', { autoAlpha: 0, scale: 1.1, duration: 1.8 }, 0)
          .from('[data-hero="eyebrow"]', { autoAlpha: 0, x: -28, duration: 0.9 }, 0.25)
          .to('[data-hero-word]', { yPercent: 0, duration: 1.15, stagger: 0.09 }, 0.35)
          .from('[data-hero="lead"]', { autoAlpha: 0, y: 26, duration: 0.9 }, 0.95)
          .from('[data-hero="cta"] > *', { autoAlpha: 0, y: 22, duration: 0.8, stagger: 0.12 }, 1.1)
          .from('[data-hero="trust"] > *', { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.1 }, 1.3)

        /* ---------- hero scroll: copy drifts up, 3D scene reads progress ---------- */
        const hero = $('[data-hero-section]')[0]
        if (hero) {
          ScrollTrigger.create({
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => {
              heroProgress.current = self.progress
            },
          })
          gsap.to('[data-hero-copy]', {
            yPercent: -10,
            autoAlpha: 0.25,
            ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
          })
        }

        /* ---------- ornate section headings ---------- */
        $('[data-ornate]').forEach((el) => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            defaults: { ease: 'power3.out' },
          })
          tl.from(el.querySelector('[data-line="left"]'), { scaleX: 0, duration: 1 }, 0)
            .from(el.querySelector('[data-line="right"]'), { scaleX: 0, duration: 1 }, 0)
            .from(el.querySelector('[data-ornate-title]'), { autoAlpha: 0, y: 28, duration: 0.9 }, 0.1)
          const desc = el.querySelector('[data-ornate-desc]')
          if (desc) tl.from(desc, { autoAlpha: 0, y: 16, duration: 0.8 }, 0.3)
        })

        /* ---------- creation cards: staggered rise + image un-zoom ---------- */
        const cards = $('[data-card]')
        if (cards.length) {
          gsap.set(cards, { autoAlpha: 0, y: 60 })
          ScrollTrigger.batch(cards, {
            start: 'top 90%',
            once: true,
            onEnter: (batch) => {
              gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.14 })
              gsap.fromTo(
                batch.map((c) => c.querySelector('[data-card-img]')),
                { scale: 1.3 },
                { scale: 1, duration: 1.7, stagger: 0.14, ease: 'power3.out' },
              )
            },
          })
        }

        /* ---------- parallax images ---------- */
        $('[data-parallax]').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: 'none',
              scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })

        /* ---------- featured projects: frames wipe open ---------- */
        const frames = $('[data-project]')
        if (frames.length) {
          gsap.set(frames, { clipPath: 'inset(0 0 100% 0)' })
          ScrollTrigger.batch(frames, {
            start: 'top 90%',
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { clipPath: 'inset(0 0 0% 0)', duration: 1.2, stagger: 0.12, ease: 'power3.inOut' }),
          })
        }
        $('[data-project-copy]').forEach((el) =>
          gsap.from(el, {
            autoAlpha: 0,
            x: -30,
            duration: 1,
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }),
        )

        /* ---------- process: dotted line draws with scroll, steps pop in ---------- */
        const steps = $('[data-step]')
        const line = $('[data-process-line]')[0]
        if (line) {
          gsap.fromTo(
            line,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              ease: 'none',
              scrollTrigger: { trigger: '[data-process]', start: 'top 70%', end: 'center 55%', scrub: 0.6 },
            },
          )
        }
        if (steps.length) {
          gsap.set(steps, { autoAlpha: 0, y: 40 })
          gsap.set('[data-step-icon]', { scale: 0.4 })
          ScrollTrigger.batch(steps, {
            start: 'top 88%',
            once: true,
            onEnter: (batch) => {
              gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.14 })
              gsap.to(
                batch.map((s) => s.querySelector('[data-step-icon]')),
                { scale: 1, duration: 0.9, stagger: 0.14, ease: 'back.out(2.2)' },
              )
            },
          })
        }

        /* ---------- CTA banner ---------- */
        $('[data-cta]').forEach((el) =>
          gsap.from(el, {
            autoAlpha: 0,
            y: 50,
            duration: 1.1,
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }),
        )
      })

      /* ---------- desktop only: cards tilt toward the pointer ---------- */
      mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
        const cleanups = gsap.utils.toArray('[data-card]').map((card) => {
          gsap.set(card, { transformPerspective: 900 })
          const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' })
          const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' })
          const move = (e) => {
            const r = card.getBoundingClientRect()
            ry(((e.clientX - r.left) / r.width - 0.5) * 7)
            rx(-((e.clientY - r.top) / r.height - 0.5) * 7)
          }
          const leave = () => {
            rx(0)
            ry(0)
          }
          card.addEventListener('pointermove', move)
          card.addEventListener('pointerleave', leave)
          return () => {
            card.removeEventListener('pointermove', move)
            card.removeEventListener('pointerleave', leave)
          }
        })
        return () => cleanups.forEach((fn) => fn())
      })

      return () => mm.revert()
    },
    { scope: rootRef },
  )
}
