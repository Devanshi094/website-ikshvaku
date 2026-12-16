/** A small moving diagram for each line of work: what that work does, in one motion. */
const G = {
    'A.01': ( // a document being read
        <g fill="none" stroke="#2353FF" strokeWidth="2" strokeLinecap="round">
            <rect x="7" y="3" width="20" height="28" rx="3" />
            <path d="M12 11h10M12 16h10M12 21h6" stroke="#9FB1FF" />
            <path className="g-scan" d="M3 17h28" stroke="#0FA899" />
        </g>
    ),
    'A.02': ( // records flowing into a store
        <g fill="none" strokeWidth="2" strokeLinecap="round">
            <path d="M2 17h18" stroke="#D3DAE7" />
            <circle className="g-flow" cx="11" cy="17" r="3" fill="#2353FF" stroke="none" />
            <ellipse cx="27" cy="9" rx="6" ry="3" stroke="#0FA899" />
            <path d="M21 9v16c0 1.7 2.7 3 6 3s6-1.3 6-3V9" stroke="#0FA899" />
        </g>
    ),
    'A.03': ( // modules on a platform
        <g fill="none" stroke="#2353FF" strokeWidth="2">
            <rect x="3" y="3" width="12" height="12" rx="3" />
            <rect className="g-pulse" x="19" y="3" width="12" height="12" rx="3" fill="#DDE5FF" />
            <rect x="3" y="19" width="12" height="12" rx="3" />
            <rect x="19" y="19" width="12" height="12" rx="3" stroke="#0FA899" />
        </g>
    ),
    'A.04': ( // a release going up to the cloud
        <g fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 24a6 6 0 0 1 1-12 8 8 0 0 1 15 2 5 5 0 0 1 0 10" stroke="#2353FF" />
            <g className="g-rise"><path d="M17 30V18M13 22l4-4 4 4" stroke="#0FA899" /></g>
        </g>
    ),
    'A.05': ( // a storefront bag
        <g fill="none" stroke="#2353FF" strokeWidth="2" strokeLinecap="round">
            <path d="M6 11h22l-2 19H8z" />
            <path d="M12 11V8a5 5 0 0 1 10 0v3" stroke="#0FA899" />
            <circle className="g-pulse" cx="17" cy="20" r="3" fill="#0FA899" stroke="none" />
        </g>
    ),
    'A.06': ( // an engineer joining a team
        <g fill="none" strokeWidth="2">
            <circle cx="10" cy="12" r="4" stroke="#2353FF" />
            <circle cx="24" cy="12" r="4" stroke="#2353FF" />
            <path d="M3 28c1-5 4-7 7-7s6 2 7 7M17 28c1-5 4-7 7-7s6 2 7 7" stroke="#9FB1FF" />
            <circle className="g-pulse" cx="17" cy="5" r="3" fill="#0FA899" stroke="none" />
        </g>
    ),
}

const ServiceGlyph = ({ refId }) => (
    <span className="glyph" aria-hidden="true">
        <svg viewBox="0 0 34 34">{G[refId]}</svg>
    </span>
)

export default ServiceGlyph
