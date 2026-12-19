import { ArrowUpRightIcon, StarIcon } from 'lucide-react'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { format } from 'src/core/i18n'
import { bakery, type Review } from 'src/data/bakery.ts'
import useLocale from 'src/hooks/useLocale.ts'

const Stars = ({ value, label }: { value: number, label: string }) => (
  <div role='img' aria-label={label} className='flex gap-1 text-gold'>
    {Array.from({ length: 5 }, (_, index) => (
      <StarIcon key={index} size={18} strokeWidth={1.5} fill={index < Math.round(value) ? 'currentColor' : 'none'} />
    ))}
  </div>
)

const ReviewCard = ({ review }: { review: Review }) => {
  const { t } = useLocale()

  return (
    <li data-tilt className='card-surface card-glow flex flex-col rounded-xl p-7'>
      <Stars value={review.rating} label={format(t.reviews.ratingLabel, { value: review.rating })} />
      <blockquote lang={review.locale} className='my-5 font-heading text-lg leading-relaxed text-heading'>“{review.text}”</blockquote>
      <p className='mt-auto text-button font-medium text-ink-muted'>{review.author}</p>
    </li>
  )
}

/** The scores always show. Review cards appear once quotes are added to bakery.reviews. */
const ReviewsSection = () => {
  const { t } = useLocale()
  const { googleRating, woltRating } = bakery

  const scores = [
    { value: googleRating.value.toFixed(1), outOf: 5, stars: googleRating.value, label: format(t.reviews.google, { count: googleRating.count }) },
    { value: woltRating.value.toFixed(1), outOf: 10, stars: woltRating.value / 2, label: format(t.reviews.wolt, { count: woltRating.count }) }
  ]

  return (
    <section id='reviews' aria-labelledby='reviews-title' className='section-y relative'>
      <div className='container-page'>
        <div className='flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between'>
          <SectionHeading
            id='reviews-title'
            eyebrow={t.reviews.eyebrow}
            title={t.reviews.title}
            description={format(t.reviews.description, { google: scores[0].value, wolt: scores[1].value })}
          />
          <div data-reveal='right' className='shrink-0'>
            <ExternalLink href={bakery.googleMapsUrl} className='app-btn app-btn-secondary max-sm:w-full'>
              {t.actions.readReviews}
              <ArrowUpRightIcon size={18} strokeWidth={2} className='arrow-icon arrow-icon-diagonal' />
            </ExternalLink>
          </div>
        </div>

        <ul data-reveal-group className='mt-12 grid gap-5 sm:grid-cols-2'>
          {scores.map(({ value, outOf, stars, label }) => (
            <li key={label} className='neon-sign flex items-center justify-between gap-6 rounded-xl px-7 py-6 md:px-9 md:py-8'>
              <div>
                <p className='font-heading leading-none'>
                  <span className='neon-text text-[clamp(3rem,2rem+3vw,4.5rem)]'>{value}</span>
                  <span className='ml-1 text-xl text-[#fff1d2]/50'>/ {outOf}</span>
                </p>
                <p className='mt-3 text-button text-[#e2d6c5]/75'>{label}</p>
              </div>
              <Stars value={stars} label={format(t.reviews.ratingLabel, { value: stars })} />
            </li>
          ))}
        </ul>

        {bakery.reviews.length > 0 && (
          <ul data-reveal-group className='mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
            {bakery.reviews.map(review => <ReviewCard key={review.author} review={review} />)}
          </ul>
        )}
      </div>
    </section>
  )
}

export default ReviewsSection
