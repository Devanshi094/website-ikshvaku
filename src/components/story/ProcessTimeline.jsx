import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, reduceMotion } from '../../lib/motion'
import { useMedia } from '../../hooks/useCycle'
import { LIFECYCLE } from '../../content/company'

/**
 * The five stages of an engagement. On desktop the timeline pins and the line
 * draws from Architecture to Maintenance as you scroll, lighting each stage as
 * it is reached.
 */
const ProcessTimeline = ({ header }) => {
    const wrap = useRef(null)
    const [reached, setReached] = useState(LIFECYCLE.length - 1)
    const desktop = useMedia('(min-width: 1024px)')
    const pinned = desktop && !reduceMotion()

    useGSAP(
        () => {
            if (!pinned) return
            setReached(0)
            const line = wrap.current.querySelector('.pt-line')
            const st = ScrollTrigger.create({
                trigger: wrap.current,
                start: 'top top',
                end: '+=180%',
                pin: true,
                anticipatePin: 1,
                onUpdate: (self) => {
                    gsap.set(line, { scaleX: self.progress })
                    setReached(Math.min(LIFECYCLE.length - 1, Math.floor(self.progress * LIFECYCLE.length)))
                },
            })
            return () => st.kill()
        },
        { scope: wrap, dependencies: [pinned], revertOnUpdate: true }
    )

    return (
        <div ref={wrap} className={pinned ? 'min-h-screen flex flex-col justify-center' : ''}>
            {header}
            <div className="shell mt-12">
                <div className="relative hidden lg:block h-[3px] rounded bg-line mb-8" aria-hidden="true">
                    <div className="pt-line absolute inset-0 rounded origin-left bg-gradient-to-r from-marine to-teal" style={{ transform: pinned ? 'scaleX(0)' : 'none' }}></div>
                </div>
                <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 max-md:block max-md:border-l-2 max-md:border-line max-md:ml-[7px] m-tl">
                    {LIFECYCLE.map((stage, i) => {
                        const on = i <= reached
                        return (
                            <li key={stage.num} data-reveal={pinned ? undefined : ''}
                                className={`card p-5 transition-all duration-700 ${on ? '' : 'opacity-40'}`}
                                style={on && i === reached && pinned ? { borderColor: 'rgba(35,83,255,.45)', boxShadow: 'var(--shadow-2)' } : undefined}>
                                <span className={`flow-num max-md:hidden ${on ? '!bg-marine !text-white !border-marine' : ''}`}>{stage.num}</span>
                                <div className="font-display text-[19px] font-semibold tracking-[-0.02em] mt-4 max-md:mt-0"><span className="md:hidden grid-ref mr-2">{stage.num}</span>{stage.title}</div>
                                <div className="text-[12px] font-bold tracking-[0.08em] uppercase text-teal mt-1.5">{stage.caption}</div>
                                <p className="text-[13.5px] leading-[1.6] text-ink/60 mt-3">{stage.body}</p>
                            </li>
                        )
                    })}
                </ol>
                <p className="text-center text-[12px] font-bold tracking-[0.16em] uppercase text-ink/65 mt-8">Foundation first · one architect throughout</p>
            </div>
        </div>
    )
}

export default ProcessTimeline
