// Relative imports only: vite.config.ts loads this file too, where the src/ alias does not exist yet.
import { bakery } from '../../data/bakery.ts'
import { menu } from '../../data/menu.ts'
import { localizePath } from '../helpers/index.ts'
import { en } from '../i18n/en.ts'
import { ka } from '../i18n/ka.ts'
import type { Locale } from '../types/index.ts'

const dictionaries = { ka, en }

export const LOCALES: Array<Locale> = ['ka', 'en']

/** Every page a search engine should know, without the language prefix. */
export const PAGES: Array<string> = ['/', '/menu']

const SCHEMA_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export interface PageSeo {
  title: string
  description: string
}

export const getPageSeo = (page: string, locale: Locale): PageSeo => {
  const { seo } = dictionaries[locale]

  return page === '/menu'
    ? { title: seo.menuTitle, description: seo.menuDescription }
    : { title: seo.title, description: seo.description }
}

/** Only confirmed facts belong here. The Wolt score stays out: search engines reject self-published ratings. */
export const getStructuredData = (siteUrl: string, page: string, locale: Locale): object => {
  const { nav, seo } = dictionaries[locale]
  const bakeryId = `${siteUrl}/#bakery`
  const menuId = `${siteUrl}/#menu`
  const getUrl = (path: string) => siteUrl + localizePath(path, locale)

  const business = {
    '@type': 'Bakery',
    '@id': bakeryId,
    name: bakery.name,
    alternateName: [bakery.localName, 'Royal Bakery'],
    legalName: bakery.legalName,
    description: seo.description,
    url: getUrl('/'),
    image: `${siteUrl}/images/og-image.jpg`,
    logo: `${siteUrl}/icon-512.png`,
    telephone: bakery.phone.replace(/\s/g, ''),
    priceRange: '₾',
    currenciesAccepted: 'GEL',
    servesCuisine: ['Georgian', 'Bakery', 'Desserts'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: bakery.structuredAddress.street,
      addressLocality: bakery.structuredAddress.locality,
      addressRegion: bakery.structuredAddress.region,
      postalCode: bakery.structuredAddress.postalCode,
      addressCountry: bakery.structuredAddress.countryCode
    },
    geo: { '@type': 'GeoCoordinates', ...bakery.coordinates },
    hasMap: bakery.googleMapsUrl,
    openingHoursSpecification: bakery.openingHours
      .filter(({ opens }) => opens)
      .map(({ day, opens, closes }) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: SCHEMA_DAYS[day], opens, closes })),
    hasMenu: { '@id': menuId },
    potentialAction: { '@type': 'OrderAction', target: bakery.woltUrl[locale] },
    sameAs: [bakery.instagramUrl, bakery.facebookUrl, bakery.woltUrl.en, bakery.glovoUrl.en]
  }

  const website = { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: bakery.name, url: `${siteUrl}/`, inLanguage: LOCALES }

  const menuPage = page === '/menu' && [
    {
      '@type': 'Menu',
      '@id': menuId,
      name: seo.menuTitle,
      url: getUrl('/menu'),
      inLanguage: locale,
      hasMenuSection: menu.map(category => ({
        '@type': 'MenuSection',
        name: category.name[locale],
        description: category.description[locale],
        hasMenuItem: category.items.map(item => ({
          '@type': 'MenuItem',
          name: item.name[locale],
          ...item.description && { description: item.description[locale] },
          image: `${siteUrl}/images/${item.slug}-800.webp`,
          offers: { '@type': 'Offer', price: item.price.toFixed(2), priceCurrency: 'GEL' }
        }))
      }))
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: nav.home, item: getUrl('/') },
        { '@type': 'ListItem', position: 2, name: nav.menu, item: getUrl('/menu') }
      ]
    }
  ]

  return { '@context': 'https://schema.org', '@graph': [business, website, ...menuPage || []] }
}
