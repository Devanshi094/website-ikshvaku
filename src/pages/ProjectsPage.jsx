import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStory } from '../hooks/useStory'
import SectionTitle from '../components/story/SectionTitle'
import MobileFold from '../components/story/MobileFold'
import Deferred from '../components/story/Deferred'
import ClientMark from '../components/ClientMark'
import FlowDiagram from '../components/story/FlowDiagram'
import OcrDemo from '../components/story/OcrDemo'
import PariChat from '../components/story/PariChat'
import PipelineViz from '../components/story/PipelineViz'
import SupervisorTree from '../components/story/SupervisorTree'
import Frame from '../components/story/Frame'
import Spotlight from '../components/story/Spotlight'
import { CLIENTS, PROJECTS } from '../content/company'
import { CLIENT_STORIES } from '../content/clientStories'
import {
    HDFC_PIPELINE, HDFC_IMPACT, HECKYL_FLOW, NU_FLOW, QUALTRICS_FLOW, RITUAL_PATH,
    SPRINTCART_MODULES, CRM_PROGRAMME, WORDPRESS_SITES, WORDPRESS_SHOTS, SHOPIFY_STORES,
} from '../content/stories'

const BY_KEY = Object.fromEntries(CLIENTS.map((c) => [c.logoKey, c]))
const project = (title) => PROJECTS.find((p) => p.title === title)

