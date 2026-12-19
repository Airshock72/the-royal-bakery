import { type KeyboardEvent, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRightIcon } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import MenuRow from 'src/core/components/Menu/MenuRow.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { format } from 'src/core/i18n'
import { menu } from 'src/data/menu.ts'
import useLocale from 'src/hooks/useLocale.ts'

/** The home page shows a taste of each category. The rest is on the menu page. */
const PREVIEW_COUNT = 8

const MenuSection = () => {
  const { t, to, locale } = useLocale()
  const [activeId, setActiveId] = useState(menu[0].id)
  const listRef = useRef<HTMLUListElement>(null)
  const thumbRef = useRef<HTMLSpanElement>(null)
  const tabsRef = useRef<HTMLDivElement>(null)
  const isFirstRender = useRef(true)

  const category = menu.find(({ id }) => id === activeId) ?? menu[0]
  const shown = category.items.slice(0, PREVIEW_COUNT)
  const hiddenCount = category.items.length - shown.length

  // The gold thumb slides under the selected chip.
  useLayoutEffect(() => {
    const tab = tabsRef.current?.querySelector<HTMLElement>(`[data-id="${activeId}"]`)
    const thumb = thumbRef.current
    if (!tab || !thumb) return
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const place = (duration: number) => gsap.to(thumb, { x: tab.offsetLeft, width: tab.offsetWidth, duration, ease: 'power3.out' })
    place(isReduced ? 0 : 0.6)
    // Web fonts change the width of the chips.
    let isActive = true
    document.fonts.ready.then(() => { if (isActive) place(0) })

    // On a phone the chips scroll sideways: bring the chosen one to the middle. Only sideways, never the page.
    const strip = tabsRef.current?.parentElement
    if (strip && strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: isReduced ? 'auto' : 'smooth' })
    }
    return () => { isActive = false }
  }, [activeId, locale])

  /*
   * The new category's rows rise in one after another. Categories share no items, so there is nothing to morph:
   * rows stay in the normal flow the whole time, and the list never collapses. The height change moves every trigger below.
   */
  useLayoutEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    const rows = listRef.current?.children
    if (!rows || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ScrollTrigger.refresh()
      return
    }

    const tween = gsap.fromTo(rows, { opacity: 0, y: 18 }, {
      opacity: 1,
      y: 0,
      duration: 0.55,
      stagger: 0.04,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      onComplete: () => ScrollTrigger.refresh()
    })
    // A quick second click ends this one in its final state, so no row is left half-faded.
    return () => { tween.progress(1).kill() }
  }, [activeId])

  const select = (id: string) => {
    if (id !== activeId) setActiveId(id)
  }

  // Arrow keys move between tabs, as the tabs pattern expects.
  const onKeyDown = (event: KeyboardEvent) => {
    const index = menu.findIndex(({ id }) => id === activeId)
    const targets: Partial<Record<string, number>> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: menu.length - 1 }
    const target = targets[event.key]
    if (target === undefined) return
    event.preventDefault()
    const next = menu[(target + menu.length) % menu.length]
    select(next.id)
    tabsRef.current?.querySelector<HTMLElement>(`[data-id="${next.id}"]`)?.focus()
  }

  return (
    <section id='menu' aria-labelledby='menu-title' className='section-y relative'>
      <div className='container-page'>
        <div className='flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between'>
          <SectionHeading id='menu-title' eyebrow={t.menu.eyebrow} title={t.menu.title} description={t.menu.description} />
          <div data-reveal='right' className='shrink-0'>
            <AppButton href={to('/menu')} variant='secondary' className='max-sm:w-full'>
              {t.actions.fullMenu}
              <ArrowRightIcon size={18} strokeWidth={2} className='arrow-icon' />
            </AppButton>
          </div>
        </div>

        <div data-reveal className='-mx-(--container-padding) mt-12 overflow-x-auto px-(--container-padding) [scrollbar-width:none] lg:mt-14'>
          <div ref={tabsRef} role='tablist' aria-label={t.menu.categories} onKeyDown={onKeyDown} className='relative inline-flex gap-1 rounded-full bg-(--field) p-1'>
            <span ref={thumbRef} aria-hidden='true' className='absolute inset-y-1 left-0 rounded-full bg-(image:--gradient-gold) shadow-[0_0_24px_rgba(233,169,63,0.3)]' />
            {menu.map(({ id, name }) => (
              <button
                key={id}
                type='button'
                role='tab'
                id={`tab-${id}`}
                data-id={id}
                aria-selected={id === activeId}
                aria-controls='menu-panel'
                tabIndex={id === activeId ? 0 : -1}
                onClick={() => select(id)}
                className='chip'
              >
                {name[locale]}
              </button>
            ))}
          </div>
        </div>

        <div id='menu-panel' role='tabpanel' aria-labelledby={`tab-${activeId}`} className='mt-8'>
          <p className='mb-4 text-button text-ink-muted'>{category.description[locale]}</p>
          <ul ref={listRef} className='relative grid gap-x-14 border-t border-line md:grid-cols-2'>
            {shown.map(item => (
              <li key={item.slug} className='border-b border-line'>
                <MenuRow item={item} />
              </li>
            ))}
          </ul>

          <div className='mt-8 flex flex-col gap-4 text-caption text-ink-muted sm:flex-row sm:items-center sm:justify-between'>
            <p>{t.menu.note}</p>
            {hiddenCount > 0 && (
              <AppButton href={`${to('/menu')}#${category.id}`} variant='secondary' isCompact className='shrink-0'>
                {format(t.menu.more, { count: hiddenCount })}
                <ArrowRightIcon size={16} strokeWidth={2} className='arrow-icon' />
              </AppButton>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MenuSection
