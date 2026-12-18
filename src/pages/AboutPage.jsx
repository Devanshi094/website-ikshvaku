import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useStory } from '../hooks/useStory'
import SectionTitle from '../components/story/SectionTitle'
import Spotlight from '../components/story/Spotlight'
import ClientMark from '../components/ClientMark'
import { PROFILE, CERTIFICATIONS, ENGAGEMENT_CONSTANTS } from '../content/company'
import { TEAM_STRENGTH } from '../content/stories'

const AboutPage = () => {
    const page = useRef(null)
    useStory(page)

    return (
        <div ref={page}>
            <section className="relative pt-[120px] sm:pt-[150px] lg:pt-[180px] pb-10">
                <div className="shell grid lg:grid-cols-[1.3fr_.7fr] gap-10 items-center">
                    <div>
                        <div className="eyebrow animate-fade-up">About · Est. {PROFILE.founded}</div>
                        <h1 className="display-xl mt-7 max-w-[13ch]" data-split="now">{PROFILE.statement}</h1>
                        <p className="lede mt-8 max-w-[52ch] animate-fade-up stagger-3">
                            {PROFILE.lede} Based in India, working with clients across India and abroad.
                        </p>
                        <div className="flex flex-wrap gap-2 mt-7 animate-fade-up stagger-4">
                            {CERTIFICATIONS.map((c) => <span key={c} className="chip chip-teal">{c}</span>)}
                            <span className="chip">{PROFILE.discipline}</span>
                        </div>
                    </div>
                    <div data-core-slot className="h-[200px] lg:h-[320px]"></div>
                </div>
            </section>

            {/* Principles */}
            <section className="section">
                <div className="shell">
                    <SectionTitle eyebrow="How we work" title="Three commitments, on every engagement." />
                    <div className="grid md:grid-cols-3 gap-4 mt-12 max-md:mt-6 m-stack">
                        {PROFILE.principles.map((p, i) => (
                            <Spotlight key={p.title} className="card card-hover p-7 m-row" data-reveal>
                                <span className="stat-figure text-[56px] max-md:text-[34px] leading-none text-gradient">0{i + 1}</span>
                                <h3 className="font-display text-[21px] font-semibold tracking-[-0.025em] mt-5 max-md:mt-2">{p.title}</h3>
                                <p className="text-[14.5px] leading-[1.65] text-ink/60 mt-2">{p.body}</p>
                            </Spotlight>
                        ))}
                    </div>
                    <figure className="glass-deep p-8 sm:p-12 mt-6 grid md:grid-cols-[auto_1fr] gap-8 items-center m-row max-md:!mt-8" data-reveal>
                        <ClientMark name="HDFC Life" logoKey="hdfc-life" />
                        <blockquote className="font-display text-[clamp(20px,2.2vw,28px)] font-medium leading-[1.35] tracking-[-0.02em]">
                            <span className="eyebrow block mb-3">Proof, not promises</span>
                            {PROFILE.proof}
                        </blockquote>
                    </figure>
                </div>
            </section>

            {/* Team */}
            <section className="section">
                <div className="shell grid lg:grid-cols-[.8fr_1.2fr] gap-12">
                    <SectionTitle eyebrow="Team strength" title="Senior people, across the whole stack." lede="No junior teams learning on your budget." />
                    <ol className="grid gap-3 m-stack">
                        {TEAM_STRENGTH.map((t, i) => (
                            <li key={t} className="card card-hover px-6 py-5 flex items-center gap-5 m-row" data-reveal>
                                <span className="flow-num">{String(i + 1).padStart(2, '0')}</span>
                                <span className="font-display text-[18px] font-semibold tracking-[-0.02em]">{t}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* What never changes */}
            <section className="section">
                <div className="shell">
                    <SectionTitle eyebrow="Every engagement" title="What never changes." />
                    <div className="grid md:grid-cols-3 gap-4 mt-10 max-md:mt-6 m-stack">
                        {ENGAGEMENT_CONSTANTS.map((c) => (
                            <div key={c.title} className="card p-6 m-row" data-reveal>
                                <h3 className="font-display text-[19px] font-semibold">{c.title}</h3>
                                <p className="text-[14.5px] leading-[1.6] text-ink/60 mt-2">{c.body}</p>
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-3 mt-12" data-reveal>
                        <Link to="/projects" className="btn-blue">See the projects <span className="btn-arrow">→</span></Link>
                        <Link to="/contact" className="btn-glass">Start a conversation</Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default AboutPage
