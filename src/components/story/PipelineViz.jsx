import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, reduceMotion } from '../../lib/motion'

// Sources, the pipeline and where the data lands — from the portfolio's data engineering work
const SOURCES = [
    { y: 70, label: 'Vendor XML files', sub: 'thousands a day' },
    { y: 180, label: 'Daily file dumps', sub: 'detected by GCS sensors' },
    { y: 290, label: 'HR records', sub: 'varied formats' },
]
const STORES = [
    { y: 70, label: 'BigQuery', sub: 'dependency chains' },
    { y: 180, label: 'Postgres + OrientDB', sub: 'graph traversal' },
    { y: 290, label: 'Anomaly alerts', sub: 'threshold breaches' },
]

const Node = ({ x, y, label, sub, w = 190, accent }) => (
    <g>
        <rect x={x} y={y - 30} width={w} height="60" rx="14" fill="#fff" stroke={accent ? '#2353FF' : '#D3DAE7'} strokeWidth={accent ? 1.5 : 1} />
        <text x={x + 16} y={y - 4} fontSize="14" fontWeight="700" fill="#0B1020" fontFamily="Manrope">{label}</text>
        <text x={x + 16} y={y + 15} fontSize="11.5" fill="#6A7287" fontFamily="Manrope">{sub}</text>
    </g>
)

/** Records flow from their sources through the orchestrated pipeline into storage and alerts. */
const PipelineViz = () => {
    const root = useRef(null)

    useGSAP(
        () => {
            if (reduceMotion()) return
            const tl = gsap.timeline({ repeat: -1, paused: true })
            root.current.querySelectorAll('.pkt').forEach((dot, i) => {
                const path = root.current.querySelector(`#${dot.dataset.path}`)
                tl.fromTo(
                    dot,
                    { opacity: 0 },
                    {
                        opacity: 1,
                        duration: 1.6,
                        ease: 'none',
                        motionPath: { path, align: path, alignOrigin: [0.5, 0.5] },
                    },
                    (i % 6) * 0.45
                )
                tl.to(dot, { opacity: 0, duration: 0.2 }, '>-0.2')
            })
            // Only spend frames on it while it can be seen
            ScrollTrigger.create({
                trigger: root.current,
                start: 'top 90%',
                end: 'bottom 10%',
                onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
            })
        },
        { scope: root }
    )

    const inPaths = SOURCES.map((s) => `M220 ${s.y} C 290 ${s.y}, 300 180, 360 180`)
    const outPaths = STORES.map((s) => `M560 180 C 620 180, 630 ${s.y}, 690 ${s.y}`)

    return (
        <div ref={root} className="overflow-x-auto" data-draw-scope>
            <svg viewBox="0 0 900 360" className="min-w-[680px] w-full" role="img" aria-label="Data pipeline: sources flow through orchestrated ETL into BigQuery, Postgres and OrientDB, and anomaly alerts">
                {[...inPaths, ...outPaths].map((d, i) => (
                    <g key={d}>
                        <path d={d} fill="none" stroke="#E6EAF2" strokeWidth="2" />
                        <path id={`pp-${i}`} d={d} fill="none" stroke="url(#pg)" strokeWidth="2" data-draw />
                    </g>
                ))}
                <defs>
                    <linearGradient id="pg" x1="0" x2="1"><stop offset="0" stopColor="#2353FF" /><stop offset="1" stopColor="#0FA899" /></linearGradient>
                </defs>
                {SOURCES.map((s) => <Node key={s.label} x={30} y={s.y} {...s} />)}
                <g>
                    <rect x="360" y="110" width="200" height="140" rx="18" fill="#EDF1FF" stroke="#2353FF" strokeWidth="1.5" />
                    <text x="380" y="146" fontSize="11" fontWeight="700" letterSpacing="1.2" fill="#2353FF" fontFamily="Manrope">ORCHESTRATION</text>
                    <text x="380" y="172" fontSize="16" fontWeight="700" fill="#0B1020" fontFamily="Space Grotesk">Airflow DAGs · ETL</text>
                    <text x="380" y="196" fontSize="11.5" fill="#3A4256" fontFamily="Manrope">Configurable schema mapping</text>
                    <text x="380" y="214" fontSize="11.5" fill="#3A4256" fontFamily="Manrope">Validation of structure and</text>
                    <text x="380" y="230" fontSize="11.5" fill="#3A4256" fontFamily="Manrope">parent-child relationships</text>
                </g>
                {STORES.map((s, i) => <Node key={s.label} x={690} y={s.y} {...s} w={190} accent={i === 2} />)}
                {[...inPaths, ...outPaths].map((d, i) => (
                    <circle key={`dot-${d}`} className="pkt" data-path={`pp-${i}`} r="5" fill={i < 3 ? '#2353FF' : '#0FA899'} opacity="0" />
                ))}
            </svg>
        </div>
    )
}

export default PipelineViz
