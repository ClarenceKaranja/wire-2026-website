import type {APIRoute} from 'astro'
import {fetchContent, Q} from '../lib/content'

const PAGES = ['/', '/editions', '/about', '/contact', '/2026', '/2026/programme', '/2026/outcomes', '/2026/presentations', '/2026/gender-survey', '/2026/documents', '/2026/gallery', '/2027', '/privacy', '/terms']

export const GET: APIRoute = async ({site}) => {
  const data = await fetchContent<{albums: Array<{slug: string; _updatedAt?: string}>}>(Q.SITEMAP_QUERY)
  const urls = [
    ...PAGES.map((p) => ({loc: new URL(p, site).toString()})),
    ...(data.albums ?? []).map((a) => ({loc: new URL(`/2026/gallery/${a.slug}`, site).toString(), lastmod: a._updatedAt})),
  ]
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`
  return new Response(xml, {headers: {'Content-Type': 'application/xml; charset=utf-8'}})
}
