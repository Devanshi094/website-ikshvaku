import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useStory } from '../hooks/useStory'
import SectionTitle from '../components/story/SectionTitle'
import ServiceGlyph from '../components/story/ServiceGlyph'
import FlowDiagram from '../components/story/FlowDiagram'
import PipelineViz from '../components/story/PipelineViz'
import BackendDiagram from '../components/story/BackendDiagram'
import Frame from '../components/story/Frame'
import Spotlight from '../components/story/Spotlight'
import FoldList from '../components/story/FoldList'
import MobileFold from '../components/story/MobileFold'
import Deferred from '../components/story/Deferred'
import { CAPABILITIES, AUGMENTATION_ROLES, AUGMENTATION_PROCESS, ENGAGEMENT } from '../content/company'
import { SERVICE_PAGES } from '../content/seoPages'
import { WHAT_DOES_NOT_CHANGE } from '../content/stories'

const AI_FLOW = [
    { title: 'Input', body: 'Documents and data that people used to handle by hand.' },
    { title: 'Read', body: 'OCR for printed and handwritten documents; NLP pipelines and intent routing.' },
    { title: 'Retrieve', body: 'LLM integrations, RAG and vector search bring in the right context.' },
    { title: 'Decide', body: 'Rules and supervised multi-agent systems decide what happens next.' },
    { title: 'Act', body: 'Structured output, compliance filings and API calls — with logs.' },
]

const CLOUD_FLOW = [
    { title: 'Commit', body: 'Code lands in the repository.' },
    { title: 'CI/CD', body: 'Pipelines test and release automatically.' },
    { title: 'Containerise', body: 'Docker images built and versioned.' },
    { title: 'Deploy', body: 'To AWS, Azure or GCP.' },
    { title: 'Serve', body: 'Nginx and Gunicorn in production; Airflow for schedules.' },
    { title: 'Monitor', body: 'Monitoring, logging and cost optimisation.' },
]

const Visual = ({ refId }) => {
    switch (refId) {
        case 'A.01': return <div className="glass-deep p-6 sm:p-8"><FlowDiagram steps={AI_FLOW} label="How an AI system handles work" /></div>
        case 'A.02': return <div className="glass-deep p-4 sm:p-6"><PipelineViz /></div>
        case 'A.03': return <BackendDiagram />
        case 'A.04': return <div className="glass-deep p-6 sm:p-8"><FlowDiagram steps={CLOUD_FLOW} interval={1900} label="Release pipeline" /></div>
        case 'A.05': return (
            <div className="relative pb-10 sm:pb-16">
                <Frame shot="site-justlove" alt="Just Love Fine Jewellery storefront" url="justlovefinejewellery.com" />
                <Frame shot="site-ittusa" alt="ITTUSA storefront" url="ittusa.in" className="absolute w-[62%] right-[-4%] bottom-0 hidden sm:block" parallax="-50" />
            </div>
        )
        case 'A.06': return <div className="glass-deep p-6 sm:p-8"><FlowDiagram steps={AUGMENTATION_PROCESS} label="How augmentation runs" /></div>
        default: return null
    }
}