/** Each client's story gets the visual that explains its work best. */
const StoryVisual = ({ k }) => {
    switch (k) {
        case 'hdfc-life':
            return (
                <div className="glass-deep p-6 sm:p-8">
                    <FlowDiagram steps={HDFC_PIPELINE} label="The HDFC Life pipeline" />
                    <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-6">
                        {HDFC_IMPACT.map((m) => (
                            <div key={m.label} className="card-mist p-3 sm:p-4">
                                <div className="font-display text-[13px] sm:text-[22px] font-semibold text-gradient">{m.value}</div>
                                <div className="text-[11px] sm:text-[12.5px] leading-[1.35] text-ink/65 mt-1">{m.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )
        case 'vervali-systems': return <OcrDemo />
        case 'heckyl-technologies': return <div className="glass-deep p-6 sm:p-8"><FlowDiagram steps={HECKYL_FLOW} /></div>
        case 'nu-payment-technologies': return <div className="glass-deep p-6 sm:p-8"><FlowDiagram steps={NU_FLOW} /></div>
        case 'qualtrics': return <div className="glass-deep p-6 sm:p-8"><FlowDiagram steps={QUALTRICS_FLOW} /></div>
        case 'superlabs': return <Frame shot="augmntx" alt="AugmntX home page" url="augmntx.com" caption="AugmntX, live." />
        case 'pentaforce':
            return (
                <div className="grid gap-5">
                    <div className="glass-deep p-5 sm:p-7"><PariChat /></div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        {SPRINTCART_MODULES.map((m, i) => (
                            <Spotlight key={m.name} className="card p-4" data-reveal>
                                <span className="grid-ref">0{i + 1}</span>
                                <div className="font-display text-[16px] font-semibold mt-1">{m.name}</div>
                                <p className="text-[12.5px] leading-[1.5] text-ink/65 mt-1.5">{m.body}</p>
                            </Spotlight>
                        ))}
                    </div>
                </div>
            )
        case 'beautybarn':
            return (
                <div className="grid gap-5">
                    <div className="grid grid-cols-[1.6fr_.65fr] gap-3 items-start">
                        <Frame shot="beautybarn-insights" alt="BeautyBarn Analytics AI insights anomaly feed" caption="AI insights: anomaly feed" />
                        <Frame shot="beautybarn-assistant" alt="BeautyBarn AI assistant answering from data" caption="AI assistant" parallax="-30" />
                    </div>
                    <p className="text-[12px] text-ink/65 -mt-2">Screens show illustrative sample data, as in the portfolio.</p>
                    <div className="glass-deep p-6"><div className="text-[12px] font-bold tracking-[0.1em] uppercase text-ink/65 mb-4">26 Ritual · from click to payout</div><FlowDiagram steps={RITUAL_PATH} compact interval={1800} /></div>
                    <div className="grid grid-cols-2 gap-3">
                        <Frame shot="ritual-landing" alt="26 Ritual branded landing page" url="beta.26ritual.com" />
                        <Frame shot="ritual-calculator" alt="26 Ritual earnings calculator" url="beta.26ritual.com" />
                    </div>
                </div>
            )
        default: return null
    }
}

const STORY_PARTS = [['Problem'], ['Built'], ['Result']]

const Story = ({ story, index }) => {
    const [tab, setTab] = useState(0)
    const client = BY_KEY[story.key]
    const wide = ['pentaforce', 'beautybarn', 'vervali-systems'].includes(story.key)

    return (
        <Deferred>
        <section id={`client-${story.key}`} className="section" style={{ scrollMarginTop: 96 }}>
            <div className="shell">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line" data-reveal>
                    <div className="flex items-center gap-5">
                        <ClientMark name={client.name} logoKey={client.logoKey} />
                        <div>
                            <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">{client.name}</div>
                            <div className="text-[12px] font-bold uppercase tracking-[0.1em] text-teal mt-0.5">{client.sector}</div>
                        </div>
                    </div>
                    <span className="section-index">Story {index + 1} of {CLIENT_STORIES.length}</span>
                </div>
                <div className={`grid gap-10 mt-10 ${wide ? '' : 'lg:grid-cols-[.9fr_1.1fr] items-center'}`}>
                    <div>
                        <h2 className="display-md max-w-[22ch]" data-split>{story.headline}</h2>
                        <div className="md:hidden mt-6 m-tabs" role="tablist" aria-label="Story">
                            {STORY_PARTS.map(([t], i) => (
                                <button key={t} type="button" role="tab" aria-selected={tab === i} onClick={() => setTab(i)}>{t}</button>
                            ))}
                        </div>
                        <div className={`grid gap-5 mt-8 max-md:mt-5 ${wide ? 'md:grid-cols-3' : ''}`}>
                            {[['The problem', story.problem], ['What we built', story.built], ['The result', story.result]].map(([t, b], i) => (
                                <div key={t} className={`pl-4 border-l-2 border-marine/30 ${tab === i ? '' : 'max-md:hidden'}`} data-reveal>
                                    <h3 className="text-[12px] font-bold tracking-[0.1em] uppercase text-marine max-md:hidden">{t}</h3>
                                    <p className="text-[15px] leading-[1.65] text-ink/70 mt-2 max-md:mt-0">{b}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="min-w-0" data-reveal>
                        <MobileFold><StoryVisual k={story.key} /></MobileFold>
                    </div>
                </div>
            </div>
        </section>
        </Deferred>
    )
}

const ProjectCard = ({ p }) => (
    <Spotlight className="card card-hover p-6 flex flex-col m-row" data-reveal>
        <div className="flex items-center justify-between gap-3">
            <span className="text-[12px] font-bold tracking-[0.08em] uppercase text-marine">{p.client ?? p.sector}</span>
            <span className="grid-ref">{p.grid}</span>
        </div>
        <h3 className="font-display text-[21px] font-semibold tracking-[-0.025em] leading-[1.2] mt-3">{p.title}</h3>
        <p className="text-[14.5px] leading-[1.6] text-ink/60 mt-2">{p.body}</p>
        <ul className="grid gap-1.5 mt-5 max-md:hidden">
            {p.highlights.map((h) => <li key={h} className="flex gap-2.5 text-[13.5px] text-ink/70"><span className="dot mt-[7px]"></span>{h}</li>)}
        </ul>
    </Spotlight>
)

const ProjectsPage = () => {
    const page = useRef(null)
    useStory(page)

    return (
        <div ref={page}>
            {/* Opening */}
            <section className="relative pt-[120px] sm:pt-[150px] lg:pt-[180px] pb-6">
                <div className="shell grid lg:grid-cols-[1.3fr_.7fr] gap-10 items-center">
                    <div>
                        <div className="eyebrow animate-fade-up">Projects · Case studies</div>
                        <h1 className="display-xl mt-7 max-w-[12ch]" data-split="now">Twenty systems. Nine industries.</h1>
                        <p className="lede mt-8 max-w-[52ch] animate-fade-up stagger-3">
                            Eight client stories, told one at a time — the problem, what we built and the result —
                            then the rest of the work across data, platforms and commerce.
                        </p>
                    </div>
                    <div data-core-slot className="h-[200px] lg:h-[300px]"></div>
                </div>
                <div className="shell mt-12">
                    <p className="text-[12px] font-bold tracking-[0.12em] uppercase text-ink/65 mb-4">Jump to a client</p>
                    <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 max-md:gap-x-6 max-md:gap-y-0 m-stack">
                        {CLIENT_STORIES.map((s) => (
                            <li key={s.key} data-reveal>
                                <a href={`#client-${s.key}`} className="card card-hover group h-[84px] px-5 flex items-center justify-between gap-3 m-row !py-0 !h-[68px]">
                                    <ClientMark name={BY_KEY[s.key].name} logoKey={s.key} />
                                    <span className="hidden sm:inline text-marine opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true">↓</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {CLIENT_STORIES.map((s, i) => <Story key={s.key} story={s} index={i} />)}

            {/* Data platforms */}
            <Deferred>
                <section id="data-platforms" className="section" style={{ scrollMarginTop: 96 }}>
                    <div className="shell">
                        <SectionTitle eyebrow="More work · Data engineering" title="Millions of records, moved and checked." lede="Migrations, ingestion and analytics platforms, built on configuration over code." />
                        <div className="glass-deep p-4 sm:p-6 mt-10" data-reveal><PipelineViz /></div>
                        <div className="grid lg:grid-cols-3 gap-4 mt-4 max-md:mt-6 m-stack">
                            {['GCP Cloud Composer Migration', 'ETL Automation for HR Data Ingestion', 'Finance Data Engine — Trading & Fund Analytics'].map((t) => <ProjectCard key={t} p={project(t)} />)}
                        </div>
                    </div>
                </section>
            </Deferred>

            {/* AI systems and platforms */}
            <Deferred>
                <section id="more-work" className="section" style={{ scrollMarginTop: 96 }}>
                    <div className="shell">
                        <SectionTitle eyebrow="More work · AI systems & platforms" title="Reasoning systems and the platforms around them." />
                        <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-4 mt-10">
                            <Spotlight className="card p-6 m-row" data-reveal>
                                <div className="flex items-center justify-between"><span className="text-[12px] font-bold tracking-[0.08em] uppercase text-marine">Retail · LangGraph</span><span className="grid-ref">A.01</span></div>
                                <h3 className="font-display text-[21px] font-semibold tracking-[-0.025em] mt-3">Multi-Agent System</h3>
                                <p className="text-[14.5px] leading-[1.6] text-ink/60 mt-2">{project('Multi-Agent System — LangGraph').body}</p>
                                <div className="mt-6"><SupervisorTree /></div>
                            </Spotlight>
                            <div className="grid gap-4">
                                <ProjectCard p={project('Healthcare AI Assistant')} />
                                <ProjectCard p={project('Gaming Cafe Management System')} />
                            </div>
                        </div>
                        <div className="mt-4"><ProjectCard p={project('HR Recruitment Platform')} /></div>
                    </div>
                </section>
            </Deferred>

            {/* CRM & ERP */}
            <Deferred>
                <section id="crm-erp" className="section" style={{ scrollMarginTop: 96 }}>
                    <div className="shell">
                        <SectionTitle eyebrow="More work · Enterprise CRM & ERP" title="One programme, six sectors." lede={project('Enterprise CRM & ERP Programme').body} />
                        <div className="card p-4 sm:p-8 mt-10 overflow-x-auto" data-reveal>
                            <table className="data-table min-w-[560px]">
                                <thead><tr><th>System</th><th>Domain</th><th>Scope delivered</th></tr></thead>
                                <tbody>{CRM_PROGRAMME.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody>
                            </table>
                        </div>
                    </div>
                </section>
            </Deferred>

            {/* Shopify & WordPress */}
            <Deferred>
                <section id="web-commerce" className="section" style={{ scrollMarginTop: 96 }}>
                    <div className="shell">
                        <SectionTitle eyebrow="More work · Shopify & WordPress" title="Storefronts and corporate sites, live." lede="Storefront engineering across jewellery, food, dance, wellness and music, and WordPress sites built into the theme." />
                        <h3 className="text-[12px] font-bold tracking-[0.1em] uppercase text-ink/65 mt-12" data-reveal>Shopify stores · live</h3>
                        <div className="swipe swipe-wide grid md:grid-cols-2 gap-6 mt-5">
                            {SHOPIFY_STORES.filter((s) => s.shot).map((s, i) => (
                                <div key={s.name} data-reveal>
                                    <Frame shot={s.shot} alt={`${s.name} home page`} url={s.url} parallax={i % 2 ? '-30' : undefined} />
                                    <div className="flex flex-wrap items-baseline justify-between gap-2 mt-4">
                                        <h4 className="font-display text-[19px] font-semibold">{s.name}</h4>
                                        <span className="text-[12px] font-bold tracking-[0.08em] uppercase text-teal">{s.sector}</span>
                                    </div>
                                    <ul className="flex flex-wrap gap-2 mt-3">{s.scope.map((x) => <li key={x} className="chip">{x}</li>)}</ul>
                                </div>
                            ))}
                        </div>
                        <div className="grid md:grid-cols-2 gap-4 mt-6 m-stack">
                            {SHOPIFY_STORES.filter((s) => !s.shot).map((s) => (
                                <div key={s.name} className="card-mist p-5 m-row" data-reveal>
                                    <h4 className="font-display text-[17px] font-semibold">{s.name}</h4>
                                    <div className="text-[12px] font-bold tracking-[0.08em] uppercase text-teal mt-1">{s.sector}</div>
                                    <p className="text-[13.5px] text-ink/60 mt-2">{s.scope.join(' · ')}</p>
                                </div>
                            ))}
                        </div>

                        <h3 className="text-[12px] font-bold tracking-[0.1em] uppercase text-ink/65 mt-16" data-reveal>WordPress sites · live</h3>
                        <div className="swipe swipe-wide grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
                            {WORDPRESS_SHOTS.map((w, i) => {
                                const row = WORDPRESS_SITES.find((r) => r[0] === w.name)
                                return (
                                    <div key={w.name} data-reveal>
                                        <Frame shot={w.shot} alt={`${w.name} home page`} url={w.url} parallax={i % 2 ? '-24' : undefined} />
                                        <h4 className="font-display text-[17px] font-semibold mt-4">{w.name}</h4>
                                        <div className="text-[12px] font-bold tracking-[0.08em] uppercase text-teal mt-1">{row?.[1]}</div>
                                        <p className="text-[13px] leading-[1.55] text-ink/60 mt-2">{row?.[2]}</p>
                                    </div>
                                )
                            })}
                        </div>
                        <div className="card p-4 sm:p-8 mt-8 overflow-x-auto" data-reveal>
                            <div className="text-[12px] font-bold tracking-[0.1em] uppercase text-ink/65 mb-4">All WordPress corporate & industry sites</div>
                            <table className="data-table min-w-[620px]">
                                <thead><tr><th>Property</th><th>Sector</th><th>Scope</th></tr></thead>
                                <tbody>{WORDPRESS_SITES.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody>
                            </table>
                        </div>
                    </div>
                </section>
            </Deferred>

            <section className="section-tight">
                <div className="shell">
                    <div className="card p-8 sm:p-10 flex flex-wrap gap-6 items-center justify-between" data-reveal>
                        <div>
                            <h2 className="display-sm text-[28px]">Your system could be the next story.</h2>
                            <p className="body mt-2">Send the problem, not the specification. We will come back with an architecture.</p>
                        </div>
                        <Link to="/contact" className="btn-blue">Start a project <span className="btn-arrow">→</span></Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ProjectsPage
