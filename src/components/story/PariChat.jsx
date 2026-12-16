import { AnimatePresence, motion as Motion } from 'motion/react'
import { useCycle } from '../../hooks/useCycle'
import { PARI_EXCHANGE, PARI_CALL } from '../../content/stories'

/**
 * PARI AI in action, as the portfolio presents it: reads become a SQL answer,
 * writes become a follow-up question and then a structured API call that the
 * user's own session runs.
 */
const PariChat = ({ showCall = true }) => {
    const steps = PARI_EXCHANGE.length + 1
    const { ref, active, select } = useCycle(steps, 1700)
    const shown = PARI_EXCHANGE.slice(0, active + 1)
    const callReady = active >= PARI_EXCHANGE.length

    return (
        <div ref={ref} className={`grid gap-5 ${showCall ? 'lg:grid-cols-[1fr_1fr]' : ''}`}>
            <div className="card-mist p-4 flex flex-col gap-2.5 min-h-[330px]" aria-live="polite">
                <div className="flex items-center gap-2 text-[12px] font-bold tracking-[0.1em] uppercase text-ink/45">
                    <span className="dot dot-live"></span> Genius Card · PARI
                </div>
                <AnimatePresence initial={false}>
                    {shown.map((m, i) => (
                        <Motion.div
                            key={i}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13.5px] leading-[1.55] whitespace-pre-line ${m.from === 'user' ? 'ml-auto bg-marine text-white rounded-br-md' : 'bg-white border border-line rounded-bl-md'}`}
                        >
                            {m.tag && <span className="block text-[10.5px] font-bold tracking-[0.1em] text-teal mb-1">{m.tag}</span>}
                            {m.text}
                        </Motion.div>
                    ))}
                </AnimatePresence>
            </div>
            {showCall && (
                <div className="flex flex-col">
                    <div className="flex items-center justify-between">
                        <span className="text-[12px] font-bold tracking-[0.1em] uppercase text-ink/45">Structured API call</span>
                        <button type="button" className="link-arrow text-[12.5px]" onClick={() => select(0)}>Replay</button>
                    </div>
                    <Motion.pre className="code mt-3 flex-1" initial={false} animate={{ opacity: callReady ? 1 : 0.25 }}>
                        {PARI_CALL}
                    </Motion.pre>
                    <p className="text-[12.5px] text-ink/50 mt-3">An illustrative interface, as shown in the portfolio. The response shapes are real.</p>
                </div>
            )}
        </div>
    )
}

export default PariChat
