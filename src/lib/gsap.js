import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

/**
 * Register GSAP plugins exactly once, app-wide.
 * Always import gsap / ScrollTrigger / useGSAP from here, never from the packages directly,
 * so registration is guaranteed before first use.
 */
gsap.registerPlugin(useGSAP, ScrollTrigger)

// Mobile address-bar show/hide must not trigger a full ScrollTrigger recalculation.
ScrollTrigger.config({ ignoreMobileResize: true })

gsap.defaults({ ease: 'power3.out', duration: 0.9 })

export { gsap, ScrollTrigger, useGSAP }
