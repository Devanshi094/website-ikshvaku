import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useStory } from '../hooks/useStory'
import Breadcrumbs from '../components/seo/Breadcrumbs'
import Faq from '../components/seo/Faq'
import Frame from '../components/story/Frame'
import Spotlight from '../components/story/Spotlight'
import { SERVICE_PAGES, serviceBySlug } from '../content/seoPages'
import { SITE } from '../seo/site'
import { getRoute } from '../seo/routes'

/** One dedicated page per service, driven by src/content/seoPages.js. */
const ServiceLandingPage = ({ slug }) => {
    const page = useRef(null)
    useStory(page, [slug])
    const s = serviceBySlug(slug)
    const route = getRoute(`/services/${slug}`)

    return (
        <div ref={page}>
            <section className="relative pt-[120px] sm:pt-[150px] lg:pt-[170px] pb-10">
                <div className="shell grid lg:grid-cols-[1.3fr_.7fr] gap-10 items-center">
                    <div>
                        <Breadcrumbs trail={route.trail} />
                        <div className="eyebrow">Service · {s.name}</div>
                        <h1 className="display-lg mt-6 max-w-[20ch]" data-split="now">{s.h1}</h1>
                        {s.intro.map((p) => (
                            <p key={p.slice(0, 24)} className="lede mt-6 max-w-[60ch]">{p}</p>
                        ))}
                        <div className="flex flex-wrap gap-3 mt-9">
                            <Link to="/contact" className="btn-blue">Start a project <span className="btn-arrow">→</span></Link>
                            <Link to="/projects" className="btn-glass">See related work</Link>
                        </div>
                    </div>
                    <div data-core-slot className="h-[220px] lg:h-[340px]"></div>
                </div>
            </section>

            <section className="section">
                <div className="shell">
                    <div className="eyebrow" data-reveal>What we build</div>
                    <h2 className="display-md mt-5 max-w-[22ch]" data-split>What {s.name.toLowerCase()} covers</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10 max-md:mt-6 m-stack">
                        {s.builds.map((b, i) => (
                            <Spotlight key={b.title} className="card card-hover p-7 m-row" data-reveal>
                                <span className="grid-ref">{String(i + 1).padStart(2, '0')}</span>
                                <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] mt-3">{b.title}</h3>
                                <p className="text-[14.5px] leading-[1.65] text-ink/65 mt-2">{b.body}</p>
                            </Spotlight>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-2 mt-8" data-reveal>
                        {s.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                    </div>
                </div>
            </section>

            {s.stores && (
                <section className="section pt-0">
                    <div className="shell">
                        <div className="eyebrow" data-reveal>Live stores</div>
                        <h2 className="display-md mt-5 max-w-[22ch]" data-split>Stores we have built</h2>
                        <div className="swipe swipe-wide grid sm:grid-cols-2 gap-6 mt-10 max-md:mt-6">
                            {s.stores.map((st) => (
                                <div key={st.name} data-reveal>
                                    <Frame shot={st.shot} alt={`${st.name} Shopify store home page`} url={st.url} />
                                    <div className="flex flex-wrap items-baseline justify-between gap-2 mt-4">
                                        <h3 className="font-display text-[19px] font-semibold">{st.name}</h3>
                                        <span className="text-[12px] font-bold tracking-[0.08em] uppercase text-teal">{st.sector}</span>
                                    </div>
                                    <p className="text-[14px] leading-[1.6] text-ink/60 mt-2">{st.scope}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="section pt-0">
                <div className="shell">
                    <div className="eyebrow" data-reveal>Proof from our portfolio</div>
                    <h2 className="display-md mt-5 max-w-[22ch]" data-split>Where we have done this</h2>
                    <div className="grid md:grid-cols-2 gap-4 mt-10 max-md:mt-6 m-stack">
                        {s.evidence.map((e) => (
                            <Link key={e.title} to={e.to} className="card card-hover group p-6 m-row block" data-reveal>
                                <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em]">{e.title}</h3>
                                <p className="text-[14.5px] leading-[1.6] text-ink/62 mt-2">{e.body}</p>
                                <span className="link-arrow mt-4 text-[13px]">Read more →</span>
                            </Link>
                        ))}
                    </div>
                    {s.scoping && (
                        <div className="card-mist p-6 mt-4 m-row" data-reveal>
                            <h3 className="font-display text-[18px] font-semibold">Modules we can scope for your process</h3>
                            <p className="text-[14px] text-ink/60 mt-1">These are options we discuss once we understand your workflow, not a fixed package.</p>
                            <ul className="flex flex-wrap gap-2 mt-4">{s.scoping.map((x) => <li key={x} className="chip">{x}</li>)}</ul>
                        </div>
                    )}
                </div>
            </section>

            <section className="section pt-0">
                <div className="shell grid lg:grid-cols-[.8fr_1.2fr] gap-12">
                    <div>
                        <div className="eyebrow" data-reveal>Who it is for</div>
                        <h2 className="display-md mt-5 max-w-[16ch]" data-split>A good fit if</h2>
                        <ul className="grid gap-3 mt-8">
                            {s.audience.map((a) => (
                                <li key={a} className="flex gap-3 text-[15px] leading-[1.55] text-ink/75" data-reveal><span className="mark-bar !h-[14px] mt-[5px]"></span>{a}</li>
                            ))}
                        </ul>
                    </div>
                    <Faq faqs={s.faqs} />
                </div>
            </section>

            <section className="section pt-0">
                <div className="shell">
                    <div className="grid md:grid-cols-2 gap-10">
                        <div data-reveal>
                            <h2 className="font-display text-[24px] font-semibold tracking-[-0.025em]">Related services</h2>
                            <ul className="mt-5 border-b border-line">
                                {s.related.map((slugR) => {
                                    const r = serviceBySlug(slugR)
                                    return (
                                        <li key={slugR} className="border-t border-line">
                                            <Link to={`/services/${slugR}`} className="flex items-center justify-between gap-4 py-4 hover:text-marine transition-colors">
                                                <span><span className="block font-bold">{r.name}</span><span className="block text-[13.5px] text-ink/65 mt-0.5">{r.short}</span></span>
                                                <span aria-hidden="true">→</span>
                                            </Link>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                        <div data-reveal>
                            <h2 className="font-display text-[24px] font-semibold tracking-[-0.025em]">Where we work</h2>
                            <p className="body mt-5 max-w-[46ch]">Our office is in Vasai West, Maharashtra. We work with businesses in {SITE.areas.slice(0, -1).join(', ')} and {SITE.areas[SITE.areas.length - 1]}, and with clients across India and abroad.</p>
                            <Link to="/contact" className="link-arrow mt-5">Talk to us →</Link>
                        </div>
                    </div>
                    <div className="card p-8 sm:p-10 mt-12 flex flex-wrap gap-6 items-center justify-between" data-reveal>
                        <div>
                            <h2 className="display-sm text-[26px]">Tell us what you need built.</h2>
                            <p className="body mt-2 max-w-[52ch]">Send the problem, not the specification. A senior architect replies with an architecture.</p>
                        </div>
                        <Link to="/contact" className="btn-blue">Start a project <span className="btn-arrow">→</span></Link>
                    </div>
                    <p className="text-[12.5px] text-ink/65 mt-6">{SERVICE_PAGES.length} service areas · Based in Vasai West, Maharashtra</p>
                </div>
            </section>
        </div>
    )
}

export default ServiceLandingPage
