import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion as Motion } from 'motion/react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, reduceMotion } from '../../lib/motion'
import { useMedia } from '../../hooks/useCycle'
import { PROBLEMS } from '../../content/stories'

const Panel = ({ p }) => (
    <div className="glass-deep p-6 sm:p-9">
        <div className="flex items-center justify-between gap-4">
            <span className="chip chip-blue">{p.ref}</span>
            <span className="text-[12px] font-bold tracking-[0.1em] uppercase text-ink/65">Before → after</span>
        </div>
        <h3 className="font-display text-[clamp(24px,2.4vw,32px)] font-semibold tracking-[-0.03em] leading-[1.1] mt-6">{p.title}</h3>
        <p className="body mt-3 max-w-[52ch]">{p.body}</p>
        <div className="grid sm:grid-cols-[1fr_auto_1fr] gap-4 items-center mt-8">
            <ul className="grid gap-2">
                {p.before.map((b) => (
                    <li key={b} className="chip justify-start text-ink/65 line-through decoration-ink/25">{b}</li>
                ))}
            </ul>
            <span className="hidden sm:grid w-10 h-10 rounded-full bg-[#EDF1FF] text-marine place-items-center" aria-hidden="true">→</span>
            <ul className="grid gap-2">
                {p.after.map((a) => (
                    <li key={a} className="chip chip-teal justify-start"><span className="dot"></span>{a}</li>
                ))}
            </ul>
        </div>
        <Link to="/services" className="link-arrow mt-8">Answered by {p.answer} →</Link>
    </div>
)

/** Phone and tablet: a tap-to-open list, one problem open at a time. */
const ProblemAccordion = () => {
    const [open, setOpen] = useState(0)
    return (
        <ul className="mt-8 border-b border-line">
            {PROBLEMS.map((p, i) => {
                const on = open === i
                return (
                    <li key={p.id} className="border-t border-line">
                        <button type="button" className="w-full flex items-start gap-4 py-5 text-left" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                            <span className="grid-ref mt-1.5">{String(i + 1).padStart(2, '0')}</span>
                            <span className="flex-1 font-display text-[19px] font-semibold tracking-[-0.02em] leading-[1.25]">{p.title}</span>
                            <span className={`mt-0.5 grid place-items-center w-7 h-7 rounded-full border border-line-strong text-marine transition-transform duration-500 ${on ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
                        </button>
                        <div className="acc-panel" data-open={on}>
                            <div>
                                <p className="body pb-4 pl-[38px]">{p.body}</p>
                                <div className="pl-[38px] pb-5 grid gap-1.5">
                                    {p.after.map((a) => <span key={a} className="chip chip-teal justify-start"><span className="dot"></span>{a}</span>)}
                                    <Link to="/services" className="link-arrow mt-3">Answered by {p.answer} →</Link>
                                </div>
                            </div>
                        </div>
                    </li>
                )
            })}
        </ul>
    )
}

/**
 * The problems companies bring us. On desktop the section holds still while
 * scrolling moves through the four problems, so each one gets the screen to
 * itself; on smaller screens they simply stack.
 */
const PinnedProblems = ({ header }) => {
    const wrap = useRef(null)
    const [active, setActive] = useState(0)
    const desktop = useMedia('(min-width: 1024px)')
    const pinned = desktop && !reduceMotion()

    useGSAP(
        () => {
            if (!pinned) return
            const bar = wrap.current.querySelector('.pp-bar')
            gsap.set(bar, { scaleY: 0 })
            const st = ScrollTrigger.create({
                trigger: wrap.current,
                start: 'top top',
                end: `+=${PROBLEMS.length * 75}%`,
                pin: true,
                anticipatePin: 1,
                onUpdate: (self) => {
                    gsap.set(bar, { scaleY: self.progress })
                    setActive(Math.min(PROBLEMS.length - 1, Math.floor(self.progress * PROBLEMS.length)))
                },
            })
            return () => st.kill()
        },
        { scope: wrap, dependencies: [pinned], revertOnUpdate: true }
    )

    if (!pinned) {
        return (
            <div className="shell">
                {header}
                <ProblemAccordion />
            </div>
        )
    }

    return (
        <div ref={wrap} className="min-h-screen flex items-center">
            <div className="shell grid grid-cols-[.85fr_1.15fr] gap-14 items-center">
                <div>
                {header}
                <div className="relative pl-6 mt-10">
                    <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-line rounded" aria-hidden="true"></span>
                    <span className="pp-bar absolute left-0 top-0 bottom-0 w-[2px] rounded origin-top bg-gradient-to-b from-marine to-teal" aria-hidden="true"></span>
                    <ol className="grid gap-5">
                        {PROBLEMS.map((p, i) => (
                            <li key={p.id} className="transition-all duration-500" style={{ opacity: i === active ? 1 : 0.35 }}>
                                <span className="grid-ref">{String(i + 1).padStart(2, '0')}</span>
                                <p className="font-display text-[19px] font-semibold tracking-[-0.02em] leading-[1.25] mt-1">{p.title}</p>
                            </li>
                        ))}
                    </ol>
                </div>
                </div>
                <AnimatePresence mode="wait">
                    <Motion.div
                        key={PROBLEMS[active].id}
                        initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Panel p={PROBLEMS[active]} />
                    </Motion.div>
                </AnimatePresence>
            </div>
        </div>
    )
}

export default PinnedProblems
