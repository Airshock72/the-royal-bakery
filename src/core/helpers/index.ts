import type { Locale } from 'src/core/types'

const EN_PREFIX = '/en'

export const getLocaleFromPath = (pathname: string): Locale =>
  pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`) ? 'en' : 'ka'

/** Removes the locale prefix: '/en/menu' -> '/menu', '/en' -> '/'. */
export const stripLocale = (pathname: string): string =>
  getLocaleFromPath(pathname) === 'en' ? pathname.slice(EN_PREFIX.length) || '/' : pathname

/** Adds the locale prefix to a locale-less path such as '/', '/#visit' or '/menu'. */
export const localizePath = (path: string, locale: Locale): string => {
  if (locale === 'ka') return path
  return path === '/' || path.startsWith('/#') ? `${EN_PREFIX}${path.slice(1)}` : `${EN_PREFIX}${path}`
}

/** 3.5 -> '3.50', 12 -> '12'. Whole lari need no decimals. */
export const formatPrice = (price: number): string => Number.isInteger(price) ? String(price) : price.toFixed(2)
