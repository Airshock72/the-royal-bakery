import { Link } from 'react-router-dom'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import StockPhotoNote from 'src/core/components/Decor/StockPhotoNote.tsx'
import InstagramIcon from 'src/core/components/Icons/InstagramIcon.tsx'
import CrownMark from 'src/core/components/Logos/CrownMark.tsx'
import { groupHours } from 'src/core/helpers/hours.ts'
import { bakery } from 'src/data/bakery.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'

const LINK = 'inline-flex min-h-11 items-center py-1 text-button text-[#e2d6c5]/75 transition-colors hover:text-[#ffcf7a] md:min-h-9'
const TITLE = 'mb-3 font-body text-[0.6875rem] font-semibold tracking-[0.18em] text-[#d9b673] uppercase'

const hoursRows = groupHours(bakery.openingHours)

/** Always dark, like the bakery's black and gold boxes, whichever theme the page is in. */
const AppFooter = () => {
  const { t, to, locale } = useLocale()
  const ref = useScrollReveal<HTMLElement>()

  const navItems = [
    { label: t.nav.about, path: to('/#about') },
    { label: t.nav.favourites, path: to('/#favourites') },
    { label: t.nav.menu, path: to('/menu') },
    { label: t.nav.cakes, path: to('/#cakes') },
    { label: t.nav.visit, path: to('/#visit') }
  ]

  return (
    <footer ref={ref} className='grain relative overflow-hidden bg-(image:--gradient-footer) text-[#e2d6c5]'>
      <div aria-hidden='true' className='aurora -right-40 -bottom-60 size-160 bg-[#8a5f1e] opacity-25' />
      <div className='container-page relative pt-20 pb-8 md:pt-24'>
        <div data-reveal-group className='grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8'>
          <div className='lg:col-span-4'>
            <CrownMark className='h-14 w-auto text-[#d9b673]' />
            <p lang='en' className='mt-5 font-heading text-3xl text-[#f7efe2]'>The Royal Bakery</p>
            <p className='mt-1 text-button text-[#d9b673]'>{bakery.localName}</p>
            <p className='mt-5 max-w-80 text-button leading-relaxed text-[#e2d6c5]/70'>{t.footer.tagline}</p>
          </div>

          <nav aria-labelledby='footer-nav' className='lg:col-span-2'>
            <h2 id='footer-nav' className={TITLE}>{t.footer.navigation}</h2>
            <ul>
              {navItems.map(({ label, path }) => (
                <li key={path}><Link to={path} className={LINK}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className='lg:col-span-3'>
            <h2 className={TITLE}>{t.footer.contact}</h2>
            <a href={bakery.phoneHref} className={`${LINK} tabular-nums`}>{bakery.phone}</a>
            <address className='py-1.5 text-button leading-relaxed text-[#e2d6c5]/75 not-italic'>{bakery.address[locale]}</address>
            <dl className='mt-3 text-button text-[#e2d6c5]/75'>
              {hoursRows.map(({ from, to: last, opens, closes }) => (
                <div key={from} className='flex justify-between gap-4 py-0.5 tabular-nums'>
                  <dt>{from === last ? t.days.short[from] : `${t.days.short[from]} – ${t.days.short[last]}`}</dt>
                  <dd>{opens ? `${opens} – ${closes}` : t.visit.closed}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className='lg:col-span-3'>
            <h2 className={TITLE}>{t.footer.follow}</h2>
            <ul>
              <li>
                <ExternalLink href={bakery.instagramUrl} className={`${LINK} gap-2.5`}>
                  <InstagramIcon size={18} />
                  {bakery.instagramHandle}
                </ExternalLink>
              </li>
              <li><ExternalLink href={bakery.facebookUrl} className={LINK}>Facebook</ExternalLink></li>
              <li><ExternalLink href={bakery.woltUrl[locale]} className={LINK}>Wolt</ExternalLink></li>
              <li><ExternalLink href={bakery.glovoUrl[locale]} className={LINK}>Glovo</ExternalLink></li>
              <li><ExternalLink href={bakery.googleMapsUrl} className={LINK}>Google Maps</ExternalLink></li>
            </ul>
          </div>
        </div>

        {/* The name, very large, lights up like a sign when the pointer is over it. */}
        <p aria-hidden='true' lang='en' className='group mt-20 cursor-default text-center font-heading text-[clamp(3rem,0.6rem+11vw,12rem)] leading-[0.9] tracking-[-0.04em] whitespace-nowrap select-none md:mt-28'>
          <span className='text-transparent transition-[color,text-shadow] duration-700 [-webkit-text-stroke:1px_rgba(217,182,115,0.45)] group-hover:text-[#fff1d2] group-hover:[text-shadow:0_0_4px_rgba(255,225,163,0.9),0_0_14px_rgba(255,190,90,0.7),0_0_34px_rgba(255,170,60,0.42)]'>
            Royal Bakery
          </span>
        </p>

        {bakery.isDemo && (
          <p className='mt-14 rounded-md border border-[#d9b673]/25 bg-white/5 px-5 py-3 text-center text-button text-[#d9b673]'>{t.footer.demo}</p>
        )}

        <div className='mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 pr-20 text-caption text-[#e2d6c5]/60 md:flex-row md:justify-between md:gap-8'>
          <p>© {new Date().getFullYear()} {bakery.name}. {t.footer.rights}</p>
          <StockPhotoNote />
        </div>
      </div>
    </footer>
  )
}

export default AppFooter
