import type { Locale, Localized } from 'src/core/types'

/** 0 is Monday, 6 is Sunday. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

export interface OpeningDay {
  day: Weekday
  /** 'hh:mm', or null when closed. */
  opens: string | null
  closes: string | null
}

export interface Review {
  author: string
  rating: number
  /** Exactly as written, in the original language. End with an ellipsis where the source is cut off. */
  text: string
  locale: Locale
}

interface Bakery {
  name: string
  /** The Georgian name as the bakery writes it on Instagram. */
  localName: string
  legalName: string
  phone: string
  phoneHref: string
  address: Localized
  addressShort: Localized
  structuredAddress: { street: string, locality: string, region: string, postalCode: string, countryCode: string }
  coordinates: { latitude: number, longitude: number }
  googleMapsUrl: string
  directionsUrl: string
  mapEmbedUrl: string
  instagramUrl: string
  instagramHandle: string
  instagramFollowers: number
  facebookUrl: string
  woltUrl: Localized
  glovoUrl: Localized
  /** The Wolt score, out of 10. */
  woltRating: { value: number, count: number }
  /** Google Maps stars, out of 5. */
  googleRating: { value: number, count: number }
  openingHours: Array<OpeningDay>
  /** Google Maps reviews, quoted with the reviewers' permission. Empty: the section shows the rating summary only. */
  reviews: Array<Review>
  usesStockPhotos: boolean
  isDemo: boolean
}

const COORDINATES = { latitude: 41.7961635, longitude: 44.8298849 }
/** The Google Maps listing id (0xb4c2ed759c3b5d9e). Searching by name lands on other businesses called Royal Bakery. */
const MAPS_CID = '13025234161696988574'

/** Every day from 09:00 to 22:00 except the days listed. */
const everyDayExcept = (closed: Array<Weekday>): Array<OpeningDay> =>
  ([0, 1, 2, 3, 4, 5, 6] as Array<Weekday>).map(day => closed.includes(day)
    ? { day, opens: null, closes: null }
    : { day, opens: '09:00', closes: '22:00' })

/**
 * Single source of truth for business facts. Never repeat these values in components.
 * Sources, read on 2026-12-19: Instagram @theroyalbakerytrb (name, bio, followers), the bakery's Wolt venue
 * (phone, menu, prices, rating) and its Google Maps listing (address, hours, rating), confirmed by the owner. Its pin matches the Google Maps listing to five decimal places.
 */
export const bakery: Bakery = {
  name: 'The Royal Bakery',
  localName: 'როიალ ბეიქერი',
  legalName: 'LLC Samepo Satskhobi Royal Bakery',

  phone: '+995 595 85 85 94',
  phoneHref: 'tel:+995595858594',

  // Confirmed by the owner. Wolt lists the same pin as "Gldani, 3 m/r, 17 building".
  address: {
    ka: 'ქერჩის ქუჩა 28, გლდანი, თბილისი 0167',
    en: 'Kerchi Street 28, Gldani, Tbilisi 0167, Georgia'
  },
  addressShort: {
    ka: 'ქერჩის ქ. 28, გლდანი',
    en: 'Kerchi St 28, Gldani'
  },
  structuredAddress: {
    street: 'Kerchi Street 28',
    locality: 'Tbilisi',
    region: 'Gldani',
    postalCode: '0167',
    countryCode: 'GE'
  },
  coordinates: COORDINATES,

  googleMapsUrl: 'https://www.google.com/maps/place/The+Royal+Bakery/@41.796124,44.829835,17z/data=!4m6!3m5!1s0x40446d7cea9ca843:0xb4c2ed759c3b5d9e!8m2!3d41.7961635!4d44.8298849!16s%2Fg%2F11v0tn87hr',
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${COORDINATES.latitude},${COORDINATES.longitude}`,
  mapEmbedUrl: `https://www.google.com/maps?cid=${MAPS_CID}&z=16&output=embed`,

  instagramUrl: 'https://www.instagram.com/theroyalbakerytrb/',
  instagramHandle: '@theroyalbakerytrb',
  instagramFollowers: 12300,
  facebookUrl: 'https://www.facebook.com/TheRoyalBakeryTRB',

  woltUrl: {
    ka: 'https://wolt.com/ka/geo/tbilisi/venue/royalbakery',
    en: 'https://wolt.com/en/geo/tbilisi/venue/royalbakery'
  },
  glovoUrl: {
    ka: 'https://glovoapp.com/ka/ge/tbilisi/stores/royal-bakery-tbilisi',
    en: 'https://glovoapp.com/en/ge/tbilisi/stores/royal-bakery-tbilisi'
  },
  woltRating: { value: 8.6, count: 20 },
  // Both read on 2026-12-19. They do not update themselves: recheck them from time to time.
  googleRating: { value: 5, count: 8 },

  // From the Google Maps listing, confirmed by the owner: open every day but Wednesday.
  openingHours: everyDayExcept([2]),

  reviews: [],

  usesStockPhotos: true,
  isDemo: true
}
