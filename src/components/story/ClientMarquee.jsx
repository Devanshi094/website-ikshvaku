import { Link } from 'react-router-dom'
import { CLIENTS } from '../../content/company'
import ClientMark from '../ClientMark'

/** The client logos on a slow loop. Each links to that client's story. */
const ClientMarquee = () => (
    <div className="marquee" aria-label="Clients">
        <div className="marquee-track py-2">
            {[0, 1].map((copy) =>
                CLIENTS.map((c) => (
                    <Link
                        key={`${copy}-${c.ref}`}
                        to={`/projects#client-${c.logoKey}`}
                        className="group flex items-center"
                        aria-hidden={copy === 1 || undefined}
                        tabIndex={copy === 1 ? -1 : undefined}
                        aria-label={copy === 0 ? `${c.name}: read the story` : undefined}
                    >
                        <ClientMark name={c.name} logoKey={c.logoKey} />
                    </Link>
                ))
            )}
        </div>
    </div>
)

export default ClientMarquee
