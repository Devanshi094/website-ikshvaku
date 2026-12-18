/**
 * Runs after `vite build` and `vite build --ssr`. Renders every route to real
 * HTML and writes it into dist/, so crawlers receive full content, the right
 * title, a canonical URL and structured data without running any JavaScript.
 * The browser still hydrates the page into the full animated experience.
 *
 * Also writes robots.txt, sitemap.xml and a 404 page.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const read = (p) => fs.readFileSync(p, 'utf8')

const { ROUTES, NOT_FOUND } = await import(pathToFileURL(path.join(root, 'src/seo/routes.js')).href)
const { renderHead } = await import(pathToFileURL(path.join(root, 'src/seo/head.js')).href)
const { SITE } = await import(pathToFileURL(path.join(root, 'src/seo/site.js')).href)
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)

const template = read(path.join(dist, 'index.html'))
const START = '<!--seo:start-->'
const END = '<!--seo:end-->'
if (!template.includes(START) || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html is missing its <!--seo:start--> marker or the #root element')
}

// The stylesheet is small (about 13 KB compressed), so it is inlined into every
// page. That removes a render-blocking request: the page can paint as soon as the
// HTML arrives. (The cost is that it is re-sent with each full page load.)
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/)
const css = cssLink ? read(path.join(dist, cssLink[1])) : ''

const page = (route, appHtml) => {
  const head = `${START}\n    ${renderHead(route)}\n    ${END}`
  let html = template
    .replace(new RegExp(`${START}[\\s\\S]*?${END}`), head)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  if (cssLink && css) html = html.replace(cssLink[0], () => `<style>${css}</style>`)
  return html
}

// Home is dist/index.html; everything else is dist/<path>.html (served at /<path>)
const fileFor = (p) => (p === '/' ? path.join(dist, 'index.html') : path.join(dist, `${p.slice(1)}.html`))

let written = 0
for (const route of ROUTES) {
  const html = render(route.path)
  const file = fileFor(route.path)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page(route, html))
  written += 1
}

// A real 404: unknown URLs get this page with a 404 status (see vercel.json)
fs.writeFileSync(path.join(dist, '404.html'), page(NOT_FOUND, render('/page-not-found')))

fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`
)

const urls = ROUTES.map((r) => {
  const lastmod = r.lastmod ? `\n    <lastmod>${r.lastmod}</lastmod>` : ''
  return `  <url>\n    <loc>${r.canonical}</loc>${lastmod}\n  </url>`
}).join('\n')
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
)

console.log(`prerendered ${written} pages, 404.html, robots.txt and sitemap.xml`)
