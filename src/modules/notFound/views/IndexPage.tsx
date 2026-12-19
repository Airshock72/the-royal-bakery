import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import CrownMark from 'src/core/components/Logos/CrownMark.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'
import useSeo from 'src/hooks/useSeo.ts'

const IndexPage = () => {
  const { t, to } = useLocale()
  const ref = useScrollReveal<HTMLElement>()
  useSeo({ title: `${t.notFound.title} | ${t.seo.brand}`, description: t.notFound.text, noIndex: true })

  return (
    <section ref={ref} className='container-page flex min-h-dvh flex-col items-center justify-center pt-(--header-space) pb-16 text-center'>
      <div data-reveal='scale' className='flex flex-col items-center gap-4'>
        <CrownMark strokeWidth={1.6} className='neon-stroke h-20 w-auto text-gold' />
        <p aria-hidden='true' className='neon-text neon-flicker font-heading text-[clamp(5rem,3rem+10vw,10rem)] leading-none'>404</p>
      </div>
      <AnimatedTitle as='h1' text={t.notFound.title} className='mt-8 text-section text-gradient' />
      <p data-reveal className='mt-4 mb-9 text-lead text-ink-muted'>{t.notFound.text}</p>
      <div data-reveal><AppButton href={to('/')}>{t.actions.backHome}</AppButton></div>
    </section>
  )
}

export default IndexPage
