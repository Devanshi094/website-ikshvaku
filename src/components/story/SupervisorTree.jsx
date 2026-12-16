import { MULTI_AGENT } from '../../content/stories'

/** The multi-agent system: a supervisor orchestrating specialised agents. */
const SupervisorTree = () => (
    <div data-draw-scope>
        <div className="chip chip-blue !rounded-xl !px-4 !py-3">Supervisor agent</div>
        <div className="relative ml-6 mt-2 pl-6">
            <svg className="absolute left-0 top-0 h-full w-[2px]" viewBox="0 0 2 100" preserveAspectRatio="none" aria-hidden="true">
                <line x1="1" y1="0" x2="1" y2="92" stroke="#2353FF" strokeWidth="2" data-draw />
            </svg>
            <ul className="grid gap-2">
                {MULTI_AGENT.map((a) => (
                    <li key={a} className="relative" data-reveal>
                        <span className="absolute -left-6 top-1/2 w-5 h-[2px] bg-marine/40" aria-hidden="true"></span>
                        <span className="chip !rounded-xl !px-4 !py-2.5 w-full">{a}</span>
                    </li>
                ))}
            </ul>
        </div>
    </div>
)

export default SupervisorTree
