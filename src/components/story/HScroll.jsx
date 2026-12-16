import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, reduceMotion } from '../../lib/motion'

/**
 * A horizontal showcase. On desktop the block pins and vertical scrolling
 * slides the cards sideways; on touch screens it is a native swipe row with
 * snap points, which is what a thumb expects.
 */
const HScroll = ({ header, children }) => {
    const wrap = useRef(null)
    const track = useRef(null)

    useGSAP(
        () => {
            if (reduceMotion()) return
            const mm = gsap.matchMedia()
            mm.add('(min-width: 1024px) and (pointer: fine)', () => {
                wrap.current.classList.add('hscroll-pinned')
                const distance = () => Math.max(0, track.current.scrollWidth - window.innerWidth)
                gsap.to(track.current, {
                    x: () => -distance(),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: wrap.current,
                        start: 'top top',
                        end: () => `+=${distance()}`,
                        pin: true,
                        scrub: 0.8,
                        invalidateOnRefresh: true,
                        anticipatePin: 1,
                    },
                })
                return () => wrap.current?.classList.remove('hscroll-pinned')
            })
            return () => mm.revert()
        },
        { scope: wrap }
    )

    return (
        <div ref={wrap} className="hscroll lg:min-h-screen flex flex-col justify-center py-10 lg:pt-24 lg:pb-8">
            {header}
            <div ref={track} className="hscroll-track mt-10">
                {children}
            </div>
        </div>
    )
}

export default HScroll
