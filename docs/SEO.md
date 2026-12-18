# SEO guide: Ikshvaku Solutions

Everything about how this site is built for search, how to keep it healthy, and what still needs a human.
No rankings are promised or implied anywhere. This work builds the foundations that let the site compete.

## 1. How the site is built (important)

This is a **Vite + React** site, not Next.js. Before this work it was a client-rendered single-page app:
every URL returned the same empty HTML shell and the same `<title>`, and content only appeared after
JavaScript ran. Search engines that do not run JavaScript (Bing, AI search, link previews) saw nothing.

It is now **prerendered at build time**. `npm run build` does three things:

1. `vite build`: builds the browser app.
2. `vite build --ssr`: builds a server copy of the same app.
3. `node scripts/prerender.mjs`: renders every page to real HTML in `dist/`, with that page's own
   title, description, canonical URL, Open Graph tags and JSON-LD. It also writes `robots.txt`,
   `sitemap.xml` and `404.html`.

Visitors still get the full animated experience: the browser attaches the interactive layer to the HTML.
Vercel runs `npm run build` automatically, so nothing changes in how you deploy.

## 2. Initial audit (before any changes)

| Priority | Finding |
|---|---|
| Critical | Empty HTML for every route; one shared title for all pages |
| Critical | No `robots.txt` and no sitemap (both URLs returned the home page with status 200) |
| Critical | Soft 404s: every made-up URL returned 200 with the home page |
| High | No canonical tags, no structured data, one meta description for the whole site |
| High | No pages for local, per-service or informational searches |
| Medium | Unused font (Caveat) downloaded; screenshots had no width/height (layout shift); ~640 KB single JS file |
| Medium | Several small grey text styles below the 4.5:1 contrast ratio |
| OK | One H1 per page, logical headings, working internal links, `lang="en"`, social preview image |

## 3. What was implemented

**Technical SEO**: per-page title, description, canonical, robots, Open Graph and Twitter tags;
`robots.txt`; `sitemap.xml` (21 URLs); a real 404 page with a 404 status and `noindex`; breadcrumbs
(visible and as JSON-LD); semantic headings; image alt text and dimensions; internal linking through the
menu, footer, hub pages and in-page links; structured data (below); clean URLs without trailing slashes.

**Structured data (Schema.org)**: `ProfessionalService`/`Organization` (name, address, phone, email,
hours, areas served, logo, founding year), `WebSite`, `BreadcrumbList`, `Service`, `FAQPage` (only where the
questions are visible on the page), `BlogPosting`, `ContactPage`, `AboutPage`, `CollectionPage`, `Blog`.
There are **no** ratings, reviews, prices or invented addresses anywhere.

**Performance**: fonts load without blocking first paint and the unused font was removed; screenshots are
smaller (579 KB to 338 KB) and reserve their space (layout shift is about 0); the stylesheet is inlined into each
page so first paint does not wait for a second request; the JavaScript is split so the animation libraries cache
separately; the page is visible from the prerendered HTML before the interactive layer attaches.

**Lazy hydration**: sections far below the screen (the Projects stories, the Services sections, the footer and
two home sections) stay as plain HTML until you scroll near them, so React does no work for parts nobody has
reached (`src/components/story/Deferred.jsx`). Headlines are split into animated words only as they approach the
screen. Pinned and horizontally scrolling sections are deliberately **not** deferred, because they change the
page height when they come to life.

All animations were kept. Things that were tried and rejected because they measurably made it worse:
mounting diagrams only on approach (added layout shift) and `content-visibility` (lower scores).

## 4. Keyword map

Search volumes are deliberately **not** listed: they are unverified here. Check them in Google Search Console
(Performance → Queries) and Google Keyword Planner before investing further.

