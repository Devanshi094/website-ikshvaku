import { CONTACT } from '../config/contact'

const PAGES = {
    privacy: {
        title: 'Privacy',
        parts: [
            ['What we collect', 'This website has no accounts and no database. The contact form does not send anything to a server: it prepares a message in your own email app or WhatsApp, and we receive it only if you send it.'],
            ['How we use it', 'We use what you send us to reply to your enquiry and to discuss the work. We do not sell it.'],
            ['Other services', 'Fonts load from Google Fonts, and our hosting provider may keep standard server logs such as IP addresses. WhatsApp and email providers handle messages under their own policies.'],
            ['Your choices', 'You can ask us to show, correct or delete what you have sent us.'],
        ],
    },
    terms: {
        title: 'Terms of use',
        parts: [
            ['This website', 'The content describes our services and past work. It is general information, not an offer or a guarantee.'],
            ['Engagements', 'Any project is governed by the written agreement signed for it, not by this website.'],
            ['Ownership', 'The content and design of this site belong to Ikshvaku Solutions. Client names belong to their owners.'],
            ['Law', 'These terms are governed by the laws of India.'],
        ],
    },
}

const LegalPage = ({ page }) => {
    const { title, parts } = PAGES[page]

    return (
        <section className="relative pt-[112px] pb-16 sm:pt-[150px] lg:pt-[190px]">
            <div className="shell">
                <h1 className="display-lg">{title}</h1>
                <div className="max-w-[68ch] mt-8">
                    {parts.map(([heading, body]) => (
                        <div key={heading} className="py-6 border-t" style={{ borderColor: 'var(--rule)' }}>
                            <h2 className="font-display text-[20px] font-semibold">{heading}</h2>
                            <p className="text-[15px] leading-[1.7] text-ink/70 mt-3">{body}</p>
                        </div>
                    ))}
                    <p className="text-[15px] text-ink/70">
                        Questions: <a className="underline" href={CONTACT.emailHref}>{CONTACT.email}</a>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default LegalPage
