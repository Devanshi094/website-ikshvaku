// Real screenshots from the 2026 portfolio and live captures, resolved at build time
const files = import.meta.glob('../../assets/work/*.webp', { eager: true, query: '?url', import: 'default' })

export const SHOTS = Object.fromEntries(
    Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url])
)

// Pixel sizes of each file. Setting width and height lets the browser reserve the
// space before the image arrives, which keeps the layout from shifting.
const LIVE = { width: 900, height: 563 }
export const SHOT_SIZES = {
    augmntx: { width: 900, height: 563 },
    'beautybarn-assistant': { width: 400, height: 577 },
    'beautybarn-insights': { width: 900, height: 506 },
    'ritual-calculator': { width: 800, height: 600 },
    'ritual-landing': { width: 800, height: 600 },
    'site-dancedesign': LIVE,
    'site-ittusa': LIVE,
    'site-justlove': LIVE,
    'site-psprojects': LIVE,
    'site-rohit': LIVE,
    'site-traveltorevel': LIVE,
    'site-wmark': LIVE,
    'site-yolo': LIVE,
}
