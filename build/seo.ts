import type { Plugin } from 'vite'
import { localizePath } from '../src/core/helpers/index.ts'
import { getPageSeo, getStructuredData, LOCALES, PAGES } from '../src/core/seo/index.ts'
import type { Locale } from '../src/core/types/index.ts'

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** '/' -> 'index.html', '/en' -> 'en.html', '/en/menu' -> 'en/menu.html'. */
const getFileName = (path: string) => path === '/' ? 'index.html' : `${path.slice(1)}.html`

const getAlternates = (siteUrl: string, page: string) => [
  ...LOCALES.map(locale => ({ language: locale as string, href: siteUrl + localizePath(page, locale) })),
  { language: 'x-default', href: siteUrl + localizePath(page, 'ka') }
]

const renderPage = (template: string, siteUrl: string, page: string, locale: Locale) => {
  const { title, description } = getPageSeo(page, locale)
  const url = siteUrl + localizePath(page, locale)
  const setMeta = (html: string, key: string, content: string) =>
    html.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*`), (_, start: string) => start + escape(content))

  let html = template
    .replace(/<html lang="[^"]*"/, `<html lang="${locale}"`)
    .replace(/<title>[^<]*/, () => `<title>${escape(title)}`)
  html = setMeta(html, 'description', description)
  html = setMeta(html, 'og:title', title)
  html = setMeta(html, 'og:description', description)
  html = setMeta(html, 'og:locale', locale === 'ka' ? 'ka_GE' : 'en_US')
  html = setMeta(html, 'twitter:title', title)
  html = setMeta(html, 'twitter:description', description)
  if (!siteUrl) return html

  // "<" is escaped, so no text can close the script element.
  const data = JSON.stringify(getStructuredData(siteUrl, page, locale)).replace(/</g, '\\u003c')
  const links = [
    `<link rel="canonical" href="${url}" />`,
    ...getAlternates(siteUrl, page).map(({ language, href }) => `<link rel="alternate" hreflang="${language}" href="${href}" />`),
    `<meta property="og:url" content="${url}" />`
  ]
  return html
    .replace(/(id="structured-data">)/, (start: string) => start + data)
    .replace('</head>', () => `  ${links.join('\n    ')}\n  </head>`)
}

const renderSitemap = (siteUrl: string) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.flatMap(page => LOCALES.map(locale => `  <url>
    <loc>${siteUrl}${localizePath(page, locale)}</loc>
${getAlternates(siteUrl, page).map(({ language, href }) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${href}" />`).join('\n')}
  </url>`)).join('\n')}
</urlset>
`

/**
 * Writes an HTML file with its own head for every page and language, so link previews and crawlers
 * that do not run JavaScript see the right one. Also writes 404.html, robots.txt and sitemap.xml.
 */
const seo = (siteUrl: string): Plugin => ({
  name: 'royal-bakery-seo',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const index = bundle['index.html']
    if (index?.type !== 'asset') this.error('index.html is missing from the build')
    const template = String(index.source)

    PAGES.forEach(page => LOCALES.forEach((locale) => {
      const fileName = getFileName(localizePath(page, locale))
      const source = renderPage(template, siteUrl, page, locale)
      if (fileName === 'index.html') index.source = source
      else this.emitFile({ type: 'asset', fileName, source })
    }))

    this.emitFile({ type: 'asset', fileName: '404.html', source: template.replace('content="index, follow"', 'content="noindex"') })
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${siteUrl && `\nSitemap: ${siteUrl}/sitemap.xml\n`}` })

    if (siteUrl) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: renderSitemap(siteUrl) })
    else this.warn('VITE_SITE_URL is empty: no sitemap, canonical or hreflang links in the built files.')
  }
})

export default seo
