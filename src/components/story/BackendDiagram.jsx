/**
 * How the platforms we build are put together: interfaces call one secure API,
 * the API routes to business modules, the modules share an optimised database,
 * and every action is permissioned and recorded.
 */
const Row = ({ label, children }) => (
    <div className="grid sm:grid-cols-[110px_1fr] gap-3 items-center" data-reveal>
        <span className="text-[11.5px] font-bold tracking-[0.1em] uppercase text-ink/40">{label}</span>
        <div className="flex flex-wrap gap-2">{children}</div>
    </div>
)

const Down = () => (
    <div className="sm:ml-[122px] h-8 w-[2px] bg-gradient-to-b from-marine to-teal rounded relative overflow-hidden" aria-hidden="true">
        <span className="absolute left-0 w-[2px] h-3 bg-white/90 animate-[g-drop_1.6s_linear_infinite]"></span>
    </div>
)

const BackendDiagram = () => (
    <div className="glass-deep p-6 sm:p-8 grid gap-1" role="img" aria-label="Interfaces call a secure REST API, which routes to business modules backed by MySQL and PostgreSQL, with role-based access and audit trails throughout">
        <Row label="Interfaces">
            {['Customer app', 'Admin dashboard', 'Partner portal'].map((x) => <span key={x} className="chip">{x}</span>)}
        </Row>
        <Down />
        <Row label="API">
            <span className="chip chip-blue">Secure REST API · Laravel / Django / FastAPI</span>
        </Row>
        <Down />
        <Row label="Modules">
            {['Booking & sessions', 'Billing', 'CRM & ERP', 'Card issuing & processing'].map((x) => <span key={x} className="chip">{x}</span>)}
        </Row>
        <Down />
        <Row label="Data">
            <span className="chip chip-teal">Optimised MySQL · PostgreSQL</span>
        </Row>
        <div className="mt-5 pt-4 border-t border-line flex flex-wrap gap-2" data-reveal>
            <span className="chip chip-teal"><span className="dot"></span>Role-based access</span>
            <span className="chip chip-teal"><span className="dot"></span>Audit trails</span>
        </div>
    </div>
)

export default BackendDiagram