| Page | Primary keyword | Secondary keywords |
|---|---|---|
| `/` | Ikshvaku Solutions (brand), software development company in Vasai | AI and custom software development, IT company in Vasai West |
| `/contact` | software company in Vasai West | contact, start a software project; lists the areas served (Vasai, Virar, Nalasopara, Palghar, Mumbai) |
| `/services` | software and AI development services | IT services (hub page) |
| `/services/custom-software-development` | custom software development | custom software company, bespoke software |
| `/services/ai-development-automation` | AI development company / AI automation | AI integration services, business automation software, OCR software development, document processing automation |
| `/services/erp-software-development` | ERP software development | custom ERP development |
| `/services/crm-development` | CRM development | custom CRM software, Salesforce integration |
| `/services/web-application-development` | web application development | web app development company, WordPress development |
| `/services/shopify-development` | Shopify development in India | Shopify theme development |
| `/services/cloud-devops-services` | cloud and DevOps services | Airflow, CI/CD, AWS Azure GCP |
| `/blog/custom-software-development-cost-in-india` | custom software development cost in India | software development pricing |
| `/blog/erp-software-for-manufacturing-companies` | ERP software for manufacturing companies | manufacturing software development |
| `/blog/inventory-management-automation` | inventory management automation | stock management software |
| `/blog/ai-automation-for-small-and-medium-businesses` | AI automation for small and medium businesses | AI for SMEs |
| `/blog/custom-erp-vs-ready-made-erp` | custom ERP vs ready-made ERP | build vs buy ERP |
| `/blog/ocr-and-document-processing-automation` | OCR and document processing automation | OCR for business |

\* "Near me" searches depend mainly on Google Business Profile, not on page content. See manual tasks.

Local searches (Vasai, Virar, Mumbai) are served by the home and contact pages, the structured data and Google
Business Profile instead of one page per town, which avoids near-duplicate pages. Service pages own *what we build*,
blog posts own *informational / how-to* searches. The OCR service keyword lives on the AI service page, while the
OCR article answers the how-it-works question, so the two do not compete for the same intent.

## 5. New pages

| Type | Pages |
|---|---|
| Service (7) | custom software, AI & automation, ERP, CRM, web applications, Shopify, cloud & DevOps |
| Blog (7) | index plus six articles |
| Utility | real 404 page |

**Location pages were deliberately not created.** Three separate Vasai / Virar / Mumbai pages were built and then
removed at the owner's request. Local relevance now comes from: "Vasai West" in the home and contact titles and
descriptions, the address on the contact page with a "Where we work" list of areas, the `areaServed` structured
data, and (the biggest lever) a Google Business Profile.

**Not created: Mobile App Development.** The portfolio has no mobile-app projects, and the brief says not to
publish unsupported claims. Add it when there is real evidence to show (see "adding a page").

## 6. Files

Created: `scripts/prerender.mjs`, `scripts/validate-seo.mjs`, `src/entry-server.jsx`, `src/seo/{site,routes,head}.js`,
`src/content/{seoPages,blogPosts}.js`, `src/pages/{ServiceLandingPage,BlogPages,NotFoundPage}.jsx`,
`src/components/seo/{Breadcrumbs,Faq}.jsx`, `public/logo.png`, `docs/SEO.md`.

Modified: `index.html`, `vite.config.js`, `package.json`, `vercel.json`, `.gitignore`, `public/.htaccess`,
`public/_redirects`, `src/main.jsx`, `src/App.jsx`, `src/components/{Navbar,Footer}.jsx`,
`src/components/story/{Frame.jsx,shots.js}`, `src/pages/{HomePage,ServicesPage,ProjectsPage}.jsx`,
`src/hooks/useCycle.js`, `src/index.css` (contrast), and grey-text classes across components.

## 7. Check it yourself

```
npm run build
node scripts/validate-seo.mjs
```

The validator checks every page for: title, description, canonical, indexability, exactly one H1, real words in
the HTML, valid JSON-LD, no rating/review markup, image alt text, links that resolve (including `#anchors`),
duplicate titles or descriptions, the sitemap, `robots.txt` and the 404 page.

