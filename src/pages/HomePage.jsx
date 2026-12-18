import { useRef } from 'react'
import { Link } from 'react-router-dom'
import SectionRail from '../components/SectionRail'
import Deferred from '../components/story/Deferred'
import { useStory } from '../hooks/useStory'
import SectionTitle from '../components/story/SectionTitle'
import Spotlight from '../components/story/Spotlight'
import ServiceGlyph from '../components/story/ServiceGlyph'
import ClientMarquee from '../components/story/ClientMarquee'
import PinnedProblems from '../components/story/PinnedProblems'
import ProcessTimeline from '../components/story/ProcessTimeline'
import HScroll from '../components/story/HScroll'
import { PROFILE, METRICS, CAPABILITIES, INDUSTRIES, INDUSTRY_NOTE } from '../content/company'
import { SECTOR_GROUPS } from '../content/stories'
import { SITE } from '../seo/site'

const stops = [
    { id: 'home', label: 'Who we are' },
    { id: 'problems', label: 'Problems we solve' },
    { id: 'services', label: 'Six services' },
    { id: 'industries', label: 'Industries' },
    { id: 'work', label: 'Projects' },
    { id: 'process', label: 'Process' },
    { id: 'start', label: 'Start a project' },
]

// Each service in everyday words
const PLAIN = {
    'A.01': 'Software that reads documents and makes routine decisions.',
    'A.02': 'Moving and checking large amounts of data, every day.',
    'A.03': 'The business platforms your teams work in.',
    'A.04': 'Infrastructure and releases that stay up.',
    'A.05': 'Online stores and company websites that sell.',
    'A.06': 'Our engineers, working inside your team.',
}

// The showcase. Every card links to the full story on the Projects page.
const WORK = [
    { key: 'hdfc', client: 'HDFC Life', ref: 'A.01', title: 'PAN Automation & Regulatory Verification', line: 'A regulatory process with zero room for error, run as one scheduled pipeline.', to: '/projects#client-hdfc-life' },
    { key: 'vervali', client: 'Vervali Systems', ref: 'A.01', title: 'Handwritten & Multilingual Document Extraction', line: 'Forms and marksheets in English, Hindi and Gujarati, read field by field.', to: '/projects#client-vervali-systems' },
    { key: 'heckyl', client: 'Heckyl Technologies', ref: 'A.01', title: 'Financial Conversational AI', line: 'KPI, revenue and year-on-year questions, answered from the data.', to: '/projects#client-heckyl-technologies' },
    { key: 'pari', client: 'Pentaforce', ref: 'A.01', title: 'PARI AI', line: 'Plain-language requests in English, Hinglish or Hindi become database answers and API calls.', to: '/projects#client-pentaforce' },
    { key: 'bb-analytics', client: 'BeautyBarn', ref: 'A.02', title: 'BeautyBarn Analytics', line: 'AI-written insights where rules compute every number.', to: '/projects#client-beautybarn' },
    { key: 'nu', client: 'NU Payment Technologies', ref: 'A.03', title: 'Card Issuing & Processing Platform', line: 'Gift, virtual and NCMC cards for banks, connected to the NPCI switch.', to: '/projects#client-nu-payment-technologies' },
    { key: 'sprintcart', client: 'Pentaforce', ref: 'A.03', title: 'SprintCart', line: 'A BFSI channel sales product in four modules, built by us.', to: '/projects#client-pentaforce' },
    { key: 'ritual', client: 'BeautyBarn', ref: 'A.03', title: '26 Ritual', line: 'Creators earn on the sales they drive; the storefront stays untouched.', to: '/projects#client-beautybarn' },
    { key: 'data', client: 'Data platforms', ref: 'A.02', title: 'Data Engineering', line: 'Migrations, ingestion and analytics measured in millions of records.', to: '/projects#data-platforms' },
    { key: 'crm', client: 'Six sectors', ref: 'A.03', title: 'Enterprise CRM & ERP', line: 'A multi-domain programme from real estate to pharma billing.', to: '/projects#crm-erp' },
    { key: 'web', client: '20+ live sites', ref: 'A.05', title: 'Shopify & WordPress', line: 'Storefronts and corporate sites across jewellery, food, news and manufacturing.', to: '/projects#web-commerce' },
]

