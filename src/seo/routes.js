/**
 * The single source of truth for every indexable URL: its title, description,
 * breadcrumb trail and structured data. The build script uses it to write the
 * HTML, sitemap and robots.txt; the browser uses it to keep the head correct
 * when someone navigates between pages.
 *
 * Plain JavaScript with no JSX, so Node can import it during the build.
 */
import { SITE } from './site.js'
import { SERVICE_PAGES } from '../content/seoPages.js'
import { BLOG_POSTS } from '../content/blogPosts.js'

const url = (path) => (path === '/' ? `${SITE.url}/` : `${SITE.url}${path}`)
const ORG_ID = `${SITE.url}/#organization`
const WEBSITE_ID = `${SITE.url}/#website`

/** The business itself. Everything on it comes from SITE (src/seo/site.js). */
const organization = () => ({
    '@type': ['ProfessionalService', 'Organization'],
    '@id': ORG_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: SITE.logo,
    image: SITE.image,
    description: SITE.description,
    foundingDate: SITE.founded,
    email: SITE.email,
    telephone: SITE.telephone,
    address: { '@type': 'PostalAddress', ...SITE.address },
    openingHours: SITE.openingHours,
    areaServed: SITE.areaServed.map((name) => ({ '@type': name === 'India' ? 'Country' : 'Place', name })),
    contactPoint: [
        { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, telephone: SITE.telephone, areaServed: 'IN', availableLanguage: ['English', 'Hindi'] },
    ],
})

const orgRef = { '@id': ORG_ID }

