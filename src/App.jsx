import { useEffect, useRef, useState } from 'react'
import { motion as Motion } from 'motion/react'
import { startLenis, jumpTo, ScrollTrigger } from './lib/motion'
import { Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Deferred from './components/story/Deferred'
import CoreJourney from './components/CoreJourney'
import WhatsAppFab from './components/WhatsAppFab'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import ProjectsPage from './pages/ProjectsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import LegalPage from './pages/LegalPage'
import ServiceLandingPage from './pages/ServiceLandingPage'
import { BlogIndexPage, BlogPostPage } from './pages/BlogPages'
import NotFoundPage from './pages/NotFoundPage'
import { SERVICE_PAGES } from './content/seoPages'
import { BLOG_POSTS } from './content/blogPosts'
import { getRoute, NOT_FOUND } from './seo/routes'
import { applyHead } from './seo/head'

// Scroll to top component
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const landed = useRef(false)

  useEffect(() => {
    // The page the visitor opened is already where it should be: the browser
    // placed it (top, an #anchor, or a restored position) before this code ran.
    // Moving it again here would yank someone who has already scrolled back to
    // the top, so only later page changes get the jump below.
    const firstRun = !landed.current
    landed.current = true

    // Instant, never smooth. A smooth scroll here would animate through a
    // page that React is swapping out underneath it — the old content flies
    // past while the new content mounts. Smooth belongs on in-page anchors,
    // where there is a real position to travel between.
    // A link with a #anchor (a client logo on the home page) lands on that
    // part of the new page; anything else starts at the top.
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    // (Without prerendered HTML, as in the dev server, the browser had nothing to
    // scroll to yet, so the landing page is positioned here too.)
    if (!firstRun || !window.__prerendered) jumpTo(target || 0)
    // Pinned sections measure themselves against the page they are on
    requestAnimationFrame(() => ScrollTrigger.refresh())
    // Once images and fonts have settled, measure again and re-read the position
    setTimeout(() => {
      ScrollTrigger.refresh()
      ScrollTrigger.update()
    }, 400)
    // Title, description, canonical and structured data for the page we are now on
    applyHead(getRoute(pathname) ?? NOT_FOUND)
  }, [pathname, hash])

  return null
}

// Page change: a thin progress line sweeps across the top while the new page
// fades in. Opacity only — a transform here would break the pinned sections,
// which rely on position: fixed.
function PageTransition({ children }) {
  const { pathname } = useLocation()
  // The page the visitor landed on must match the prerendered HTML, so it does
  // not fade in; every page they navigate to after that does.
  const [landingPath] = useState(pathname)
  const firstPaint = pathname === landingPath
  return (
    <>
      <Motion.div
        key={`bar-${pathname}`}
        className="route-bar"
        initial={firstPaint ? false : { scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ scaleX: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }, opacity: { delay: 0.55, duration: 0.3 } }}
        aria-hidden="true"
      />
      <Motion.div key={pathname} initial={firstPaint ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
        {children}
      </Motion.div>
    </>
  )
}

function App() {
  useEffect(() => {
    startLenis()
  }, [])

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen bg-paper overflow-x-clip">
        {/* Fixed backdrop: two faint colour washes over a masked dot grid */}
        <div className="paper-field"></div>
        <div className="paper-grid"></div>

        <div className="relative z-[1]">
          <Navbar />
          <CoreJourney>
            <main>
              <PageTransition>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy" element={<LegalPage key="privacy" page="privacy" />} />
                <Route path="/terms" element={<LegalPage key="terms" page="terms" />} />
                <Route path="/blog" element={<BlogIndexPage />} />
                {BLOG_POSTS.map((p) => <Route key={p.slug} path={`/blog/${p.slug}`} element={<BlogPostPage slug={p.slug} />} />)}
                {SERVICE_PAGES.map((s) => <Route key={s.slug} path={`/services/${s.slug}`} element={<ServiceLandingPage slug={s.slug} />} />)}
                {/* Anything unmatched shows a real not-found page; the server sends it with a 404 status */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
              </PageTransition>
            </main>
            <Deferred>
              <Footer />
            </Deferred>
          </CoreJourney>
        </div>

        {/* Fixed chrome — outside <main>, so it is not part of any route */}
        <WhatsAppFab />
      </div>
    </>
  )
}

export default App
