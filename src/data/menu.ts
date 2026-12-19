import type { Localized } from 'src/core/types'

export interface MenuItem {
  /** Also the photo: /public/images/<slug>-<width>.webp. */
  slug: string
  name: Localized
  description?: Localized
  /** Grams, as a number or a range such as '70–80'. */
  weight?: string
  /** GEL. */
  price: number
  /** Made without animal products, for the Orthodox fasting days. */
  isLenten?: boolean
}

export interface MenuCategory {
  id: string
  name: Localized
  description: Localized
  items: Array<MenuItem>
}

const BUTTER: Localized = { ka: 'ნატურალურ კარაქზე დამზადებული', en: 'Made with real butter' }
const LEAVEN: Localized = { ka: 'ჯანსაღ საფუარზე დამზადებული', en: 'Made on a natural starter' }
const STRUDEL: Localized = { ka: 'ფენოვანი ცომი, ვაშლი, ნიგოზი, ქიშმიში, დარიჩინი', en: 'Puff pastry, apple, walnut, raisins, cinnamon' }

/**
 * The bakery's own menu and prices, from its Wolt listing on 2026-12-19. Shop prices may differ.
 * Drinks (bottled soft drinks and water) are left out on purpose.
 */
export const menu: Array<MenuCategory> = [
  {
    id: 'pastries',
    name: { ka: 'საკონდიტრო', en: 'Pastry case' },
    description: { ka: 'ნამცხვრები ნაჭრით, ეკლერები და ჩიზქეიქები.', en: 'Cakes by the slice, eclairs and cheesecakes.' },
    items: [
      { slug: 'basque-cheesecake', name: { ka: 'ბასკური ჩიზქეიქი', en: 'Basque cheesecake' }, price: 12.5 },
      { slug: 'napoleon', name: { ka: 'ნაპოლეონი', en: 'Napoleon' }, price: 7.5 },
      { slug: 'lemon-cheesecake', name: { ka: 'ლიმნის ჩიზქეიქი', en: 'Lemon cheesecake' }, price: 9.5 },
      { slug: 'berry-cheesecake', name: { ka: 'ჩიზქეიქი კენკრით', en: 'Berry cheesecake' }, price: 7 },
      { slug: 'opium', name: { ka: 'ოპიუმი', en: 'Opium' }, description: { ka: 'მოხარშული კრემი, ალუბალი, ბეზე', en: 'Cooked cream, sour cherry, meringue' }, price: 6 },
      { slug: 'snickers', name: { ka: 'სნიკერსი', en: 'Snickers cake' }, price: 6 },
      { slug: 'honey-cake', name: { ka: 'თაფლის ნამცხვარი', en: 'Honey cake' }, price: 5 },
      { slug: 'ideal', name: { ka: 'იდეალი', en: 'Ideal' }, price: 5 },
      { slug: 'chocolate-cake', name: { ka: 'შოკოლადის ნამცხვარი', en: 'Chocolate cake' }, price: 5, isLenten: true },
      { slug: 'raspberry-tart', name: { ka: 'ჟოლოს ტარტი', en: 'Raspberry tart' }, description: { ka: 'ჟოლოს ჯემი, მოხარშული კრემი, ფორთოხალი', en: 'Raspberry jam, cooked cream, orange' }, price: 4.5 },
      { slug: 'birds-milk', name: { ka: '„ჩიტის რძე“', en: 'Bird’s milk' }, price: 4.5 },
      { slug: 'iriska', name: { ka: 'ირისკა', en: 'Iriska' }, price: 4 },
      { slug: 'meringue', name: { ka: 'ბეზე', en: 'Meringue' }, weight: '100', price: 4 },
      { slug: 'cream-horn-chocolate', name: { ka: 'მილაკი შოკოლადის გლაზურით', en: 'Cream horn, chocolate glaze' }, price: 3.5 },
      { slug: 'cream-horn', name: { ka: 'მილაკი', en: 'Cream horn' }, price: 3 },
      { slug: 'eclair-white', name: { ka: 'ეკლერი თეთრი მინანქრით', en: 'Eclair, white glaze' }, weight: '70–80', price: 3 },
      { slug: 'eclair-dark', name: { ka: 'ეკლერი შავი მინანქრით', en: 'Eclair, chocolate glaze' }, weight: '70–80', price: 3 },
      { slug: 'choux', name: { ka: 'შუ', en: 'Choux bun' }, description: { ka: 'მოხარშული კრემით', en: 'Filled with cooked cream' }, weight: '50–60', price: 2.5 },
      { slug: 'wafer-roll', name: { ka: 'ვაფლის მილაკი', en: 'Wafer roll' }, price: 2.5 }
    ]
  },
  {
    id: 'croissants',
    name: { ka: 'კრუასანები', en: 'Croissants' },
    description: { ka: 'ფენოვანი ცომი ნატურალურ კარაქზე.', en: 'Laminated by hand with real butter.' },
    items: [
      { slug: 'croissant-chocolate', name: { ka: 'კრუასანი შოკოლადის კრემით', en: 'Chocolate cream croissant' }, description: BUTTER, weight: '70', price: 5.5 },
      { slug: 'croissant-custard', name: { ka: 'კრუასანი მოხარშული კრემით', en: 'Custard croissant' }, description: BUTTER, price: 4.5 },
      { slug: 'danish', name: { ka: 'დანიური ფუნთუშა', en: 'Danish pastry' }, description: { ka: 'ქიშმიში, პატისიერის კრემი', en: 'Raisins, crème pâtissière' }, price: 4.5 },
      { slug: 'croissant-butter', name: { ka: 'კრუასანი, კლასიკური', en: 'Butter croissant' }, description: BUTTER, price: 3.5 }
    ]
  },
  {
    id: 'savoury',
    name: { ka: 'ქართული ცომეული', en: 'Georgian bakes' },
    description: { ka: 'ხაჭაპური, ლობიანი და ღვეზელი ყოველ დილით.', en: 'Khachapuri, lobiani and pies, every morning.' },
    items: [
      { slug: 'khachapuri', name: { ka: 'ხაჭაპური, საშუალო', en: 'Khachapuri, medium' }, description: { ka: 'ყველით', en: 'Filled with cheese' }, weight: '230', price: 6.5 },
      { slug: 'khachapuri-puff', name: { ka: 'ფენოვანი ხაჭაპური', en: 'Puff-pastry khachapuri' }, weight: '150', price: 5.5 },
      { slug: 'lobiani', name: { ka: 'ლობიანი, საშუალო', en: 'Lobiani, medium' }, description: { ka: 'ლობიოთი', en: 'Filled with seasoned beans' }, weight: '230', price: 5.5 },
      { slug: 'lobiani-puff', name: { ka: 'ფენოვანი ლობიანი', en: 'Puff-pastry lobiani' }, weight: '150', price: 3.5 },
      { slug: 'cherry-tart', name: { ka: 'ალუბლის ტარტი, ნაჭერი', en: 'Sour cherry tart, slice' }, price: 3.5, isLenten: true },
      { slug: 'potato-pie', name: { ka: 'კარტოფილის ღვეზელი', en: 'Potato pie' }, price: 2.5 }
    ]
  },
  {
    id: 'cookies',
    name: { ka: 'ფხვიერი ნუგბარი', en: 'Cookies & sweets' },
    description: { ka: 'ორცხობილები, ფახლავა, შტრუდელი და ქეიქპოპსები.', en: 'Cookies, pakhlava, strudel and cake pops.' },
    items: [
      { slug: 'strudel', name: { ka: 'შტრუდელი', en: 'Apple strudel' }, description: STRUDEL, price: 7.5, isLenten: true },
      { slug: 'pakhlava', name: { ka: 'ფახლავა', en: 'Pakhlava' }, description: { ka: 'ნიგოზი, ბეზე', en: 'Walnut, meringue' }, price: 6.5 },
      { slug: 'cake-pops', name: { ka: 'ქეიქპოპსი', en: 'Cake pops' }, price: 4.5 },
      { slug: 'sprinkle-sticks', name: { ka: 'ფერადი გალეტი', en: 'Sprinkle sticks' }, price: 3.5 },
      { slug: 'walnut-rolls', name: { ka: '„სიგარეტი“', en: 'Walnut rolls' }, description: { ka: 'ნიგვზით', en: 'With walnut' }, price: 3 },
      { slug: 'kada-walnut', name: { ka: 'ქადა ნიგვზით', en: 'Kada with walnut' }, price: 2.5 },
      { slug: 'strudel-mini', name: { ka: 'შტრუდელი, პატარა', en: 'Mini strudel' }, description: STRUDEL, price: 2.5 },
      { slug: 'cocoa-cherry-cookies', name: { ka: 'კაკაოს ორცხობილა ალუბლით', en: 'Cocoa cookies with cherry' }, weight: '50', price: 2.5 },
      { slug: 'american-cookies', name: { ka: 'ამერიკული ორცხობილა', en: 'American cookies' }, description: { ka: 'ნიგვზით და ქიშმიშით', en: 'With walnut and raisins' }, weight: '50', price: 2 },
      { slug: 'curd-cookies', name: { ka: 'ხაჭოს ორცხობილა', en: 'Curd cookies' }, weight: '50', price: 2 },
      { slug: 'shakarlama', name: { ka: 'შაქარლამა', en: 'Shakarlama' }, description: { ka: 'ფხვიერი ორცხობილა ნიგვზით', en: 'Crumbly walnut shortbread' }, weight: '50', price: 2 }
    ]
  },
  {
    id: 'cakes',
    name: { ka: 'ტორტები', en: 'Whole cakes' },
    description: { ka: 'მთლიანი ტორტები სუფრისთვის და დღესასწაულისთვის.', en: 'Whole cakes for the table and the celebration.' },
    items: [
      { slug: 'chocolate-cherry-cake', name: { ka: 'შოკოლადის ტორტი ალუბლით', en: 'Chocolate cherry cake' }, price: 55 },
      { slug: 'berry-cake', name: { ka: 'ხილის ტორტი', en: 'Berry cake' }, description: { ka: 'კენკრის მიქსი, მოხარშული კრემი', en: 'Mixed berries, cooked cream' }, price: 45 },
      { slug: 'banana-cake', name: { ka: 'ბანანის ტორტი', en: 'Banana cake' }, description: { ka: 'მოხარშული ნაღების კრემი და ბანანი, 10 ნაჭერი', en: 'Cooked cream and banana, 10 slices' }, price: 40 },
      { slug: 'meringue-cake', name: { ka: 'ბეზეს ტორტი', en: 'Meringue cake' }, price: 30 },
      { slug: 'carrot-cake', name: { ka: 'სტაფილოს კექსი', en: 'Carrot loaf cake' }, price: 14 }
    ]
  },
  {
    id: 'buns',
    name: { ka: 'ფუნთუშები', en: 'Buns' },
    description: { ka: 'ყველა ფუნთუშა სამარხვოა.', en: 'Every bun is lenten.' },
    items: [
      { slug: 'kada', name: { ka: 'ქადა', en: 'Kada' }, price: 8.5, isLenten: true },
      { slug: 'kulich', name: { ka: 'კულიჩი', en: 'Kulich' }, price: 4.5, isLenten: true },
      { slug: 'cocoa-bun', name: { ka: 'კაკაოს ფუნთუშა', en: 'Cocoa swirl bun' }, price: 2.8, isLenten: true },
      { slug: 'coconut-bun', name: { ka: 'ქოქოსის ფუნთუშა', en: 'Coconut bun' }, price: 2.8, isLenten: true },
      { slug: 'cinnamon-bun', name: { ka: 'ფუნთუშა ქიშმიშით და დარიჩინით', en: 'Cinnamon raisin bun' }, price: 2.8, isLenten: true },
      { slug: 'simit', name: { ka: 'სიმითი სეზამით', en: 'Sesame simit' }, price: 2.5, isLenten: true },
      { slug: 'classic-bun', name: { ka: 'ფუნთუშა, კლასიკური', en: 'Classic bun' }, price: 1.5, isLenten: true }
    ]
  },
  {
    id: 'bread',
    name: { ka: 'პური', en: 'Bread' },
    description: { ka: 'ყოველდღიური პური ჯანსაღ საფუარზე.', en: 'Everyday loaves on a natural starter.' },
    items: [
      { slug: 'baguette', name: { ka: 'ფრანგული ბაგეტი', en: 'French baguette' }, weight: '300', price: 4.5 },
      { slug: 'brown-bread', name: { ka: 'რუხი პური', en: 'Brown bread' }, description: LEAVEN, weight: '450', price: 3.5 },
      { slug: 'white-bread', name: { ka: 'თეთრი პური', en: 'White bread' }, description: LEAVEN, weight: '450', price: 3 }
    ]
  }
]

/** Shown first on the home page, in this order. */
export const FAVOURITES = ['basque-cheesecake', 'croissant-chocolate', 'napoleon', 'eclair-dark', 'pakhlava', 'khachapuri']

export const allItems: Array<MenuItem> = menu.flatMap(({ items }) => items)

export const findItem = (slug: string): MenuItem => {
  const item = allItems.find(entry => entry.slug === slug)
  if (!item) throw new Error(`No menu item "${slug}"`)
  return item
}

export const getLowestPrice = (): number => Math.min(...allItems.map(({ price }) => price))
