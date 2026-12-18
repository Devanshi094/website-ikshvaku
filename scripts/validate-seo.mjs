/**
 * Checks the built site (dist/) for the SEO basics. Run after `npm run build`:
 *   node scripts/validate-seo.mjs
 * Exits with a non-zero status if anything that matters is wrong.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const { ROUTES } = await import(pathToFileURL(path.join(root, 'src/seo/routes.js')).href)
const { SITE } = await import(pathToFileURL(path.join(root, 'src/seo/site.js')).href)

const errors = []
const warnings = []
const fail = (m) => errors.push(m)
const warn = (m) => warnings.push(m)

const fileFor = (p) => (p === '/' ? path.join(dist, 'index.html') : path.join(dist, `${p.slice(1)}.html`))
const pages = new Map()
for (const r of ROUTES) {
  const f = fileFor(r.path)
  if (!fs.existsSync(f)) { fail(`${r.path}: no built HTML file`); continue }
  pages.set(r.path, fs.readFileSync(f, 'utf8'))
}

const titles = new Map()
const descs = new Map()
const ids = new Map()
for (const [p, html] of pages) {
  ids.set(p, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])))
}

for (const r of ROUTES) {
  const html = pages.get(r.path)
  if (!html) continue
  const at = (m) => `${r.path}: ${m}`

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1]
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1]
  const h1s = (html.match(/<h1[\s>]/g) || []).length

  if (!title) fail(at('missing <title>'))
  else {
    if (title.length > 65) warn(at(`title is ${title.length} characters (long)`))
    titles.set(title, [...(titles.get(title) || []), r.path])
  }
  if (!desc) fail(at('missing meta description'))
  else {
    if (desc.length < 70 || desc.length > 165) warn(at(`description is ${desc.length} characters`))
    descs.set(desc, [...(descs.get(desc) || []), r.path])
  }
  if (canonical !== r.canonical) fail(at(`canonical is "${canonical}", expected "${r.canonical}"`))
  if (!robots || robots.startsWith('noindex')) fail(at('page is not indexable'))
  if (h1s !== 1) fail(at(`has ${h1s} <h1> elements, expected exactly 1`))
  if (!/<meta property="og:title"/.test(html) || !/<meta name="twitter:card"/.test(html)) fail(at('missing Open Graph or Twitter tags'))

  // Real content in the HTML, not an empty shell
  const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
  const words = text.split(' ').length
  if (words < 120) fail(at(`only ${words} words in the HTML`))

  // Structured data must parse and be anchored to this page
  const ld = html.match(/<script type="application\/ld\+json" id="ld-json">([\s\S]*?)<\/script>/)?.[1]
  if (ld) {
    try {
      const data = JSON.parse(ld)
      const types = data['@graph'].flatMap((n) => [n['@type']].flat())
      if (r.path !== '/' && !types.includes('BreadcrumbList')) warn(at('no BreadcrumbList'))
      if (/aggregateRating|"review"/i.test(ld)) fail(at('contains rating or review markup'))
      const org = data['@graph'].find((n) => [n['@type']].flat().includes('ProfessionalService'))
      if (org) for (const k of ['name', 'url', 'address', 'telephone', 'email', 'logo']) if (!org[k]) fail(at(`business schema is missing "${k}"`))
      if (/"@type":"Service"/.test(ld) && !/"provider"/.test(ld)) fail(at('Service without provider'))
      if (/"@type":"FAQPage"/.test(ld)) {
        const faqs = data['@graph'].find((n) => n['@type'] === 'FAQPage').mainEntity
        for (const f of faqs) if (!html.includes(f.name.replace(/&/g, '&amp;').replace(/'/g, '&#x27;')) && !html.includes(f.name)) fail(at(`FAQ question not visible on the page: ${f.name}`))
      }
    } catch (e) {
      fail(at(`JSON-LD does not parse: ${e.message}`))
    }
  } else if (!['/privacy', '/terms'].includes(r.path)) fail(at('no structured data'))

  // Images need alt text
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt=/.test(m[0])) fail(at(`<img> without alt: ${m[0].slice(0, 80)}`))
  }

  // Heading levels never skip downwards (h2 straight to h4)
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]))
  levels.forEach((lv, i) => { if (i > 0 && lv - levels[i - 1] > 1) fail(at(`heading level jumps from h${levels[i - 1]} to h${lv}`)) })

  // No element id is used twice on a page
  const seen = new Set()
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) { if (seen.has(m[1]) && m[1] !== 'ld-json') fail(at(`duplicate id "${m[1]}"`)); seen.add(m[1]) }

  // Links that open a new tab must not hand the new page control of this one
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(m[0])) fail(at('target=_blank link without rel=noopener'))
  // No empty or placeholder links, and every link and button has a name
  if (/<a\b[^>]*href="#"/.test(html)) fail(at('contains a placeholder href="#"'))
  for (const m of html.matchAll(/<(a|button)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
    const inner = m[2].replace(/<img[^>]*alt="([^"]+)"[^>]*>/g, '$1').replace(/<[^>]+>/g, '').trim()
    if (!inner && !/aria-label=/.test(m[0]) && !/aria-hidden="true"/.test(m[0])) fail(at(`${m[1]} with no accessible name: ${m[0].slice(0, 90)}`))
  }

  // Every internal link must resolve to a page, and #anchors must exist on it
  for (const m of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const href = m[1].replace(/&amp;/g, '&')
    if (/^(https?:|mailto:|tel:|#)/.test(href)) continue
    const [target, hash] = href.split('#')
    const clean = target.replace(/\/+$/, '') || '/'
    if (!pages.has(clean)) { fail(at(`link to "${href}" has no page`)); continue }
    if (hash && !ids.get(clean).has(hash)) fail(at(`link to "${href}": no element with id "${hash}"`))
  }
}

for (const [t, paths] of titles) if (paths.length > 1) fail(`duplicate title "${t}" on ${paths.join(', ')}`)
for (const [d, paths] of descs) if (paths.length > 1) fail(`duplicate description on ${paths.join(', ')}`)

// robots.txt and sitemap.xml
const robots = fs.existsSync(path.join(dist, 'robots.txt')) ? fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8') : ''
if (!/Sitemap: https:\/\/ikshvakusolutions\.com\/sitemap\.xml/.test(robots)) fail('robots.txt does not point at the sitemap')
if (/Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt blocks the whole site')
const sitemap = fs.existsSync(path.join(dist, 'sitemap.xml')) ? fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8') : ''
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
for (const r of ROUTES) if (!locs.includes(r.canonical)) fail(`sitemap is missing ${r.canonical}`)
for (const l of locs) if (!l.startsWith(SITE.url)) fail(`sitemap has a URL on another domain: ${l}`)
if (locs.length !== new Set(locs).size) fail('sitemap has duplicate URLs')

// 404 page
const nf = fs.existsSync(path.join(dist, '404.html')) ? fs.readFileSync(path.join(dist, '404.html'), 'utf8') : ''
if (!/noindex/.test(nf)) fail('404.html is not marked noindex')

console.log(`checked ${pages.size} pages, ${locs.length} sitemap URLs`)
for (const w of warnings) console.log(`  warning: ${w}`)
for (const e of errors) console.log(`  ERROR: ${e}`)
console.log(errors.length ? `\n${errors.length} error(s)` : '\nAll checks passed')
process.exit(errors.length ? 1 : 0)
