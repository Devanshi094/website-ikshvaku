import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, SplitText, reduceMotion } from '../lib/motion'

/**
 * The shared scroll language for every page. Mark elements up with data
 * attributes and this wires them, scoped to the page, cleaned up on unmount:
 *
 *   data-split          headline enters word by word, each word rising out of a mask
 *   data-reveal         fades and rises in when it reaches the viewport
 *   data-count="20"     counts up from zero (data-suffix="+" for the tail)
 *   data-draw           SVG stroke draws itself as the element scrolls through
 *   data-parallax="-60" drifts by that many px across its pass through the viewport
 *   data-scrub-words    paragraph whose words brighten one by one as you scroll
 *
 * Everything is gsap.from(), so the content is fully visible without
 * JavaScript and for anyone who has asked for reduced motion.
 */
export function useStory(scope, deps = []) {
    useGSAP(
        () => {
            if (reduceMotion()) return
            const root = scope.current
            if (!root) return
            const q = (sel) => [...root.querySelectorAll(sel)]

            q('[data-split]').forEach((el) => {
                const run = () => {
                    const split = SplitText.create(el, { type: 'words', mask: 'words', maskClass: 'split-mask' })
                    gsap.from(split.words, {
                        yPercent: 110,
                        duration: 1,
                        ease: 'expo.out',
                        stagger: 0.055,
                        delay: el.dataset.split === 'now' ? 0.15 : 0,
                    })
                }
                // The headline at the top of the page animates straight away. Every
                // other one is split into words only as it nears the screen, so a long
                // page does not pay for dozens of headlines it has not reached.
                if (el.dataset.split === 'now') run()
                else ScrollTrigger.create({ trigger: el, start: 'top 135%', once: true, onEnter: run })
            })

            q('[data-scrub-words]').forEach((el) => {
                const split = SplitText.create(el, { type: 'words' })
                gsap.fromTo(
                    split.words,
                    { opacity: 0.16 },
                    {
                        opacity: 1,
                        ease: 'none',
                        stagger: 0.1,
                        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
                    }
                )
            })

            ScrollTrigger.batch(q('[data-reveal]'), {
                start: 'top 90%',
                once: true,
                onEnter: (els) =>
                    gsap.from(els, { y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
            })

            q('[data-count]').forEach((el) => {
                const end = parseFloat(el.dataset.count)
                const suffix = el.dataset.suffix ?? ''
                const value = { n: 0 }
                el.textContent = `0${suffix}`
                gsap.to(value, {
                    n: end,
                    duration: 1.8,
                    ease: 'power2.out',
                    scrollTrigger: { trigger: el, start: 'top 92%', once: true },
                    onUpdate: () => (el.textContent = `${Math.round(value.n)}${suffix}`),
                })
            })

            q('[data-draw]').forEach((path) => {
                const length = path.getTotalLength?.() ?? 0
                if (!length) return
                gsap.fromTo(
                    path,
                    { strokeDasharray: length, strokeDashoffset: length },
                    {
                        strokeDashoffset: 0,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: path.closest('[data-draw-scope]') ?? path,
                            start: 'top 80%',
                            end: 'bottom 55%',
                            scrub: 0.6,
                        },
                    }
                )
            })

            q('[data-parallax]').forEach((el) => {
                gsap.fromTo(
                    el,
                    { y: 0 },
                    {
                        y: parseFloat(el.dataset.parallax),
                        ease: 'none',
                        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
                    }
                )
            })
        },
        { scope, dependencies: deps }
    )
}
