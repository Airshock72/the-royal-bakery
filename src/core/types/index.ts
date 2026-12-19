import type { ComponentType } from 'react'

export type Locale = 'ka' | 'en'

export type Localized = Record<Locale, string>

export interface RouteType {
  /** Relative to the locale root: '' is the home page, 'menu' the full menu. */
  path: string
  element: ComponentType
}
