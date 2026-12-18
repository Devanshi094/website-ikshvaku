import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion as Motion } from 'motion/react'
import Logo from './Logo'
import { getLenis } from '../lib/motion'

const NAV = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
]

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const [hover, setHover] = useState(null)
    const { pathname } = useLocation()
    const frame = useRef(0)

    useEffect(() => {
        const measure = () => {
            frame.current = 0
            setScrolled(window.scrollY > 40)
        }
        const onScroll = () => {
            if (!frame.current) frame.current = requestAnimationFrame(measure)
        }
        measure()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => {
            window.removeEventListener('scroll', onScroll)
            cancelAnimationFrame(frame.current)
        }
    }, [])

    // Lock the page (and the smooth scroller) while the mobile sheet is open
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        document.body.classList.toggle('menu-open', open)
        if (open) getLenis()?.stop()
        else getLenis()?.start()
        return () => {
            document.body.style.overflow = ''
            document.body.classList.remove('menu-open')
        }
    }, [open])

    const marker = hover ?? pathname

    return (
        <header className="fixed top-3 sm:top-4 inset-x-0 z-[140] flex justify-center px-3 sm:px-6 pointer-events-none">
            <nav
                className="pointer-events-auto relative z-[160] w-full max-w-[1180px] flex items-center gap-4 rounded-2xl pl-4 pr-2 py-2 transition-all duration-500"
                style={{
                    background: scrolled ? 'rgba(255,255,255,.86)' : 'rgba(255,255,255,.6)',
                    backdropFilter: 'blur(18px) saturate(160%)',
                    WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                    border: '1px solid',
                    borderColor: scrolled ? '#E6EAF2' : 'rgba(230,234,242,.6)',
                    boxShadow: scrolled ? '0 10px 30px -18px rgba(11,16,32,.25)' : 'none',
                }}
                aria-label="Main"
            >
                <Link to="/" className="flex items-center gap-2.5 mr-auto group min-w-0" aria-label="Ikshvaku Solutions, home">
                    <Logo className="w-8 h-8 flex-shrink-0 transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105" />
                    <span className="font-display font-semibold text-[16px] tracking-[-0.02em] truncate">
                        Ikshvaku<span className="text-ink/65 font-normal"> Solutions</span>
                    </span>
                </Link>

                <ul className="hidden lg:flex items-center text-[14px] font-semibold" onMouseLeave={() => setHover(null)}>
                    {NAV.map((link) => {
                        const active = pathname === link.href
                        return (
                            <li key={link.href} className="relative">
                                <Link
                                    to={link.href}
                                    onMouseEnter={() => setHover(link.href)}
                                    className={`relative z-[1] block px-4 py-2 transition-colors duration-300 ${active ? 'text-marine' : 'text-ink/70 hover:text-ink'}`}
                                    aria-current={active ? 'page' : undefined}
                                >
                                    {link.name}
                                </Link>
                                {marker === link.href && (
                                    <Motion.span
                                        layoutId="nav-pill"
                                        className="absolute inset-0 rounded-xl bg-[#EDF1FF]"
                                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                    />
                                )}
                            </li>
                        )
                    })}
                </ul>

                <Link to="/contact" className="hidden lg:inline-flex btn-blue btn-sm">
                    Start a project <span className="btn-arrow">→</span>
                </Link>

                <button
                    className="lg:hidden relative grid place-items-center w-11 h-11 rounded-xl z-[160] ml-auto"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                >
                    <span className="relative w-[22px] h-[12px]">
                        <span className={`absolute left-0 right-0 h-[2px] rounded bg-ink transition-all duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`}></span>
                        <span className={`absolute left-0 right-0 h-[2px] rounded bg-ink transition-all duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`}></span>
                    </span>
                </button>
            </nav>

            {/* Mobile sheet */}
            <div
                className={`lg:hidden fixed inset-0 z-[150] bg-white/95 backdrop-blur-xl transition-opacity duration-500 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                aria-hidden={!open}
            >
                <div className="h-full overflow-y-auto flex flex-col justify-center w-full max-w-[520px] mx-auto px-6 py-24">
                    <div className="eyebrow mb-6">Menu</div>
                    <ul className="rule-list">
                        {NAV.map((link, i) => (
                            <li key={link.href}>
                                <Link
                                    to={link.href}
                                    onClick={() => setOpen(false)}
                                    tabIndex={open ? 0 : -1}
                                    className="flex items-baseline justify-between py-4 border-b border-line"
                                >
                                    <span className={`font-display text-[28px] font-semibold tracking-[-0.03em] ${pathname === link.href ? 'text-marine' : ''}`}>
                                        {link.name}
                                    </span>
                                    <span className="grid-ref grid-ref-quiet">{String(i + 1).padStart(2, '0')}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <Link to="/contact" className="btn-blue mt-8" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                        Start a project <span>→</span>
                    </Link>
                    <p className="mt-4 text-[13.5px] text-ink/65">We respond within 24 hours.</p>
                </div>
            </div>
        </header>
    )
}

export default Navbar
