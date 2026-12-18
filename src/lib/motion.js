import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin)

/**
 * The motion is part of how the site explains the work, so it plays for every
 * visitor, including those whose system asks for reduced motion. That was the
 * business's decision; return the matchMedia check here to respect it again.
 */
export const reduceMotion = () => false

if (typeof document !== 'undefined') {
    document.documentElement.classList.add('motion-forced')
}

// After any scroll settles (a long jump, an anchor link, a restored position),
// make ScrollTrigger re-read where it is. Without this, a big instant jump can
// leave the reveals under the new position waiting for one more scroll event.
if (typeof window !== 'undefined') {
    let settle = 0
    window.addEventListener(
        'scroll',
        () => {
            clearTimeout(settle)
            settle = setTimeout(() => ScrollTrigger.update(), 140)
        },
        { passive: true }
    )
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