const WorkCard = ({ w }) => (
    <Link to={w.to} className="card card-hover group p-5 flex flex-col w-[78vw] sm:w-[300px] min-h-[220px]">
        <div className="flex items-center justify-between gap-3">
            <span className="text-[11.5px] font-bold tracking-[0.08em] uppercase text-marine">{w.client}</span>
            <span className="grid-ref">{w.ref}</span>
        </div>
        <h3 className="font-display text-[18px] font-semibold tracking-[-0.02em] leading-[1.25] mt-3">{w.title}</h3>
        <p className="text-[13.5px] leading-[1.55] text-ink/60 mt-2 flex-1">{w.line}</p>
        <span className="text-[13px] font-bold text-marine mt-4 transition-transform duration-300 group-hover:translate-x-1">Read the story →</span>
    </Link>
)

const HomePage = () => {
    const page = useRef(null)
    useStory(page)

    return (
        <div ref={page}>
            <SectionRail stops={stops} />

            {/* 1 — Who we are */}
            <section id="home" className="relative pt-[120px] sm:pt-[150px] lg:pt-[170px] pb-10">
                <div className="shell grid lg:grid-cols-[1.3fr_.7fr] gap-10 items-center">
                    <div>
                        <div className="eyebrow animate-fade-up">Ikshvaku Solutions · Enterprise AI & Software Engineering · Est. {PROFILE.founded}</div>
                        <h1 className="display-xl mt-7 max-w-[14ch]" data-split="now">
                            We turn slow manual work into software that runs itself.
                        </h1>
                        <p className="lede mt-8 max-w-[52ch] animate-fade-up stagger-3">
                            Ikshvaku Solutions is an AI and custom software development company in Vasai West, Maharashtra.
                            Companies call us when a job is too risky, too manual or too big for their own team. A senior
                            architect designs it, builds it and keeps it running.
                        </p>
                        <div className="flex flex-wrap gap-3 mt-9 animate-fade-up stagger-4">
                            <Link to="/contact" className="btn-blue">Start a project <span className="btn-arrow">→</span></Link>
                            <a href="#problems" className="btn-glass">See what we solve</a>
                        </div>
                    </div>
                    <div className="relative">
                        <div data-core-slot className="h-[240px] lg:h-[380px]"></div>
                        {/* Floating stages of a pipeline run, around the Core */}
                        {[
                            { t: 'Document received', c: 'left-0 top-[8%]', d: '0s' },
                            { t: 'Fields validated', c: 'right-0 top-[44%]', d: '1.2s' },
                            { t: 'Return exported', c: 'left-[6%] bottom-[6%]', d: '2.4s' },
                        ].map((f) => (
                            <span key={f.t} className={`chip absolute ${f.c} shadow-[var(--shadow-1)] animate-float hidden sm:inline-flex`} style={{ animationDelay: f.d }} aria-hidden="true">
                                <span className="dot dot-live"></span>{f.t}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="shell mt-16">
                    <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-md:gap-x-6 m-stack">
                        {METRICS.headline.map((m) => (
                            <div key={m.label} className="card p-5 sm:p-6 m-row" data-reveal>
                                <dt className="text-[13px] text-ink/65 order-2">{m.label}</dt>
                                <dd className="stat-figure text-[44px] sm:text-[52px] leading-none mt-2 text-gradient"
                                    data-count={parseInt(m.value, 10)} data-suffix={m.value.replace(/^\d+/, '')}>{m.value}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-14">
                        <p className="text-center text-[12px] font-bold tracking-[0.14em] uppercase text-ink/65 mb-6">Engaged by</p>
                        <ClientMarquee />
                    </div>
                </div>
            </section>

            {/* The statement */}
            <section className="section">
                <div className="shell grid lg:grid-cols-[.55fr_1.45fr] gap-10 items-center">
                    <div data-core-slot className="h-[160px] lg:h-[300px]"></div>
                    <div>
                        <div className="eyebrow" data-reveal>01 · Who we are</div>
                        <p className="font-display text-[clamp(28px,3.6vw,50px)] font-semibold leading-[1.12] tracking-[-0.035em] mt-6" data-scrub-words>
                            {PROFILE.statement} {PROFILE.lede}
                        </p>
                        <Link to="/about" className="link-arrow mt-10" data-reveal>More about how we work →</Link>
                    </div>
                </div>
            </section>

            {/* 2 — Problems we solve (pinned) */}
            <section id="problems" className="relative py-16 lg:py-0">
                <PinnedProblems
                    header={<SectionTitle eyebrow="02 · The problems we're called for" title="Every engagement starts with something that hurts." />}
                />
            </section>

            {/* 3 — Six services */}
            <Deferred>
                <section id="services" className="section">
                    <div className="shell">
                        <SectionTitle eyebrow="03 · Six core services" title="Six lines of work. One team." lede="Everything we build sits on one of these. The Services page has the detail." />
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12 max-md:mt-6 m-stack">
                            {CAPABILITIES.map((c) => (
                                <Spotlight key={c.ref} className="card card-hover p-7 flex flex-col m-row m-svc relative" data-reveal>
                                    <Link to={`/services#${c.ref.replace('.', '-')}`} className="absolute inset-0 z-10 md:hidden" aria-label={`${c.title}: explore`}></Link>
                                    <div className="flex items-start justify-between">
                                        <ServiceGlyph refId={c.ref} />
                                        <span className="grid-ref max-md:hidden">{c.ref}</span>
                                    </div>
                                    <div className="flex flex-col flex-1 min-w-0">
                                        <h3 className="font-display text-[21px] max-md:text-[18px] font-semibold tracking-[-0.025em] mt-6 max-md:mt-0">{c.title}</h3>
                                        <p className="text-[15px] max-md:text-[14px] leading-[1.55] text-ink/70 mt-2 flex-1">{PLAIN[c.ref]}</p>
                                        <Link to={`/services#${c.ref.replace('.', '-')}`} className="link-arrow mt-6 max-md:hidden">Explore {c.title.split(' ')[0]} →</Link>
                                    </div>
                                </Spotlight>
                            ))}
                        </div>
                    </div>
                </section>
            </Deferred>

            {/* 4 — Industries */}
            <Deferred>
                <section id="industries" className="section">
                    <div className="shell">
                        <div className="grid lg:grid-cols-[1.3fr_.7fr] gap-8 items-end">
                            <SectionTitle eyebrow="04 · Industries we serve" title="Nine industries. Three kinds of risk." lede="Each sector has its own tolerance for error. The architecture changes accordingly." />
                            <div data-core-slot className="h-[140px] lg:h-[220px]"></div>
                        </div>
                        <div className="grid lg:grid-cols-3 gap-4 mt-12 max-md:mt-4 m-stack">
                            {SECTOR_GROUPS.map((g) => (
                                <div key={g.title} className="card p-7 m-row" data-reveal>
                                    <h3 className="font-display text-[22px] max-md:text-[19px] font-semibold tracking-[-0.025em]">{g.title}</h3>
                                    <p className="text-[14.5px] leading-[1.6] text-ink/60 mt-2">{g.body}</p>
                                    <ul className="mt-6 grid gap-3 max-md:flex max-md:flex-wrap max-md:gap-2 max-md:mt-4">
                                        {g.industries.map((name) => {
                                            const ind = INDUSTRIES.find((i) => i.name === name)
                                            return (
                                                <li key={name} className="pt-3 border-t border-line max-md:pt-0 max-md:border-0 m-chip">
                                                    <div className="flex items-center gap-2 font-bold text-[15px] max-md:text-[13px]"><span className="dot max-md:hidden"></span>{name}</div>
                                                    <p className="text-[13px] leading-[1.5] text-ink/65 mt-1 pl-4 max-md:hidden">{ind?.body}</p>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <blockquote className="font-display text-[clamp(22px,2.6vw,34px)] font-medium leading-[1.25] tracking-[-0.025em] max-w-[34ch] mt-16" data-reveal>
                            “{INDUSTRY_NOTE.split('. ').pop()}”
                        </blockquote>
                    </div>
                </section>
            </Deferred>

            {/* Real projects — scroll sideways through them */}
            <section id="work" className="relative">
                <div className="md:hidden section">
                    <div className="shell">
                        <SectionTitle eyebrow="05 · Real projects" title="Systems running in production." />
                        <ul className="mt-6 border-b border-line">
                            {WORK.map((w) => (
                                <li key={w.key} className="border-t border-line">
                                    <Link to={w.to} className="flex items-center justify-between gap-4 py-4">
                                        <span className="min-w-0">
                                            <span className="block text-[11.5px] font-bold tracking-[0.08em] uppercase text-teal">{w.client}</span>
                                            <span className="block font-display text-[17px] font-semibold tracking-[-0.02em] leading-[1.25] mt-0.5">{w.title}</span>
                                        </span>
                                        <span className="text-marine shrink-0" aria-hidden="true">→</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Link to="/projects" className="btn-glass w-full mt-6">All projects & client stories <span className="btn-arrow">→</span></Link>
                    </div>
                </div>
                <div className="max-md:hidden"><HScroll
                    header={
                        <div className="shell flex flex-wrap items-end justify-between gap-6">
                            <SectionTitle eyebrow="05 · Real projects" title="Systems running in production." />
                            <Link to="/projects" className="btn-glass">All projects & client stories <span className="btn-arrow">→</span></Link>
                        </div>
                    }
                >
                    {WORK.map((w) => <WorkCard key={w.key} w={w} />)}
                </HScroll></div>
            </section>

            {/* 6 — Engineering process (pinned) */}
            <section id="process" className="relative py-16 lg:py-0">
                <ProcessTimeline
                    header={
                        <div className="shell">
                            <SectionTitle eyebrow="06 · Engineering process" title="Five stages. One architect, start to finish." />
                        </div>
                    }
                />
            </section>

            {/* 7 — Start a project */}
            <section id="start" className="section">
                <div className="shell grid lg:grid-cols-[1.3fr_.7fr] gap-10 items-center">
                    <div>
                        <SectionTitle eyebrow="07 · Start a project" title="Send the problem, not the specification." lede="We will come back with an architecture." size="display-lg" />
                        <div className="flex flex-wrap gap-3 mt-10" data-reveal>
                            <Link to="/contact" className="btn-blue">Start a project <span className="btn-arrow">→</span></Link>
                            <Link to="/projects" className="btn-glass">See the work first</Link>
                        </div>
                        <p className="text-[14px] leading-[1.9] text-ink/65 mt-8" data-reveal>
                            Based in Vasai West, Maharashtra, serving {SITE.areas.slice(0, -1).join(', ')} and {SITE.areas[SITE.areas.length - 1]}.{' '}
                            See our <Link to="/services/custom-software-development" className="text-ink/75 font-semibold hover:text-marine underline-offset-4 hover:underline">custom software</Link>,{' '}
                            <Link to="/services/ai-development-automation" className="text-ink/75 font-semibold hover:text-marine underline-offset-4 hover:underline">AI automation</Link> and{' '}
                            <Link to="/services/erp-software-development" className="text-ink/75 font-semibold hover:text-marine underline-offset-4 hover:underline">ERP</Link> pages.
                        </p>
                    </div>
                    <div data-core-slot className="h-[200px] lg:h-[340px]"></div>
                </div>
            </section>
        </div>
    )
}

export default HomePage
