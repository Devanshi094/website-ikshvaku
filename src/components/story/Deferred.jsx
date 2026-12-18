import { Children, Suspense, cloneElement, use, useId } from 'react'

// React reads a promise marked as fulfilled synchronously, without suspending.
// A bare Promise.resolve() would make the server render fall back to nothing.
const RESOLVED = Object.assign(Promise.resolve(), { status: 'fulfilled', value: undefined })
const gates = new Map()

/**
 * A promise that settles when the server-rendered element tagged `data-defer=id`
 * is within `margin` of the screen. While it is pending, React leaves that
 * part of the page as the plain HTML it received and does no work for it.
 *
 * It only ever holds back the *first* hydration of a page that arrived as
 * prerendered HTML. If the element is not in the document (the visitor
 * navigated here inside the app) there is nothing to hydrate and it settles
 * immediately.
 */
function gateFor(id, margin) {
    if (typeof document === 'undefined') return RESOLVED
    const el = document.querySelector(`[data-defer="${id}"]`)
    if (!el || !('IntersectionObserver' in window)) {
        gates.delete(id)
        return RESOLVED
    }
    let gate = gates.get(id)
    if (!gate) {
        gate = new Promise((resolve) => {
            const io = new IntersectionObserver(
                (entries) => {
                    if (entries.some((e) => e.isIntersecting)) {
                        io.disconnect()
                        resolve()
                    }
                },
                { rootMargin: margin }
            )
            io.observe(el)
        })
        gates.set(id, gate)
    }
    return gate
}

const Gate = ({ id, margin, children }) => {
    use(gateFor(id, margin))
    return children
}

/**
 * Wrap one element (a <section>, the footer) so it hydrates when you get close
 * to it. The HTML is already on screen and fully readable; only the interactive
 * layer waits. Do not use it for pinned or horizontally scrolling sections,
 * which change the page's height when they come to life.
 */
const Deferred = ({ children, margin = '500px 0px' }) => {
    const id = useId()
    const only = Children.only(children)
    return (
        <Suspense fallback={null}>
            <Gate id={id} margin={margin}>
                {cloneElement(only, { 'data-defer': id })}
            </Gate>
        </Suspense>
    )
}

export default Deferred
