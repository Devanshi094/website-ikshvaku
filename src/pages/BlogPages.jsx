import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useStory } from '../hooks/useStory'
import Breadcrumbs from '../components/seo/Breadcrumbs'
import { BLOG_POSTS, postBySlug } from '../content/blogPosts'
import { serviceBySlug } from '../content/seoPages'
import { getRoute } from '../seo/routes'

// Fixed to UTC so the date reads the same on the server and in every time zone
const formatDate = (iso) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export const BlogIndexPage = () => {
    const page = useRef(null)
    useStory(page)
    const route = getRoute('/blog')

    return (
        <div ref={page}>
            <section className="relative pt-[120px] sm:pt-[150px] lg:pt-[170px] pb-10">
                <div className="shell">
                    <Breadcrumbs trail={route.trail} />
                    <div className="eyebrow">Guides</div>
                    <h1 className="display-lg mt-6 max-w-[20ch]" data-split="now">Practical guides on software, ERP and AI automation</h1>
                    <p className="lede mt-6 max-w-[60ch]">Written by the engineers who build these systems, for the people deciding whether and how to build them. No price lists and no hype.</p>
                </div>
            </section>
            <section className="section pt-4">
                <div className="shell">
                    <ul className="border-b border-line">
                        {BLOG_POSTS.map((p) => (
                            <li key={p.slug} className="border-t border-line" data-reveal>
                                <article>
                                    <Link to={`/blog/${p.slug}`} className="group grid md:grid-cols-[160px_1fr_auto] gap-x-8 gap-y-2 py-7 items-baseline">
                                        <span className="text-[12px] font-bold tracking-[0.1em] uppercase text-teal">{p.category} · {p.readMinutes} min read</span>
                                        <span>
                                            <h2 className="font-display text-[clamp(21px,2.2vw,28px)] font-semibold tracking-[-0.025em] leading-[1.2] group-hover:text-marine transition-colors">{p.title}</h2>
                                            <p className="text-[15px] leading-[1.6] text-ink/62 mt-2 max-w-[62ch]">{p.description}</p>
                                        </span>
                                        <span className="text-marine max-md:hidden" aria-hidden="true">→</span>
                                    </Link>
                                </article>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    )
}

const Block = ({ b }) => {
    switch (b.type) {
        case 'h2': return <h2 className="font-display text-[clamp(24px,2.6vw,32px)] font-semibold tracking-[-0.03em] leading-[1.15] mt-12 mb-1">{b.text}</h2>
        case 'p': return <p className="text-[17px] leading-[1.75] text-ink/78 mt-4">{b.text}</p>
        case 'ul': return <ul className="mt-4 grid gap-3">{b.items.map((i) => <li key={i} className="flex gap-3 text-[16.5px] leading-[1.65] text-ink/78"><span className="dot mt-[11px]"></span><span>{i}</span></li>)}</ul>
        case 'ol': return <ol className="mt-4 grid gap-3">{b.items.map((i, n) => <li key={i} className="flex gap-4 text-[16.5px] leading-[1.65] text-ink/78"><span className="grid-ref mt-[5px] shrink-0">{String(n + 1).padStart(2, '0')}</span><span>{i}</span></li>)}</ol>
        case 'note': return <aside className="card-mist p-6 mt-10 text-[16px] leading-[1.7] text-ink/80 border-l-2 border-marine">{b.text}</aside>
        default: return null
    }
}

export const BlogPostPage = ({ slug }) => {
    const page = useRef(null)
    useStory(page, [slug])
    const p = postBySlug(slug)
    const route = getRoute(`/blog/${slug}`)
    const others = BLOG_POSTS.filter((x) => x.slug !== slug).slice(0, 3)

    return (
        <div ref={page}>
            <article className="relative pt-[120px] sm:pt-[150px] lg:pt-[170px] pb-10">
                <div className="shell">
                    <div className="max-w-[760px]">
                        <Breadcrumbs trail={route.trail} />
                        <div className="text-[12px] font-bold tracking-[0.1em] uppercase text-teal">{p.category} · {p.readMinutes} min read</div>
                        <h1 className="display-md mt-5 !leading-[1.08]" data-split="now">{p.title}</h1>
                        <p className="text-[14px] text-ink/65 mt-4">By Ikshvaku Solutions · <time dateTime={p.published}>{formatDate(p.published)}</time></p>
                        <p className="lede mt-8">{p.intro}</p>
                        {p.blocks.map((b, i) => <Block key={i} b={b} />)}

                        <div className="card p-7 sm:p-8 mt-14">
                            <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em]">Need this built?</h2>
                            <p className="body mt-2">See how we approach it, or send us the problem.</p>
                            <div className="flex flex-wrap gap-3 mt-5">
                                {p.related.map((slugR) => (
                                    <Link key={slugR} to={`/services/${slugR}`} className="btn-glass btn-sm">{serviceBySlug(slugR).name} →</Link>
                                ))}
                                <Link to="/contact" className="btn-blue btn-sm">Start a project →</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
            <section className="section pt-4">
                <div className="shell">
                    <h2 className="font-display text-[24px] font-semibold tracking-[-0.025em]">More guides</h2>
                    <ul className="mt-5 border-b border-line max-w-[760px]">
                        {others.map((o) => (
                            <li key={o.slug} className="border-t border-line">
                                <Link to={`/blog/${o.slug}`} className="flex items-center justify-between gap-4 py-4 hover:text-marine transition-colors">
                                    <span className="font-bold leading-[1.3]">{o.title}</span><span aria-hidden="true">→</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    )
}
