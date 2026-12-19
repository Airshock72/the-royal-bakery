import type { Dictionary } from 'src/core/i18n/ka.ts'

export const en: Dictionary = {
  languageName: 'English',
  skipToContent: 'Skip to main content',
  drawer: { label: 'Main navigation', open: 'Open navigation', close: 'Close navigation' },
  theme: { toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
  language: 'Language',
  backToTop: 'Back to top',
  nav: {
    home: 'Home',
    about: 'About',
    favourites: 'Favourites',
    menu: 'Menu',
    cakes: 'Cakes',
    visit: 'Visit'
  },
  actions: {
    seeMenu: 'See the menu',
    fullMenu: 'Full menu',
    orderWolt: 'Order on Wolt',
    orderGlovo: 'Order on Glovo',
    readReviews: 'Reviews on Google Maps',
    call: 'Call us',
    directions: 'Directions',
    instagram: 'Instagram',
    orderCake: 'Message us on Instagram',
    backHome: 'Back to the home page',
    newTab: 'opens in a new tab'
  },
  seo: {
    brand: 'The Royal Bakery',
    title: 'The Royal Bakery | Bakery & patisserie in Gldani, Tbilisi',
    description: 'The Royal Bakery in Gldani, Tbilisi: homemade desserts, cakes, real-butter croissants, khachapuri and bread made with the highest-quality ingredients. Order on Wolt or visit us.',
    menuTitle: 'Menu & prices | The Royal Bakery, Tbilisi',
    menuDescription: 'The full menu of The Royal Bakery with prices in GEL: cakes, croissants, eclairs, cheesecakes, khachapuri, lobiani, buns and bread.'
  },
  days: {
    short: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    on: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  },
  status: {
    openUntil: 'Open now · until {time}',
    opensToday: 'Closed · opens today at {time}',
    opensOn: 'Closed · opens {day} at {time}'
  },
  hero: {
    eyebrow: 'Bakery & patisserie · Gldani, Tbilisi',
    titleLines: ['Homemade baking,', 'fit for', 'royalty'],
    neonLine: 2,
    description: 'Desserts, cakes, Georgian bakes and bread, made in Gldani every day from the highest-quality ingredients.',
    sign: 'Fresh every morning',
    cardLabel: 'Today’s pick',
    features: ['Croissants on real butter', 'Lenten choices every day', 'Cakes for every celebration']
  },
  marquee: ['Croissants', 'Khachapuri', 'Napoleon', 'Eclairs', 'Basque cheesecake', 'Pakhlava', 'Baguette', 'Lobiani'],
  about: {
    eyebrow: 'Our story',
    title: 'A neighbourhood bakery with a royal standard',
    statement: 'We bake the way it is done at home: with real butter, cooked cream, walnuts and honey. Every morning the counter fills with croissants, khachapuri and cakes made in our own kitchen.',
    text: 'From a slice of Napoleon with your morning coffee to a wedding cake, everything starts with the highest-quality ingredients. Lenten versions of our buns, strudel and chocolate cake mean there is something for every table, every day of the year.',
    stats: {
      menu: 'baked goods on the menu',
      followers: 'followers on Instagram',
      rating: 'Wolt score, out of 10'
    }
  },
  favourites: {
    eyebrow: 'Signature',
    title: 'House favourites',
    description: 'A first taste of the counter: the pastries we would pick for you.'
  },
  menu: {
    eyebrow: 'Menu',
    title: 'Something good for every hour of the day',
    description: 'Browse by category. Prices are in Georgian lari.',
    note: 'Prices as listed for delivery on Wolt. In-store prices may differ slightly.',
    categories: 'Menu categories',
    lenten: 'Lenten',
    grams: 'g',
    more: '+{count} more in the full menu'
  },
  menuPage: {
    eyebrow: 'The full menu',
    title: 'Everything we bake',
    description: '{count} items in {categories} categories, from a {price} ₾ bun to a celebration cake.',
    jump: 'Jump to a category'
  },
  gallery: {
    eyebrow: 'Gallery',
    title: 'Fresh from our kitchen',
    hint: 'Scroll to look around'
  },
  cakes: {
    eyebrow: 'Made to order',
    title: 'Cakes for every celebration',
    text: 'Weddings, birthdays, Christmas and New Year, children’s parties: tell us the date, the number of guests and your idea, and we will bake the rest.',
    occasions: [
      { title: 'Wedding cakes', text: 'Tiered cakes in the style of your day.' },
      { title: 'Birthdays', text: 'From an elegant cream cake to a playful character cake for the kids.' },
      { title: 'Holidays', text: 'Christmas gingerbread, New Year cakes and Easter kulich.' },
      { title: 'Dessert tables', text: 'Cake pops, eclairs and mini pastries for your guests.' }
    ],
    note: 'Message us a few days ahead, so we can plan your cake with care.',
    orCall: 'or call'
  },
  reviews: {
    eyebrow: 'Reviews',
    title: 'What our guests say',
    description: 'Rated {google} out of 5 on Google Maps and {wolt}/10 on Wolt. Read the reviews, or leave your own.',
    ratingLabel: '{value} out of 5 stars',
    google: 'Google Maps · {count} reviews',
    wolt: 'Wolt · {count} ratings'
  },
  visit: {
    eyebrow: 'Visit us',
    title: 'Come by for something fresh',
    description: 'Find us in Gldani, or have it delivered to your door with Wolt or Glovo.',
    address: 'Address',
    hours: 'Opening hours',
    phone: 'Phone',
    delivery: 'Delivery',
    closed: 'Closed',
    today: 'Today',
    mapTitle: 'The Royal Bakery on the map',
    rating: '{value}/10 on Wolt · {count} ratings',
    googleRating: '{value}/5 on Google Maps · {count} reviews'
  },
  footer: {
    tagline: 'Homemade desserts, cakes, tortes, bread and buns, made with the highest-quality ingredients.',
    navigation: 'Explore',
    contact: 'Contact',
    follow: 'Follow us',
    rights: 'All rights reserved.',
    demo: 'Demo website. Menu, prices and hours come from public listings and may be out of date.',
    stock: 'Some atmosphere photos are stock images. Product photos are The Royal Bakery’s own.'
  },
  notFound: {
    title: 'This page has crumbled',
    text: 'The page you are looking for is not on our menu.'
  }
}
