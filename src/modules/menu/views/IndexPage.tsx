import { ArrowUpRightIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import CrownMark from 'src/core/components/Logos/CrownMark.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import { formatPrice } from 'src/core/helpers'
import { format } from 'src/core/i18n'
import { getEnterDelay } from 'src/core/motion/pageEnter.ts'
import { bakery } from 'src/data/bakery.ts'
import { allItems, getLowestPrice, menu } from 'src/data/menu.ts'
import useGsap from 'src/hooks/useGsap.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'
import useSeo from 'src/hooks/useSeo.ts'
import useActiveCategory from 'src/modules/menu/hooks/useActiveCategory.ts'
import MenuCard from 'src/modules/menu/views/items/MenuCard.tsx'

const drawCrown = () => {
  gsap.from('.crown-line', { drawSVG: 0, duration: 1.4, stagger: 0.04, delay: getEnterDelay(), ease: 'power2.inOut' })
}

const IndexPage = () => {
  const { t, to, locale } = useLocale()
  const ref = useScrollReveal<HTMLDivElement>()
  const crownRef = useGsap<HTMLDivElement>(drawCrown)
  const activeId = useActiveCategory()
  useSeo({ title: t.seo.menuTitle, description: t.seo.menuDescription })

  return (
    <div ref={ref}>
      <section aria-labelledby='menu-page-title' className='relative overflow-hidden pt-[calc(var(--header-space)+56px)] pb-14 md:pt-[calc(var(--header-space)+88px)] md:pb-20'>
        <div aria-hidden='true' className='aurora -top-40 left-1/2 size-[50vmax] -translate-x-1/2 bg-[#e9c27d] opacity-25 dark:bg-[#8a5f1e] dark:opacity-25' />
        <div className='container-page relative text-center'>
          <div ref={crownRef} className='mb-8 flex justify-center'>
            <CrownMark strokeWidth={1.6} className='neon-stroke h-16 w-auto text-gold md:h-20' />
          </div>
          <p data-reveal className='eyebrow mb-5 justify-center'>{t.menuPage.eyebrow}</p>
          <AnimatedTitle as='h1' id='menu-page-title' text={t.menuPage.title} className='mx-auto max-w-4xl text-display text-gradient' />
          <p data-reveal className='mx-auto mt-6 max-w-xl text-lead text-ink-muted'>
            {format(t.menuPage.description, { count: allItems.length, categories: menu.length, price: formatPrice(getLowestPrice()) })}
          </p>
          <div data-reveal className='mt-8 flex flex-col justify-center gap-3 sm:flex-row'>
            <AppButton href={bakery.woltUrl[locale]}>
              {t.actions.orderWolt}
              <ArrowUpRightIcon size={18} strokeWidth={2} className='arrow-icon arrow-icon-diagonal' />
            </AppButton>
            <AppButton href={bakery.glovoUrl[locale]} variant='secondary'>
              {t.actions.orderGlovo}
              <ArrowUpRightIcon size={18} strokeWidth={2} className='arrow-icon arrow-icon-diagonal' />
            </AppButton>
          </div>
        </div>
      </section>

      {/* Stays under the floating header while the categories scroll past. */}
      <nav aria-label={t.menuPage.jump} className='sticky top-[calc(var(--header-height)+22px)] z-30'>
        <div className='container-page'>
          <div className='-mx-(--container-padding) overflow-x-auto px-(--container-padding) [scrollbar-width:none]'>
            <ul className='mx-auto flex w-max gap-1 rounded-full border border-(--card-border) bg-(--glass) p-1 shadow-card backdrop-blur-xl'>
              {menu.map(({ id, name }) => (
                <li key={id}>
                  <Link
                    to={`${to('/menu')}#${id}`}
                    replace
                    aria-current={id === activeId || undefined}
                    className={`chip ${id === activeId ? 'bg-(image:--gradient-gold) shadow-[0_0_20px_rgba(233,169,63,0.3)]' : ''}`}
                  >
                    {name[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      <div className='container-page pb-24 md:pb-32'>
        {menu.map(category => (
          <section key={category.id} id={category.id} aria-labelledby={`${category.id}-title`} className='scroll-mt-40 pt-16 md:pt-24'>
            <div className='mb-8 flex flex-col gap-2 border-b border-line pb-6 md:flex-row md:items-end md:justify-between'>
              <h2 id={`${category.id}-title`} data-reveal className='text-section text-gradient'>{category.name[locale]}</h2>
              <p data-reveal className='text-ink-muted'>{category.description[locale]}</p>
            </div>
            <ul data-reveal-group className='grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4'>
              {category.items.map(item => <li key={item.slug}><MenuCard item={item} /></li>)}
            </ul>
          </section>
        ))}
        <p className='mt-16 text-center text-caption text-ink-muted'>{t.menu.note}</p>
      </div>
    </div>
  )
}

export default IndexPage
