import { Link } from 'react-router-dom'

/** Visible breadcrumb trail. The matching JSON-LD is generated from the same trail in src/seo/routes.js. */
const Breadcrumbs = ({ trail }) => {
    if (!trail || trail.length < 2) return null
    return (
        <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-ink/65">
                {trail.map((item, i) => {
                    const last = i === trail.length - 1
                    return (
                        <li key={item.path} className="flex items-center gap-2 min-w-0">
                            {last ? (
                                <span aria-current="page" className="text-ink/80 font-semibold truncate max-w-[60vw]">{item.name}</span>
                            ) : (
                                <Link to={item.path} className="hover:text-marine transition-colors">{item.name}</Link>
                            )}
                            {!last && <span aria-hidden="true">/</span>}
                        </li>
                    )
                })}
            </ol>
        </nav>
    )
}

export default Breadcrumbs
