import { useCycle } from '../../hooks/useCycle'

/**
 * A process drawn as connected stages. It plays through on its own while on
 * screen; hovering pauses it and choosing a stage explains that stage.
 *
 * `compact` renders a single row of chips for use inside cards.
 */
const FlowDiagram = ({ steps, interval = 2400, compact, label = 'How the work flows' }) => {
    const { ref, active, select, pause } = useCycle(steps.length, interval)
    const progress = ((active + 1) / steps.length) * 100

    if (compact) {
        return (
            <div ref={ref} onMouseEnter={() => pause(true)} onMouseLeave={() => pause(false)}>
                <ol className="flex flex-wrap items-center gap-1.5" aria-label={label}>
                    {steps.map((step, i) => (
                        <li key={step.title} className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => select(i)}
                                className={`chip transition-colors duration-500 ${i === active ? 'chip-blue' : i < active ? 'chip-teal' : ''}`}
                            >
                                {step.title}
                            </button>
                            {i < steps.length - 1 && <span className={`text-[12px] ${i < active ? 'text-teal' : 'text-ink/25'}`} aria-hidden="true">→</span>}
                        </li>
                    ))}
                </ol>
                <p className="text-[13.5px] leading-[1.55] text-ink/60 mt-3 min-h-[42px]" aria-live="polite">
                    {steps[active].body}
                </p>
            </div>
        )
    }

    return (
        <div ref={ref} className="flow-wrap" onMouseEnter={() => pause(true)} onMouseLeave={() => pause(false)}>
            <div className="flow-track mb-5" aria-hidden="true">
                <div className="flow-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <ol className="flow flow-cols" style={{ '--n': steps.length }} aria-label={label}>
                {steps.map((step, i) => (
                    <li key={step.title}>
                        <button
                            type="button"
                            className="flow-node w-full h-full"
                            data-active={i === active}
                            data-done={i < active}
                            aria-pressed={i === active}
                            onClick={() => select(i)}
                        >
                            <span className="flow-num">{String(i + 1).padStart(2, '0')}</span>
                            <span className="block font-display text-[17px] font-semibold tracking-[-0.02em] mt-4">{step.title}</span>
                            <span className="block text-[13.5px] leading-[1.55] text-ink/60 mt-2">{step.body}</span>
                        </button>
                    </li>
                ))}
            </ol>
        </div>
    )
}

export default FlowDiagram
