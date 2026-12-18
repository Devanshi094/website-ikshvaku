/**
 * Head tags for a route, in two forms that must always agree:
 *   renderHead(route)  → an HTML string, written into each page at build time
 *   applyHead(route)   → the same tags set live when someone navigates in the browser
 */
import { SITE } from './site.js'
import { jsonLdFor } from './routes.js'

const ROBOTS_INDEX = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
const ROBOTS_NOINDEX = 'noindex, nofollow'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** The tags as data: [kind, key, value]. One list drives both outputs. */
const tagsFor = (r) => {
    const robots = r.noindex ? ROBOTS_NOINDEX : ROBOTS_INDEX
    const list = [
        ['meta', 'name:description', r.description],
        ['meta', 'name:robots', robots],
        ['meta', 'property:og:type', r.ogType ?? 'website'],
        ['meta', 'property:og:site_name', SITE.name],
        ['meta', 'property:og:locale', 'en_IN'],
        ['meta', 'property:og:title', r.title],
        ['meta', 'property:og:description', r.description],
        ['meta', 'property:og:image', SITE.image],
        ['meta', 'property:og:image:alt', 'Ikshvaku Solutions: we turn slow manual work into software that runs itself'],
        ['meta', 'name:twitter:card', 'summary_large_image'],
        ['meta', 'name:twitter:title', r.title],
        ['meta', 'name:twitter:description', r.description],
        ['meta', 'name:twitter:image', SITE.image],
    ]
    if (r.canonical) {
        list.push(['link', 'canonical', r.canonical], ['meta', 'property:og:url', r.canonical])
    }
    return list
}

export function renderHead(r) {
    const parts = [`<title>${esc(r.title)}</title>`]
    for (const [kind, key, value] of tagsFor(r)) {
        if (kind === 'link') parts.push(`<link rel="${key}" href="${esc(value)}" />`)
        else {
            const [attr, name] = key.split(/:(.+)/)
            parts.push(`<meta ${attr}="${esc(name)}" content="${esc(value)}" />`)
        }
    }
    const ld = jsonLdFor(r)
    // "<" is escaped so no page text can ever close the script element
    if (ld) parts.push(`<script type="application/ld+json" id="ld-json">${ld.replace(/</g, '\\u003c')}</script>`)
    return parts.join('\n    ')
}

export function applyHead(r) {
    if (typeof document === 'undefined') return
    document.title = r.title
    const head = document.head

    for (const [kind, key, value] of tagsFor(r)) {
        if (kind === 'link') {
            let el = head.querySelector(`link[rel="${key}"]`)
            if (!el) {
                el = document.createElement('link')
                el.rel = key
                head.appendChild(el)
            }
            el.href = value
        } else {
            const [attr, name] = key.split(/:(.+)/)
            let el = head.querySelector(`meta[${attr}="${name}"]`)
            if (!el) {
                el = document.createElement('meta')
                el.setAttribute(attr, name)
                head.appendChild(el)
            }
            el.setAttribute('content', value)
        }
    }
    // No canonical or og:url on pages that must not be indexed
    if (!r.canonical) {
        head.querySelector('link[rel="canonical"]')?.remove()
        head.querySelector('meta[property="og:url"]')?.remove()
    }

    const ld = jsonLdFor(r)
    let script = head.querySelector('script#ld-json')
    if (ld) {
        if (!script) {
            script = document.createElement('script')
            script.type = 'application/ld+json'
            script.id = 'ld-json'
            head.appendChild(script)
        }
        script.textContent = ld
    } else script?.remove()
}
