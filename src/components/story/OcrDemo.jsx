import { motion as Motion } from 'motion/react'
import { useCycle } from '../../hooks/useCycle'
import { EXTRACTION_PATH } from '../../content/stories'

// Sample form fields for the illustration. Not client data.
const FIELDS = [
    { y: 128, label: 'Student name', key: 'student_name', value: '"A. Sharma"', ink: 'M150 150c12-14 22 6 34-6s18 10 30-2 20 8 34-4 16 6 28 0' },
    { y: 190, label: 'Subject', key: 'subject', value: '"Mathematics"', ink: 'M150 212c10-12 20 8 32-4s16 8 28-4 22 8 34-2' },
    { y: 252, label: 'Marks', key: 'marks', value: '78', ink: 'M150 274c8-14 16 4 22-4s14 10 20 0' },
    { y: 314, label: 'Language', key: 'language', value: '"Hindi"', ink: 'M150 336c10-12 18 6 28-4s20 8 30-2 12 4 20 0' },
]

/**
 * Document intelligence as it happens: a scanned form is read, checked and
 * emitted as structured data. Plays on its own; the stages can be chosen.
 */
const OcrDemo = () => {
    const { ref, active, select, pause } = useCycle(EXTRACTION_PATH.length, 2600)
    const read = active >= 1
    const checked = active >= 2
    const out = active >= 3

    return (
        <div ref={ref} onMouseEnter={() => pause(true)} onMouseLeave={() => pause(false)} className="glass-deep p-5 sm:p-8">
            <div className="grid lg:grid-cols-[1fr_1fr] gap-6 items-stretch">
                {/* The document */}
                <div className="relative card-mist p-4 overflow-hidden min-h-[340px] flex items-center justify-center">
                    <Motion.svg
                        viewBox="0 0 360 400"
                        className="w-full max-w-[360px]"
                        initial={false}
                        animate={{ rotate: active === 0 ? -3 : 0, scale: active === 0 ? 0.96 : 1 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        role="img"
                        aria-label="Illustration of a handwritten form being read field by field"
                    >
                        <rect x="20" y="16" width="320" height="368" rx="14" fill="#fff" stroke="#D3DAE7" />
                        <rect x="44" y="40" width="150" height="10" rx="5" fill="#0B1020" opacity=".8" />
                        <rect x="44" y="60" width="220" height="7" rx="3.5" fill="#D3DAE7" />
                        <rect x="44" y="76" width="180" height="7" rx="3.5" fill="#E6EAF2" />
                        {FIELDS.map((f, i) => (
                            <g key={f.key}>
                                <text x="44" y={f.y + 26} fontSize="11" fill="#6A7287" fontFamily="Manrope">{f.label}</text>
                                <line x1="146" x2="316" y1={f.y + 32} y2={f.y + 32} stroke="#E6EAF2" />
                                <path d={f.ink} fill="none" stroke="#24304F" strokeWidth="2" strokeLinecap="round" />
                                <Motion.rect
                                    x="140" y={f.y + 4} width="182" height="38" rx="8" fill="none" strokeWidth="2"
                                    initial={false}
                                    animate={{ opacity: read ? 1 : 0, stroke: checked ? '#0FA899' : '#2353FF' }}
                                    transition={{ delay: read && !checked ? i * 0.18 : 0, duration: 0.45 }}
                                />
                                <Motion.g initial={false} animate={{ opacity: checked ? 1 : 0, scale: checked ? 1 : 0.6 }} transition={{ delay: checked ? i * 0.15 : 0 }} style={{ transformOrigin: `330px ${f.y + 23}px` }}>
                                    <circle cx="330" cy={f.y + 23} r="9" fill="#0FA899" />
                                    <path d={`M325.5 ${f.y + 23}l3 3 6-6`} stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
                                </Motion.g>
                            </g>
                        ))}
                    </Motion.svg>
                    {active === 1 && <div className="scanline" style={{ '--scan-to': '280px' }} aria-hidden="true"></div>}
                    <span className="absolute left-4 top-4 chip">{active === 0 ? 'Scan received' : active === 1 ? 'Reading fields' : active === 2 ? 'Checking structure' : 'Done'}</span>
                </div>

                {/* The output */}
                <div className="flex flex-col">
                    <div className="flex items-center justify-between">
                        <span className="text-[12px] font-bold tracking-[0.1em] uppercase text-ink/45">Structured output</span>
                        <span className={`chip ${out ? 'chip-teal' : ''}`}>{out ? 'JSON / Excel' : 'Waiting'}</span>
                    </div>
                    <pre className="code mt-3 flex-1" aria-live="polite">
                        {'{\n'}
                        {FIELDS.map((f, i) => (
                            <Motion.span key={f.key} initial={false} animate={{ opacity: out ? 1 : 0.18 }} transition={{ delay: out ? i * 0.15 : 0 }} style={{ display: 'block' }}>
                                {'  '}<span className="k">"{f.key}"</span>: <span className="s">{out ? f.value : '…'}</span>{i < FIELDS.length - 1 ? ',' : ''}
                            </Motion.span>
                        ))}
                        {'}'}
                    </pre>
                    <ol className="grid grid-cols-2 gap-2 mt-4">
                        {EXTRACTION_PATH.map((step, i) => (
                            <li key={step.title}>
                                <button type="button" onClick={() => select(i)} aria-pressed={i === active}
                                    className={`w-full text-left rounded-xl border px-3 py-2.5 transition-all duration-500 ${i === active ? 'border-marine/50 bg-[#EDF1FF]' : 'border-line bg-white'}`}>
                                    <span className="grid-ref">{String(i + 1).padStart(2, '0')}</span>
                                    <span className="block text-[13.5px] font-bold mt-0.5">{step.title}</span>
                                </button>
                            </li>
                        ))}
                    </ol>
                    <p className="text-[13.5px] leading-[1.55] text-ink/60 mt-3 min-h-[42px]">{EXTRACTION_PATH[active].body}</p>
                </div>
            </div>
            <p className="text-[12px] text-ink/45 mt-4">Illustration of the extraction path with sample values — not client data.</p>
        </div>
    )
}

export default OcrDemo
