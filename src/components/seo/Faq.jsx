import { useState } from 'react'

/** Questions and answers, all present in the HTML (the closed ones are only visually folded). */
const Faq = ({ faqs, title = 'Frequently asked questions' }) => {
    const [open, setOpen] = useState(0)
    return (
        <div>
            <h2 className="display-md max-w-[22ch]" data-split>{title}</h2>
            <ul className="mt-8 border-b border-line">
                {faqs.map((f, i) => {
                    const on = open === i
                    return (
                        <li key={f.q} className="border-t border-line">
                            <h3>
                                <button type="button" className="w-full flex items-start justify-between gap-4 py-5 text-left font-display text-[18px] font-semibold tracking-[-0.02em]" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                                    <span>{f.q}</span>
                                    <span className={`mt-0.5 shrink-0 grid place-items-center w-7 h-7 rounded-full border border-line-strong text-marine transition-transform duration-500 ${on ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
                                </button>
                            </h3>
                            <div className="acc-panel" data-open={on}>
                                <div><p className="body pb-5 max-w-[70ch]">{f.a}</p></div>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default Faq
