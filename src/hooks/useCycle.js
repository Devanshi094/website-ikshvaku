import { useEffect, useRef, useState } from 'react'
import { reduceMotion } from '../lib/motion'

/**
 * Steps through `count` stages while the element is on screen, so a
 * demonstration plays itself when it is seen and stops when it is not.
 * Hovering pauses it; choosing a stage jumps there.
 */
export function useCycle(count, interval = 2600) {
    const ref = useRef(null)
    const [active, setActive] = useState(0)
    const [inView, setInView] = useState(false)
    const [paused, setPaused] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return undefined
        const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
        io.observe(el)
        return () => io.disconnect()
    }, [])

    useEffect(() => {
        if (!inView || paused || reduceMotion()) return undefined
        const timer = setInterval(() => setActive((a) => (a + 1) % count), interval)
        return () => clearInterval(timer)
    }, [inView, paused, count, interval])

    return { ref, active, inView, select: setActive, pause: setPaused }
}

/** True while a media query matches. */
export function useMedia(query) {
    // Starts false on the server and on the first client render so both agree
    // (hydration needs identical output); the real value is read right after.
    const [match, setMatch] = useState(false)
    useEffect(() => {
        const mq = window.matchMedia(query)
        const on = () => setMatch(mq.matches)
        on()
        mq.addEventListener('change', on)
        return () => mq.removeEventListener('change', on)
    }, [query])
    return match
}
