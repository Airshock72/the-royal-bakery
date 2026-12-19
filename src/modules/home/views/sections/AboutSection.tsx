import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import CountNumber from 'src/core/components/Typography/CountNumber.tsx'
import { bakery } from 'src/data/bakery.ts'
import { allItems } from 'src/data/menu.ts'
import useGsap from 'src/hooks/useGsap.ts'
import useLocale from 'src/hooks/useLocale.ts'

/** The statement is read word by word: each lights up as the visitor scrolls to it. */
const animateStatement = ({ scope }: { scope: HTMLElement }) => {
  const split = SplitText.create(scope, { type: 'words' })
  gsap.fromTo(split.words, { opacity: 0.16 }, {
    opacity: 1,
    stagger: 0.1,
    ease: 'none',
    scrollTrigger: { trigger: scope, start: 'top 80%', end: 'bottom 50%', scrub: true }
  })
}

/** Rounded down to the nearest ten, so the number stays true while the menu changes: 55 -> 50+. */
const MENU_COUNT = Math.floor(allItems.length / 10) * 10

const AboutSection = () => {
  const { t, locale } = useLocale()
  const statementRef = useGsap<HTMLParagraphElement>(animateStatement)

  const stats = [
    { end: MENU_COUNT, suffix: '+', decimals: 0, label: t.about.stats.menu },
    { end: bakery.instagramFollowers / 1000, suffix: 'K', decimals: 1, label: t.about.stats.followers },
    { end: bakery.woltRating.value, suffix: '', decimals: 1, label: t.about.stats.rating }
  ]

  return (
    <section id='about' aria-labelledby='about-title' className='section-y relative'>
      <div className='container-page grid gap-14 lg:grid-cols-12 lg:gap-10'>
        <div className='lg:col-span-7'>
          <p data-reveal className='eyebrow mb-5'>{t.about.eyebrow}</p>
          <AnimatedTitle id='about-title' text={t.about.title} className='max-w-2xl text-section text-gradient' />

          {/* Keyed by language: SplitText replaces the text, so a new language needs a fresh element. */}
          <p key={locale} ref={statementRef} className='mt-10 max-w-3xl font-heading text-[clamp(1.375rem,1.1rem+1.1vw,2.125rem)] leading-[1.4] text-heading'>
            {t.about.statement}
          </p>
          <p data-reveal className='mt-8 max-w-2xl text-lead text-ink-muted'>{t.about.text}</p>

          <dl data-reveal-group className='mt-14 grid grid-cols-3 gap-4 border-t border-line pt-10 md:gap-10'>
            {stats.map(({ end, suffix, decimals, label }) => (
              <div key={label}>
                <dt className='sr-only'>{label}</dt>
                <dd className='font-heading text-[clamp(2.25rem,1.6rem+2.6vw,4rem)] leading-none text-heading tabular-nums'>
                  <CountNumber end={end} decimals={decimals} suffix={suffix} />
                </dd>
                <dd aria-hidden='true' className='mt-3 text-caption text-ink-muted md:text-button'>{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className='relative lg:col-span-5'>
          <div data-reveal-image data-parallax-image className='image-frame aspect-4/5 rounded-2xl lg:mt-24'>
            <AppImage image='pastrySpread' sizes='(min-width: 1024px) 38vw, 100vw' />
          </div>
          <div data-parallax='-90' className='absolute -bottom-10 -left-6 w-[46%] md:-left-12'>
            <div data-reveal-image className='image-frame aspect-square rounded-xl border-4 border-background shadow-hover'>
              <AppImage image='rusticBread' sizes='(min-width: 1024px) 18vw, 46vw' />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
