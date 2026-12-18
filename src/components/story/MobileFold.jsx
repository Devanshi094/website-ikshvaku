import { useState } from 'react'

/**
 * Content that is always shown on a desktop but sits behind a button on a
 * phone, so the page stays short.
 */
const MobileFold = ({ label = 'See how it works', children, className = '' }) => {
    const [open, setOpen] = useState(false)
    return (
        <div className={className}>
            <button type="button" className="md:hidden btn-glass w-full" aria-expanded={open} onClick={() => setOpen(!open)}>
                {open ? 'Hide' : label} <span aria-hidden="true">{open ? '↑' : '↓'}</span>
            </button>
            <div className={open ? 'mt-5' : 'max-md:hidden'}>{children}</div>
        </div>
    )
}

export default MobileFold
