import { useEffect } from 'react'
import { motion as Motion } from 'motion/react'
import { startLenis, jumpTo, ScrollTrigger } from './lib/motion'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CoreJourney from './components/CoreJourney'
import WhatsAppFab from './components/WhatsAppFab'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import ProjectsPage from './pages/ProjectsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import LegalPage from './pages/LegalPage'

// Per-route document titles, matching ikshvakusolutions.com
const PAGE_TITLES = {
  '/privacy': 'Privacy | Ikshvaku Solutions',
  '/terms': 'Terms of use | Ikshvaku Solutions',
  '/': 'Ikshvaku Solutions — Enterprise AI & Software Engineering',
  '/services': 'Capability — Six Lines of Work | Ikshvaku Solutions',
  '/projects': 'Selected Work — Twenty Systems, Nine Industries | Ikshvaku Solutions',
  '/about': 'The Practice — We Architect Systems | Ikshvaku Solutions',
  '/contact': "Contact — Let's Build Together | Ikshvaku Solutions",
}

// Scroll to top component
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    // Instant, never smooth. A smooth scroll here would animate through a
    // page that React is swapping out underneath it — the old content flies
    // past while the new content mounts. Smooth belongs on in-page anchors,
    // where there is a real position to travel between.
    // A link with a #anchor (a client logo on the home page) lands on that
    // part of the new page; anything else starts at the top.
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    jumpTo(target || 0)
    // Pinned sections measure themselves against the page they are on
    requestAnimationFrame(() => ScrollTrigger.refresh())
    document.title = PAGE_TITLES[pathname] ?? PAGE_TITLES['/']
  }, [pathname, hash])

  return null
}

// Page change: a thin progress line sweeps across the top while the new page
// fades in. Opacity only — a transform here would break the pinned sections,
// which rely on position: fixed.
function PageTransition({ children }) {
  const { pathname } = useLocation()
  return (
    <>
      <Motion.div
        key={`bar-${pathname}`}
        className="route-bar"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ scaleX: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }, opacity: { delay: 0.55, duration: 0.3 } }}
        aria-hidden="true"
      />
      <Motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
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
    <Router>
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
                {/* Anything unmatched — including the retired /careers — goes home
                    rather than rendering an empty page between nav and footer. */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
              </PageTransition>
            </main>
            <Footer />
          </CoreJourney>
        </div>

        {/* Fixed chrome — outside <main>, so it is not part of any route */}
        <WhatsAppFab />
      </div>
    </Router>
  )
}

export default App
