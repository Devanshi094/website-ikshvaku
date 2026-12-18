import { useState } from 'react'

/**
 * A bullet list that shows its first few items on a phone, with the rest a tap
 * away. From the md breakpoint up it always shows everything.
 */
const FoldList = ({ items, show = 3, className = '' }) => {
    const [open, setOpen] = useState(false)
    const hidden = items.length - show

    return (
        <div className={className}>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {items.map((it, i) => (
                    <li key={it} className={`flex gap-2.5 text-[14.5px] leading-[1.5] text-ink/75 ${!open && i >= show ? 'max-md:hidden' : ''}`} data-reveal>
                        <span className="dot mt-[7px]"></span>{it}
                    </li>
                ))}
            </ul>
            {hidden > 0 && (
                <button type="button" className="md:hidden link-arrow mt-4" aria-expanded={open} onClick={() => setOpen(!open)}>
                    {open ? 'Show less' : `Show ${hidden} more`}
                </button>
            )}
        </div>
    )
}

export default FoldList
