import { Link } from 'react-router-dom'
import { SERVICE_PAGES } from '../content/seoPages'

/** A real "not found" page. The server answers unknown URLs with a 404 status and this content. */
const NotFoundPage = () => (
    <section className="relative pt-[130px] sm:pt-[160px] pb-16">
        <div className="shell">
            <div className="eyebrow">Error 404</div>
            <h1 className="display-lg mt-6 max-w-[16ch]">That page is not here.</h1>
            <p className="lede mt-6 max-w-[52ch]">The address may be mistyped or the page may have moved. Try one of these instead.</p>
            <div className="flex flex-wrap gap-3 mt-8">
                <Link to="/" className="btn-blue">Home <span className="btn-arrow">→</span></Link>
                <Link to="/projects" className="btn-glass">Projects</Link>
                <Link to="/contact" className="btn-glass">Contact</Link>
            </div>
            <ul className="flex flex-wrap gap-2 mt-10">
                {SERVICE_PAGES.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`} className="chip hover:border-marine transition-colors">{s.name}</Link></li>)}
            </ul>
        </div>
    </section>
)

export default NotFoundPage
