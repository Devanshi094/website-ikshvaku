import { useRef, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'motion/react'
import { CONTACT, buildEnquiryMailto } from '../config/contact'
import { WHAT_TO_SEND, CONTACT_INVITATION } from '../content/company'
import { START_STEPS } from '../content/stories'
import { SITE } from '../seo/site'
import { useStory } from '../hooks/useStory'
import { MailIcon, PhoneIcon } from '../components/icons'

const ContactPage = () => {
    const page = useRef(null)
    useStory(page)
    const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' })
    const [handedOff, setHandedOff] = useState(false)

    // The site is static — there is no server to POST to. Submitting opens the
    // visitor's own mail app with the enquiry filled in, addressed to sales@.
    // The form is deliberately NOT cleared: if no mail app opens, the visitor
    // still has their text to copy.
    const handleSubmit = (e) => {
        e.preventDefault()
        window.location.href = buildEnquiryMailto(formData)
        setHandedOff(true)
    }

    // For visitors with no mail app set up: the same message by WhatsApp
    const sendOnWhatsApp = (e) => {
        if (!e.currentTarget.form.reportValidity()) return
        const { name, email, company, message } = formData
        const text = [`Name: ${name}`, `Email: ${email}`, company ? `Company: ${company}` : null, '', message]
            .filter((line) => line !== null)
            .join('\n')
        window.open(`${CONTACT.whatsappHref.split('?')[0]}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        setHandedOff(false)
    }

    const routes = [
        { label: 'Email', value: CONTACT.email, href: CONTACT.emailHref, Icon: MailIcon },
        { label: 'Phone', value: CONTACT.phone, href: CONTACT.phoneHref, Icon: PhoneIcon },
    ]

    return (
        <div ref={page}>
            <section className="relative pt-[120px] sm:pt-[150px] lg:pt-[180px] pb-10">
                <div className="shell grid lg:grid-cols-[1.25fr_.75fr] gap-10 items-center">
                    <div>
                        <div className="eyebrow animate-fade-up">Contact · Start a project</div>
                        <h1 className="display-xl mt-7 max-w-[11ch]" data-split="now">Let's build together.</h1>
                        <p className="lede mt-8 max-w-[46ch] animate-fade-up stagger-3">{CONTACT_INVITATION}</p>
                        <div className="grid sm:grid-cols-2 gap-3 mt-10 animate-fade-up stagger-4 max-w-[560px]">
                            {routes.map((r) => (
                                <a key={r.label} href={r.href} className="card card-hover p-4 group"
                                    {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                                    <r.Icon className="text-marine" width={20} height={20} />
                                    <div className="text-[12px] font-bold tracking-[0.08em] uppercase text-ink/65 mt-3">{r.label}</div>
                                    <div className="text-[14px] font-semibold mt-1 [overflow-wrap:anywhere] group-hover:text-marine transition-colors">{r.value}</div>
                                </a>
                            ))}
                        </div>
                    </div>
                    <div data-core-slot className="h-[200px] lg:h-[320px]"></div>
                </div>
            </section>

            <section className="section pt-8">
                <div className="shell grid lg:grid-cols-[.85fr_1.15fr] gap-10 items-start">
                    <div className="lg:sticky lg:top-32">
                        <div className="eyebrow" data-reveal>What to send us</div>
                        <h2 className="display-md mt-5" data-split>Three things we are good at hearing about.</h2>
                        <ul className="grid gap-4 mt-8 max-md:mt-5 m-stack">
                            {WHAT_TO_SEND.map((w) => (
                                <li key={w.num} className="card p-5 m-row" data-reveal>
                                    <span className="grid-ref">{w.num}</span>
                                    <h3 className="font-display text-[18px] font-semibold mt-1">{w.title}</h3>
                                    <p className="text-[14px] leading-[1.6] text-ink/60 mt-1.5">{w.body}</p>
                                </li>
                            ))}
                        </ul>
                        <div className="card-mist p-5 mt-4 m-row max-md:!mt-0" data-reveal>
                            <div className="text-[12px] font-bold tracking-[0.08em] uppercase text-ink/65">Office & hours</div>
                            <p className="text-[14.5px] leading-[1.7] text-ink/75 mt-2">
                                {CONTACT.addressLines.join(' ')}<br />{CONTACT.hoursLong}
                            </p>
                            <div className="text-[12px] font-bold tracking-[0.08em] uppercase text-ink/65 mt-5">Where we work</div>
                            <p className="text-[14px] leading-[1.6] text-ink/70 mt-2">Our office is in Vasai West. We work with businesses across India and abroad, including in:</p>
                            <ul className="flex flex-wrap gap-2 mt-3">{SITE.areas.map((a) => <li key={a} className="chip">{a}</li>)}</ul>
                        </div>
                    </div>

                    <div className="glass-deep p-6 sm:p-9" data-reveal>
                        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 border-b border-line">
                            <h2 className="font-display text-[26px] font-semibold tracking-[-0.03em]">Send us a message</h2>
                            <span className="chip chip-teal"><span className="dot dot-live"></span>Reply within 24 hours</span>
                        </div>

                        <AnimatePresence>
                            {handedOff && (
                                <Motion.div
                                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                                    className="overflow-hidden" role="status"
                                >
                                    <div className="mt-6 px-5 py-4 rounded-xl text-[14px] leading-[1.6] border border-marine/25 bg-[#EDF1FF] text-marine">
                                        Your email app should have opened with the message ready — press send there to deliver it.
                                        If nothing opened, email <a href={CONTACT.emailHref} className="underline font-bold">{CONTACT.email}</a> directly,
                                        or use “Send on WhatsApp”. Your text is still in the form below.
                                    </div>
                                </Motion.div>
                            )}
                        </AnimatePresence>

                        <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="field-label" htmlFor="contact-name">Your name *</label>
                                    <input id="contact-name" type="text" name="name" value={formData.name} onChange={handleChange} required className="field" placeholder="John Doe" autoComplete="name" />
                                </div>
                                <div>
                                    <label className="field-label" htmlFor="contact-email">Email address *</label>
                                    <input id="contact-email" type="email" name="email" value={formData.email} onChange={handleChange} required className="field" placeholder="john@company.com" autoComplete="email" />
                                </div>
                            </div>
                            <div>
                                <label className="field-label" htmlFor="contact-company">Company name</label>
                                <input id="contact-company" type="text" name="company" value={formData.company} onChange={handleChange} className="field" placeholder="Your company" autoComplete="organization" />
                            </div>
                            <div>
                                <label className="field-label" htmlFor="contact-message">The problem *</label>
                                <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} required rows={6} className="field resize-none" placeholder="What is being done by hand, what has outgrown its system, or who you need on your team…"></textarea>
                            </div>
                            <div className="flex flex-wrap items-center justify-between gap-5 pt-1">
                                <span className="text-[12.5px] leading-[1.6] text-ink/65 max-w-[34ch]">
                                    Opens in your email app or WhatsApp, addressed to us. We never share your data.
                                </span>
                                <div className="flex flex-wrap gap-3">
                                    <button type="button" onClick={sendOnWhatsApp} className="btn-glass">Send on WhatsApp</button>
                                    <button type="submit" className="btn-blue">Send by email <span className="btn-arrow">→</span></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            <section className="section pt-0">
                <div className="shell">
                    <div className="eyebrow" data-reveal>What happens next</div>
                    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 max-md:block max-md:border-l-2 max-md:border-line max-md:ml-[7px] m-tl">
                        {START_STEPS.map((s, i) => (
                            <li key={s.title} className="card p-5" data-reveal>
                                <span className="flow-num !bg-marine !text-white !border-marine max-md:hidden">{i + 1}</span>
                                <h3 className="font-display text-[17px] font-semibold mt-4 max-md:mt-0">{s.title}</h3>
                                <p className="text-[13.5px] leading-[1.55] text-ink/60 mt-2">{s.body}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        </div>
    )
}

export default ContactPage
