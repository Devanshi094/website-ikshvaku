import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// A prerendered page already contains the content, so it can be seen and read
// straight away. Let the browser paint it first, then attach React to it: the
// expensive work (building the interactive layer) happens after the first
// paint instead of delaying it. Links work as normal pages until then.
// The dev server serves an empty #root, so it renders fresh.
// Lets the app know whether the browser already placed the page (see ScrollToTop)
window.__prerendered = root.hasChildNodes()

if (root.hasChildNodes()) {
  const attach = () => hydrateRoot(root, app)
  requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(attach, 0)))
} else {
  createRoot(root).render(app)
}