const ServicesPage = () => {
    const page = useRef(null)
    useStory(page)

    return (
        <div ref={page}>
            {/* Opening */}
            <section className="relative pt-[120px] sm:pt-[150px] lg:pt-[180px] pb-10">
                <div className="shell grid lg:grid-cols-[1.3fr_.7fr] gap-10 items-center">
                    <div>
                        <div className="eyebrow animate-fade-up">Services · Six core lines of work</div>
                        <h1 className="display-xl mt-7 max-w-[13ch]" data-split="now">Six lines of work, engineered end to end.</h1>
                        <p className="lede mt-8 max-w-[52ch] animate-fade-up stagger-3">
                            AI, data, backend, cloud, commerce and staff augmentation from one team — each led by a
                            senior architect from the first decision to the system running in production.
                        </p>
                    </div>
                    <div data-core-slot className="h-[200px] lg:h-[320px]"></div>
                </div>
                <nav className="shell mt-12" aria-label="Services">
                    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                        {CAPABILITIES.map((c) => (
                            <li key={c.ref} data-reveal>
                                <a href={`#${c.ref.replace('.', '-')}`} className="card card-hover p-4 flex flex-col gap-3 h-full">
                                    <ServiceGlyph refId={c.ref} />
                                    <span className="grid-ref">{c.ref}</span>
                                    <span className="text-[14px] font-bold leading-[1.3]">{c.title}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </section>

            {/* The dedicated page for each service */}
            <section className="section-tight">
                <div className="shell">
                    <div className="eyebrow" data-reveal>Service pages</div>
                    <h2 className="display-md mt-5 max-w-[22ch]" data-split>Go deeper on what you need.</h2>
                    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10 max-md:mt-6 m-stack">
                        {SERVICE_PAGES.map((p) => (
                            <li key={p.slug} className="card card-hover p-6 m-row" data-reveal>
                                <Link to={`/services/${p.slug}`} className="block">
                                    <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em]">{p.name}</h3>
                                    <p className="text-[14px] leading-[1.55] text-ink/62 mt-2">{p.short}</p>
                                    <span className="link-arrow mt-4 text-[13px]">Read more →</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Each line of work, with its own diagram */}
            {CAPABILITIES.map((c, i) => (
                <Deferred key={c.ref}>
                <section id={c.ref.replace('.', '-')} className="section" style={{ scrollMarginTop: 96 }}>
                    <div className={`shell grid lg:grid-cols-2 gap-12 items-center`}>
                        <div className={`min-w-0 ${i % 2 ? 'lg:order-2' : ''}`}>
                            <div className="flex items-center gap-4" data-reveal>
                                <ServiceGlyph refId={c.ref} />
                                <span className="grid-ref">{c.ref}</span>
                            </div>
                            <h2 className="display-md mt-6 max-w-[16ch]" data-split>{c.title}</h2>
                            <p className="lede mt-5 max-w-[46ch]" data-reveal>{c.summary}</p>
                            <FoldList items={c.items} className="mt-8" />
                            <div className="card-mist p-5 mt-8 m-row" data-reveal>
                                <div className="text-[11.5px] font-bold tracking-[0.1em] uppercase text-ink/65">Examples from this service</div>
                                <p className="text-[14px] leading-[1.6] text-ink/70 mt-2">{c.reference}</p>
                            </div>
                        </div>
                        <div className="min-w-0" data-reveal><MobileFold><Visual refId={c.ref} /></MobileFold></div>
                    </div>
                </section>
                </Deferred>
            ))}

            {/* Staff augmentation detail */}
            <section className="section">
                <div className="shell">
                    <SectionTitle eyebrow="A.06 · Roles on offer" title="Engineers on your team, not beside it." lede="Dedicated engineers who join your own team and tools, on project-based or long-term engagement." />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12 max-md:mt-6 m-stack">
                        {AUGMENTATION_ROLES.map((r) => (
                            <Spotlight key={r.num} className="card card-hover p-6 m-row" data-reveal>
                                <span className="grid-ref">{r.num}</span>
                                <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] mt-3">{r.title}</h3>
                                <div className="text-[12px] font-bold tracking-[0.08em] uppercase text-marine mt-1.5">{r.stack}</div>
                                <p className="text-[14px] leading-[1.6] text-ink/60 mt-3 max-md:hidden">{r.body}</p>
                            </Spotlight>
                        ))}
                    </div>
                    <div className="grid md:grid-cols-3 gap-4 mt-4 max-md:mt-8 m-stack">
                        {WHAT_DOES_NOT_CHANGE.map((w) => (
                            <div key={w.title} className="card-mist p-6 m-row" data-reveal>
                                <h3 className="font-display text-[18px] font-semibold">{w.title}</h3>
                                <p className="text-[14px] leading-[1.6] text-ink/60 mt-2">{w.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How we are engaged */}
            <section className="section">
                <div className="shell">
                    <SectionTitle eyebrow="Engagement" title="How we are engaged." lede="Three ways in, all run with the same architectural discipline." />
                    <div className="grid lg:grid-cols-3 gap-4 mt-12 max-md:mt-6 m-stack">
                        {ENGAGEMENT.map((e) => (
                            <Spotlight key={e.ref} className="card card-hover p-7 m-row" data-reveal>
                                <span className="grid-ref">{e.ref}</span>
                                <h3 className="font-display text-[22px] font-semibold tracking-[-0.025em] mt-3">{e.title}</h3>
                                <p className="text-[14.5px] leading-[1.6] text-ink/60 mt-2">{e.summary}</p>
                                <ul className="mt-5 grid gap-2 max-md:hidden">
                                    {e.items.map((it) => <li key={it} className="flex gap-2.5 text-[14px] text-ink/70"><span className="dot mt-[7px]"></span>{it}</li>)}
                                </ul>
                            </Spotlight>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-3 mt-10" data-reveal>
                        <Link to="/contact" className="btn-blue">Start a project <span className="btn-arrow">→</span></Link>
                        <Link to="/projects" className="btn-glass">See the work</Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ServicesPage