const website = () => ({
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE.url}/`,
    name: SITE.name,
    publisher: orgRef,
    inLanguage: 'en-IN',
})

const breadcrumbs = (trail) => ({
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: url(item.path),
    })),
})

const faqSchema = (faqs) => ({
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

const HOME = { name: 'Home', path: '/' }

/** Builds one route record. `schema` is a list of JSON-LD nodes. */
const route = (path, meta, trail, schema = [], extra = {}) => ({
    path,
    canonical: url(path),
    title: meta.title,
    description: meta.description,
    ogType: meta.ogType ?? 'website',
    trail,
    schema,
    changefreq: extra.changefreq ?? 'monthly',
    priority: extra.priority ?? 0.6,
    lastmod: extra.lastmod,
    ...extra,
})

const staticRoutes = () => [
    route(
        '/',
        {
            title: 'Ikshvaku Solutions | AI & Software Development, Vasai West',
            description:
                'Enterprise AI, custom software, ERP, CRM, data engineering and cloud, led end to end by a senior architect. Based in Vasai West, Maharashtra.',
        },
        [HOME],
        [organization(), website()],
        { priority: 1.0, changefreq: 'weekly' }
    ),
    route(
        '/services',
        {
            title: 'Software & AI Development Services | Ikshvaku Solutions',
            description:
                'Six lines of work from one team: AI and automation, data engineering, backend and SaaS, cloud and DevOps, e-commerce, and staff augmentation.',
        },
        [HOME, { name: 'Services', path: '/services' }],
        [{ '@type': 'CollectionPage', name: 'Software & AI Development Services', url: url('/services'), isPartOf: { '@id': WEBSITE_ID }, about: orgRef }],
        { priority: 0.9 }
    ),
    route(
        '/projects',
        {
            title: 'Projects & Client Case Studies | Ikshvaku Solutions',
            description:
                'Eight client stories and twenty documented systems: regulatory automation, document intelligence, financial AI, card platforms, analytics and e-commerce.',
        },
        [HOME, { name: 'Projects', path: '/projects' }],
        [{ '@type': 'CollectionPage', name: 'Projects & Client Case Studies', url: url('/projects'), isPartOf: { '@id': WEBSITE_ID }, about: orgRef }],
        { priority: 0.8 }
    ),
    route(
        '/about',
        {
            title: 'About Ikshvaku Solutions | Senior-Led Engineering Team',
            description:
                'Founded in 2019, Ikshvaku Solutions is an engineering team that companies call when a problem is too risky, too manual or too big for their own team.',
        },
        [HOME, { name: 'About', path: '/about' }],
        [{ '@type': 'AboutPage', name: 'About Ikshvaku Solutions', url: url('/about'), isPartOf: { '@id': WEBSITE_ID }, about: orgRef }],
        { priority: 0.6 }
    ),
    route(
        '/contact',
        {
            title: 'Contact Ikshvaku Solutions | Software Company in Vasai West',
            description:
                'Send us the problem, not the specification. Call, email or message Ikshvaku Solutions in Vasai West, Maharashtra. A senior architect replies with a plan.',
        },
        [HOME, { name: 'Contact', path: '/contact' }],
        [organization(), { '@type': 'ContactPage', name: 'Contact Ikshvaku Solutions', url: url('/contact'), isPartOf: { '@id': WEBSITE_ID }, about: orgRef }],
        { priority: 0.8 }
    ),
    route('/privacy', { title: 'Privacy Policy | Ikshvaku Solutions', description: 'How the Ikshvaku Solutions website handles information you send us and what third-party services it uses.' }, [HOME, { name: 'Privacy', path: '/privacy' }], [], { priority: 0.2, changefreq: 'yearly' }),
    route('/terms', { title: 'Terms of Use | Ikshvaku Solutions', description: 'The terms that apply to your use of the Ikshvaku Solutions website, including how our content and client names may be used.' }, [HOME, { name: 'Terms', path: '/terms' }], [], { priority: 0.2, changefreq: 'yearly' }),
]

const serviceRoutes = () =>
    SERVICE_PAGES.map((s) => {
        const path = `/services/${s.slug}`
        const trail = [HOME, { name: 'Services', path: '/services' }, { name: s.name, path }]
        return route(
            path,
            { title: s.title, description: s.description },
            trail,
            [
                {
                    '@type': 'Service',
                    name: s.name,
                    description: s.description,
                    url: url(path),
                    serviceType: s.name,
                    provider: orgRef,
                    areaServed: SITE.areaServed.map((name) => ({ '@type': name === 'India' ? 'Country' : 'Place', name })),
                },
                faqSchema(s.faqs),
            ],
            { priority: 0.8 }
        )
    })

const blogRoutes = () => [
    route(
        '/blog',
        {
            title: 'Software, ERP & AI Automation Guides | Ikshvaku Solutions',
            description:
                'Practical guides on custom software cost, ERP, inventory automation, AI for small businesses and OCR document processing, from the team that builds them.',
        },
        [HOME, { name: 'Blog', path: '/blog' }],
        [{ '@type': 'Blog', name: 'Ikshvaku Solutions Guides', url: url('/blog'), publisher: orgRef }],
        { priority: 0.7, changefreq: 'weekly' }
    ),
    ...BLOG_POSTS.map((p) => {
        const path = `/blog/${p.slug}`
        return route(
            path,
            { title: p.metaTitle, description: p.description, ogType: 'article' },
            [HOME, { name: 'Blog', path: '/blog' }, { name: p.title, path }],
            [
                {
                    '@type': 'BlogPosting',
                    headline: p.title,
                    description: p.description,
                    image: SITE.image,
                    datePublished: p.published,
                    dateModified: p.published,
                    author: orgRef,
                    publisher: orgRef,
                    mainEntityOfPage: { '@type': 'WebPage', '@id': url(path) },
                    inLanguage: 'en-IN',
                },
            ],
            { priority: 0.6, changefreq: 'yearly', lastmod: p.published }
        )
    }),
]

/** Every page that should be indexed, in sitemap order. */
export const ROUTES = [...staticRoutes(), ...serviceRoutes(), ...blogRoutes()]

const BY_PATH = Object.fromEntries(ROUTES.map((r) => [r.path, r]))

export const getRoute = (path) => BY_PATH[path.replace(/\/+$/, '') || '/']

/** Served for unknown URLs. Never indexed. */
export const NOT_FOUND = {
    path: '/404',
    title: 'Page not found | Ikshvaku Solutions',
    description: 'This page does not exist. Go back to the Ikshvaku Solutions home page.',
    ogType: 'website',
    canonical: undefined,
    trail: [],
    schema: [],
    noindex: true,
}

/** The JSON-LD for a page as one @graph, ready to embed. */
export const jsonLdFor = (r) => {
    const graph = [...r.schema]
    if (r.trail.length > 1) graph.push(breadcrumbs(r.trail))
    return graph.length ? JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) : ''
}
