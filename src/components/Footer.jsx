import { Link } from 'react-router-dom'
import Logo from './Logo'
import { CONTACT } from '../config/contact'
import { CONTACT_INVITATION, CAPABILITIES, CERTIFICATIONS, PROFILE } from '../content/company'
import { MailIcon, PhoneIcon } from './icons'

const PAGES = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
]

const Footer = () => {
    const year = new Date().getFullYear()
    const facts = [
        { label: 'Email', value: CONTACT.email, href: CONTACT.emailHref, Icon: MailIcon },
        { label: 'Phone', value: CONTACT.phone, href: CONTACT.phoneHref, Icon: PhoneIcon },
        { label: 'Office', value: CONTACT.location },
        { label: 'Hours', value: CONTACT.hours },
    ]

    return (
        <footer className="relative pb-10 pt-6">
            <div className="shell">
                {/* Closing call */}
                <div className="glass-deep relative overflow-hidden px-6 py-12 sm:px-10 md:px-14 md:py-16">
                    <div className="absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full pointer-events-none"
                        style={{ background: 'radial-gradient(circle, rgba(35,83,255,.12), transparent 65%)' }} aria-hidden="true"></div>
                    <div className="absolute -left-20 -bottom-28 w-[380px] h-[380px] rounded-full pointer-events-none"
                        style={{ background: 'radial-gradient(circle, rgba(15,168,153,.10), transparent 65%)' }} aria-hidden="true"></div>
                    <div className="relative grid lg:grid-cols-[1.1fr_.9fr] gap-12 items-end">
                        <div>
                            <span className="eyebrow">Next step</span>
                            <h2 className="display-lg mt-5 max-w-[13ch]">Let's build <span className="text-gradient">together.</span></h2>
                            <p className="lede mt-5 max-w-[44ch]">{CONTACT_INVITATION}</p>
                            <div className="flex flex-wrap gap-3 mt-8">
                                <Link to="/contact" className="btn-blue">Start a project <span className="btn-arrow">→</span></Link>
                            </div>
                        </div>
                        <ul className="rule-list">
                            {facts.map((f) => (
                                <li key={f.label} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-4 py-[15px] border-b border-line text-[14px]">
                                    <span className="flex items-center gap-2 text-ink/50">
                                        {f.Icon && <f.Icon className="text-marine" />}
                                        {f.label}
                                    </span>
                                    {f.href ? (
                                        <a href={f.href} className="font-semibold hover:text-marine transition-colors [overflow-wrap:anywhere]"
                                            {...(f.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{f.value}</a>
                                    ) : (
                                        <span className="font-semibold [overflow-wrap:anywhere]">{f.value}</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Where the Core comes to rest */}
                <div data-core-slot className="h-[120px] mt-8"></div>

                <div className="mt-6 pt-10 border-t border-line grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_1.2fr]">
                    <div>
                        <Link to="/" className="flex items-center gap-2.5">
                            <Logo className="w-8 h-8" />
                            <span className="font-display font-semibold text-[16px]">Ikshvaku<span className="text-ink/45 font-normal"> Solutions</span></span>
                        </Link>
                        <p className="text-[14px] leading-[1.7] text-ink/60 mt-5 max-w-[38ch]">
                            {PROFILE.statement} {PROFILE.discipline}, since {PROFILE.founded}.
                        </p>
                        <div className="flex flex-wrap gap-2 mt-5">
                            {CERTIFICATIONS.map((c) => <span key={c} className="chip chip-teal">{c}</span>)}
                        </div>
                    </div>
                    <div>
                        <h4 className="text-[12px] font-bold tracking-[0.12em] uppercase text-ink/40 pb-3 border-b border-line">Pages</h4>
                        <ul>
                            {PAGES.map((l) => (
                                <li key={l.href}><Link to={l.href} className="block py-[10px] border-b border-line text-[14px] text-ink/70 hover:text-marine transition-colors">{l.name}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-[12px] font-bold tracking-[0.12em] uppercase text-ink/40 pb-3 border-b border-line">Services</h4>
                        <ul>
                            {CAPABILITIES.map((c) => (
                                <li key={c.ref}>
                                    <Link to={`/services#${c.ref.replace('.', '-')}`} className="flex items-baseline justify-between gap-4 py-[10px] border-b border-line text-[14px] text-ink/70 hover:text-marine transition-colors">
                                        <span>{c.title}</span><span className="grid-ref">{c.ref}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-line flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink/40">
                    <p className="m-0">© {PROFILE.founded} – {year} Ikshvaku Solutions. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link to="/privacy" className="hover:text-marine transition-colors">Privacy</Link>
                        <Link to="/terms" className="hover:text-marine transition-colors">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
