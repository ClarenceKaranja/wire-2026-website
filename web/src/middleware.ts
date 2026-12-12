import {defineMiddleware} from 'astro:middleware'
import {PUBLIC_SANITY_STUDIO_URL} from 'astro:env/client'
import {isValidPreviewToken, PREVIEW_COOKIE} from './lib/preview.server'

const frameAncestors = ["'self'", 'https://*.sanity.studio', PUBLIC_SANITY_STUDIO_URL].filter(Boolean).join(' ')

// Content-Security-Policy: where pages may load scripts, images, frames and so on from.
// Keep this in step with public/_headers (pre-built pages get their headers from there).
// - Inline scripts and style="" attributes are allowed: Astro inlines small scripts and the
//   charts/hero use inline styles. Scripts from other websites are still blocked.
// - static.cloudflareinsights.com: Cloudflare Web Analytics, which Cloudflare adds to every page.
// - cdn.sanity.io: pictures and files uploaded in Sanity.
// - youtube-nocookie.com: the WIRE 2027 invitation video on /2027.
// The content editor (/studio) and files that are not web pages (PDFs, sitemap) keep the
// shorter policy below: Sanity Studio talks to many Sanity addresses and manages its own
// security, and PDFs should open in every browser's viewer exactly as before.
const SITE_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.sanity.io",
  "font-src 'self' data:",
  "media-src 'self' https://cdn.sanity.io",
  "connect-src 'self' https://cloudflareinsights.com",
  'frame-src https://www.youtube-nocookie.com https://www.youtube.com',
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "form-action 'self'",
  `frame-ancestors ${frameAncestors}`,
  "base-uri 'self'",
  "object-src 'none'",
].join('; ')
const BASIC_CSP = `frame-ancestors ${frameAncestors}; base-uri 'self'; object-src 'none'`
const isStudio = (pathname: string) => pathname === '/studio' || pathname.startsWith('/studio/')

// Tell browsers to always use https:// for wireforum.org (180 days). Not for subdomains
// and not on the browsers' preload list, so it is easy to undo by removing this line.
const HSTS = 'max-age=15552000'

// Old addresses from the single-event site (December 2026: the site became
// wireforum.org with one section per year). Links already sent out keep working.
// Keys are the first part of the old path; see also `redirects` in astro.config.mjs.
// `keepRest` carries the rest of the path over (old album links).
const MOVED: Record<string, {to: string; keepRest?: boolean}> = {
  agenda: {to: '/2026/programme'},
  programme: {to: '/2026/programme'},
  downloads: {to: '/2026/documents'},
  resources: {to: '/2026/documents'},
  gallery: {to: '/2026/gallery', keepRest: true},
  announcements: {to: '/2026/outcomes'},
  'participant-information': {to: '/2026'},
  'ram-timetable': {to: '/2026'},
}

export const movedTo = (pathname: string): string | undefined => {
  const [, first, ...rest] = pathname.split('/')
  const moved = MOVED[first]
  if (!moved) return undefined
  const tail = moved.keepRest ? rest.filter(Boolean).join('/') : ''
  return tail ? `${moved.to}/${tail}` : moved.to
}

export const onRequest = defineMiddleware(async (context, next) => {
  const moved = context.isPrerendered ? undefined : movedTo(context.url.pathname)
  if (moved) return context.redirect(moved, 301)

  context.locals.preview = context.isPrerendered ? false : isValidPreviewToken(context.cookies.get(PREVIEW_COOKIE)?.value)

  const response = await next()
  const headers = response.headers

  headers.set('X-Content-Type-Options', 'nosniff')
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()')
  // Only the site itself and Sanity Studio (for editor previews) may show the site in a frame.
  const isPage = (headers.get('Content-Type') ?? 'text/html').startsWith('text/html')
  headers.set('Content-Security-Policy', isPage && !isStudio(context.url.pathname) ? SITE_CSP : BASIC_CSP)
  // Browsers ignore this header on plain http:// (local development).
  headers.set('Strict-Transport-Security', HSTS)

  if (__NOINDEX__) headers.set('X-Robots-Tag', 'noindex, nofollow')

  if (context.isPrerendered) return response

  // Caching (Netlify only; Cloudflare ignores the Netlify-* headers and renders
  // every visit fresh): published pages are cached on Netlify's CDN for 60 seconds and then
  // refreshed in the background, so Sanity changes appear without a rebuild.
  // Editor previews (drafts) are never cached.
  headers.set('Netlify-Vary', `cookie=${PREVIEW_COOKIE}`)
  if (context.url.pathname.startsWith('/api/') || context.locals.preview || response.status >= 500) {
    headers.set('Cache-Control', 'private, no-store')
    headers.set('Netlify-CDN-Cache-Control', 'no-store')
    if (context.locals.preview) headers.set('X-Robots-Tag', 'noindex, nofollow')
  } else if (!headers.has('Cache-Control')) {
    headers.set('Cache-Control', 'public, max-age=0, must-revalidate')
    headers.set('Netlify-CDN-Cache-Control', 'public, durable, s-maxage=60, stale-while-revalidate=604800')
    headers.set('Netlify-Cache-Tag', 'content')
  }
  return response
})
