import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin)

/**
 * Visitors who ask their system for less motion get a still site.
 * Local development keeps the motion on so the work can be reviewed on any
 * machine — the published build always respects the setting.
 */
export const reduceMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !import.meta.env.DEV

if (typeof document !== 'undefined' && import.meta.env.DEV) {
    document.documentElement.classList.add('motion-forced')
}

let lenis = null

/**
 * Lenis smooths wheel scrolling only; touch keeps the phone's native momentum.
 * GSAP's ticker drives it, so ScrollTrigger and Lenis share one clock and
 * pinned sections never lag a frame behind the scroll.
 */
export function startLenis() {
    if (lenis || reduceMotion()) return lenis
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { offset: -96 } })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
    return lenis
}

/** Jump without animation: used on route changes, where there is nothing to travel between. */
export function jumpTo(target) {
    if (lenis) lenis.scrollTo(target, { immediate: true, force: true, offset: typeof target === 'number' ? 0 : -96 })
    else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'instant' })
    else target.scrollIntoView({ behavior: 'instant', block: 'start' })
}

export { gsap, ScrollTrigger, SplitText }

export const getLenis = () => lenis
