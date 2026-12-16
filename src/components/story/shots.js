// Real screenshots from the 2026 portfolio, resolved at build time
const files = import.meta.glob('../../assets/work/*.webp', { eager: true, query: '?url', import: 'default' })

export const SHOTS = Object.fromEntries(
    Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url])
)