## 8. Google Search Console: step by step

1. Go to <https://search.google.com/search-console> and sign in with the Google account that should own this.
2. **Add property** → choose **Domain** → enter `ikshvakusolutions.com`. Google shows a TXT record.
3. Add that TXT record in the DNS settings of wherever the domain is registered (not in Vercel's project
   settings unless Vercel manages your DNS). Wait a few minutes and click **Verify**.
4. Open **Sitemaps** → enter `sitemap.xml` → **Submit**. It should report 21 discovered URLs.
5. Open **URL Inspection**, paste `https://ikshvakusolutions.com/`, and **Request indexing**. Repeat for the three
   location pages and the service pages. (There is a daily limit; do the most important first.)
6. Open **Pages** after a few days to see which URLs are indexed and why any are not.
7. Check **Experience → Core Web Vitals** after a few weeks, once there is field data.
8. Also verify the site in **Bing Webmaster Tools** (you can import from Search Console).

## 9. Deployment

Nothing changes: `git push` to the repository Vercel watches, and Vercel runs `npm run build`.
`vercel.json` serves the prerendered files and returns the real 404 page for unknown URLs.
Do not add a catch-all rewrite to `index.html`; that would bring back the soft-404 problem.

After deploying, confirm: `/robots.txt` and `/sitemap.xml` open as text and XML (not the home page), a made-up URL
shows the 404 page, and View Source on `/services/erp-software-development` shows the page's own `<h1>` and `<title>`.

## 10. Remaining manual tasks

**Confirm before relying on them**
- **Service areas.** The contact page and structured data name Vasai, Virar, Nalasopara, Palghar and Mumbai as areas
  served, as given in the brief. Confirm each is accurate. The site says the office is in Vasai West and does **not**
  claim an office elsewhere.
- **Business details.** Address, phone, email and hours in `src/seo/site.js` come from the contact page. Keep them
  identical everywhere, including Google Business Profile.
- **Blog authorship and dates.** Articles are credited to Ikshvaku Solutions and dated 17 December 2026. Review them
  for accuracy against how you actually work, then add named authors if you prefer.
- **Privacy and Terms** are drafts. Have someone qualified review them.

**Highest-impact off-site work**
1. **Create and verify a Google Business Profile** for the Vasai West office (as a service-area or office listing,
   following Google's rules). This matters more for "near me" and map results than anything on the page. Use the same
   name, address and phone exactly as in `site.js`. Add photos and services.
2. **Add the LinkedIn company page (and any other real profiles)** to `sameAs` in `routes.js` once they exist.
3. **Earn real links**: client case study pages (with permission), partner directories, local business directories,
   industry listings, and guest articles.
4. **Ask clients for Google reviews** (never write or buy them). Only add `aggregateRating` markup if real reviews are
   displayed on the page.
5. **Get client permission** for the named clients and logos shown on the site.
6. **Mobile App Development page**: add once there is real work to show.

**Ongoing**
- Publish one useful article a month, from real customer questions. Link each to the relevant service page.
- Add real, numbered results to case studies when clients allow it (the strongest trust signal currently missing).
- Review Search Console monthly: queries, pages not indexed, and Core Web Vitals.

## 11. Adding a page later

- **Service or location page:** add an entry to `SERVICE_PAGES` or `LOCATION_PAGES` in `src/content/seoPages.js`.
- **Blog article:** add an entry to `BLOG_POSTS` in `src/content/blogPosts.js`.
- **Any other page:** add a `<Route>` in `src/App.jsx` and a `route(...)` entry in `src/seo/routes.js`.

Titles and descriptions, the sitemap, breadcrumbs and structured data all come from `routes.js`, so the page
appears everywhere it should after the next `npm run build`. Keep titles under about 60 characters and
descriptions under about 160. The validator warns when they are not.
