import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const clamp = (v) => Math.min(1, Math.max(0, v))
const lerp = (a, b, t) => a + (b - a) * t
const smooth = (t) => t * t * (3 - 2 * t)

// The middle of the empty band above a section: the spot the cube visits when
// a section has no slot of its own.
const gapAbove = (section, root, index) => {
    const prev = section.previousElementSibling ?? section.closest('main, footer')?.previousElementSibling?.lastElementChild
    const above = prev ? parseFloat(getComputedStyle(prev).paddingBottom) : 0
    const below = parseFloat(getComputedStyle(section).paddingTop)
    const top = place(section, root).y - section.offsetHeight / 2
    const width = root.offsetWidth
    return {
        x: width * (index % 2 ? 0.18 : 0.82),
        y: index ? top + (below - above) / 2 : top + Math.max(120, below * 0.7),
        size: Math.min(width < 640 ? 90 : 170, Math.max(80, above + below)),
    }
}

// Every stop on the current page, top to bottom: the slots where they exist,
// otherwise the gap above each section.
const waypoints = (root) =>
    [...root.querySelectorAll('main section, [data-core-slot]')]
        .filter((el) => el.matches('[data-core-slot]') || !el.querySelector('[data-core-slot]'))
        .map((el, i) => (el.matches('[data-core-slot]') ? place(el, root) : gapAbove(el, root, i)))

// Layout position relative to `root`. offsetTop/Left ignore CSS transforms,
// so entrance animations do not skew the measurement.
const place = (el, root) => {
    let x = el.offsetWidth / 2
    let y = el.offsetHeight / 2
    for (let node = el; node && node !== root; node = node.offsetParent) {
        x += node.offsetLeft
        y += node.offsetTop
    }
    return { x, y, size: Math.min(el.offsetWidth, el.offsetHeight) }
}

/**
 * "The Core": one cube that travels between the [data-core-slot] elements as
 * the page scrolls, and back again on the way up. It sits behind the content,
 * so it never covers text, and it never touches the scroll itself.
 */
const CoreJourney = ({ children }) => {
    const rootRef = useRef(null)
    const moverRef = useRef(null)
    const cubeRef = useRef(null)
    const shadowRef = useRef(null)
    // Where the cube was last seen on screen, kept across page changes
    const seenRef = useRef(null)
    const { pathname } = useLocation()

    useEffect(() => {
        const root = rootRef.current
        const still = window.matchMedia('(prefers-reduced-motion: reduce)')
        // Local development always shows the journey; the published site respects the setting
        const hold = () => still.matches && !import.meta.env.DEV
        const pointer = { x: 0, y: 0 }
        let frame = 0
        // Set after a page change: the cube flies on from its old position
        const leaving = seenRef.current
        // Timed from the first frame drawn, so a slow page render does not skip it
        let arrivedAt = 0

        const draw = () => {
            frame = 0
            const stops = waypoints(root)
            if (!stops.length) return

            // The scroll position at which each stop is reached: when it is
            // mid-screen, kept in order so the last one lands at the very bottom
            const rootTop = root.getBoundingClientRect().top + window.scrollY
            const max = document.documentElement.scrollHeight - window.innerHeight
            const at = stops.map((p) => Math.min(max, Math.max(0, rootTop + p.y - window.innerHeight * 0.5)))
            at[0] = 0
            at[at.length - 1] = max
            for (let i = at.length - 2; i > 0; i--) at[i] = Math.min(at[i], at[i + 1] - 120)

            const scroll = hold() ? 0 : window.scrollY
            let i = 0
            while (i < stops.length - 2 && scroll >= at[i + 1]) i++
            const from = stops[i]
            const to = stops[i + 1] ?? from
            const t = hold() ? 0 : clamp((scroll - at[i]) / Math.max(1, (at[i + 1] ?? max) - at[i]))

            // Travels, then makes one small bounce on arrival
            const move = clamp(t / 0.85)
            const bounce = t > 0.85 ? Math.sin(((t - 0.85) / 0.15) * Math.PI) : 0
            let x = lerp(from.x, to.x, smooth(move))
            let y = lerp(from.y, to.y, move) - bounce * 18
            let size = lerp(from.size, to.size, smooth(t)) * 0.56

            arrivedAt ||= performance.now()
            const flight = leaving && !hold() ? clamp((performance.now() - arrivedAt) / 1200) : 1
            const k = smooth(flight)
            if (flight < 1) {
                x = lerp(leaving.x, x, k)
                y = lerp(leaving.y + window.scrollY, y, k) - Math.sin(k * Math.PI) * 90
                size = lerp(leaving.size, size, k)
                schedule()
            }
            seenRef.current = { x, y: y - window.scrollY, size }

            moverRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
            moverRef.current.style.setProperty('--core', `${size}px`)
            moverRef.current.style.opacity = 1
            cubeRef.current.style.transform =
                `rotateX(${-22 + (i + smooth(move)) * 360 - pointer.y * 12}deg) ` +
                `rotateY(${34 + (i + smooth(t)) * 270 + pointer.x * 18 - (1 - k) * 360}deg)`
            shadowRef.current.style.opacity = 0.25 + 0.5 * Math.abs(t - 0.5) * 2 - bounce * 0.2
        }

        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(draw)
        }
        const onPointer = (e) => {
            if (hold() || e.pointerType !== 'mouse') return
            pointer.x = e.clientX / window.innerWidth - 0.5
            pointer.y = e.clientY / window.innerHeight - 0.5
            schedule()
        }

        const resize = new ResizeObserver(schedule)
        resize.observe(root)
        window.addEventListener('scroll', schedule, { passive: true })
        window.addEventListener('pointermove', onPointer, { passive: true })
        still.addEventListener('change', schedule)
        schedule()

        return () => {
            cancelAnimationFrame(frame)
            resize.disconnect()
            window.removeEventListener('scroll', schedule)
            window.removeEventListener('pointermove', onPointer)
            still.removeEventListener('change', schedule)
        }
    }, [pathname])

    return (
        <div ref={rootRef} className="relative">
            <div ref={moverRef} className="core-mover" aria-hidden="true">
                <div ref={shadowRef} className="core-shadow"></div>
                <div className="core-float">
                    <div className="core-scene">
                        <div ref={cubeRef} className="core-cube">
                            {['front', 'back', 'right', 'left', 'top', 'bottom'].map((face) => (
                                <span key={face} className={`core-face core-${face}`}></span>
                            ))}
                            <span className="core-heart core-heart-a"></span>
                            <span className="core-heart core-heart-b"></span>
                            <span className="core-heart core-heart-c"></span>
                        </div>
                    </div>
                </div>
            </div>
            {children}
        </div>
    )
}

export default CoreJourney
