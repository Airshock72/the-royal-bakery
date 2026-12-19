import type { Localized } from 'src/core/types'

export interface ImageAsset {
  /** File name in /public/images without the "-<width>.webp" suffix. */
  file: string
  widths: Array<number>
  /** Intrinsic height / width. */
  ratio: number
  alt: Localized
  /** Stock photography, not the bakery's own. Credits are in CLAUDE.md. */
  isStock?: boolean
}

const WIDE = { widths: [800, 1200], ratio: 2 / 3 }
const LANDSCAPE = { widths: [800, 1600], ratio: 2 / 3, isStock: true }

/**
 * Photos that are not a single menu item. Menu items use ProductImage with their slug.
 * Replace a photo by exporting "<file>-<width>.webp" for each width and updating its alt text here.
 */
export const images = {
  hero: {
    file: 'hero-croissants',
    widths: [640, 1200],
    ratio: 5 / 4,
    isStock: true,
    alt: { ka: 'ახლად გამომცხვარი კრუასანები შაქრის პუდრით მუქ ფონზე', en: 'Fresh croissants dusted with sugar on a dark board' }
  },
  rusticBread: {
    ...LANDSCAPE,
    file: 'rustic-bread',
    alt: { ka: 'რუხი პური და ხორბლის თავთავები', en: 'Brown loaves with ears of wheat' }
  },
  display: {
    ...LANDSCAPE,
    file: 'bakery-display',
    alt: { ka: 'საცხობის ვიტრინა პურითა და ცომეულით', en: 'A bakery counter full of bread and pastries' }
  },
  croissantTray: {
    ...LANDSCAPE,
    file: 'croissant-tray',
    alt: { ka: 'კრუასანები ღუმელიდან ახლახან ამოღებული', en: 'Croissants just out of the oven' }
  },
  celebrationCake: {
    file: 'celebration-cake',
    widths: [640, 1200],
    ratio: 5 / 4,
    isStock: true,
    alt: { ka: 'შოკოლადის ტორტი კრემის ვარდებით', en: 'A chocolate cake topped with cream rosettes' }
  },
  pastrySpread: {
    file: 'pastry-spread',
    widths: [800, 1200],
    ratio: 9 / 16,
    alt: { ka: 'როიალ ბეიქერის ეკლერები, კრუასანები და ნამცხვრები სუფრაზე', en: 'The Royal Bakery’s eclairs, croissants and cakes laid out on a table' }
  },
  croissantWide: { ...WIDE, file: 'croissant-chocolate-wide', alt: { ka: 'კრუასანი შოკოლადის კრემით', en: 'A chocolate cream croissant' } },
  pakhlavaWide: { ...WIDE, file: 'pakhlava-wide', alt: { ka: 'ფახლავა ნიგვზით', en: 'Walnut pakhlava' } },
  eclairsWide: { ...WIDE, file: 'eclair-white-wide', alt: { ka: 'თეთრი და შავი მინანქრის ეკლერები', en: 'Eclairs with white and chocolate glaze' } },
  cocoaBunsWide: { ...WIDE, file: 'cocoa-bun-wide', alt: { ka: 'კაკაოს ფუნთუშები კალათაში', en: 'Cocoa swirl buns in a basket' } },
  breadWide: { ...WIDE, file: 'white-bread-wide', alt: { ka: 'ახალი პური და ფუნთუშები სეზამით', en: 'Fresh loaves and sesame buns' } },
  brownBreadWide: { ...WIDE, file: 'brown-bread-wide', alt: { ka: 'რუხი პური ჯანსაღ საფუარზე', en: 'Brown bread on a natural starter' } },
  iriskaWide: { ...WIDE, file: 'iriska-wide', alt: { ka: 'ირისკა ნიგვზით', en: 'Iriska layered cake with walnuts' } },
  simitWide: { ...WIDE, file: 'simit-wide', alt: { ka: 'სიმითები სეზამით', en: 'Sesame simit rings' } },
  cinnamonWide: { ...WIDE, file: 'cinnamon-bun-wide', alt: { ka: 'ფუნთუშები ქიშმიშით და დარიჩინით', en: 'Cinnamon raisin buns' } },
  kadaWide: { ...WIDE, file: 'kada-walnut-wide', alt: { ka: 'ქადა ნიგვზით', en: 'Kada with walnut filling' } }
} satisfies Record<string, ImageAsset>

export type ImageKey = keyof typeof images

/** Square photos of each menu item, from the bakery's delivery listing. */
export const PRODUCT_WIDTHS = [400, 800]
