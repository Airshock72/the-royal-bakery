import type { ReactNode } from 'react'
import { ArrowUpRightIcon, BikeIcon, ClockIcon, MapPinIcon, NavigationIcon, PhoneIcon, StarIcon } from 'lucide-react'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { getTbilisiNow, groupHours } from 'src/core/helpers/hours.ts'
import { format } from 'src/core/i18n'
import { bakery } from 'src/data/bakery.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useOpenStatus from 'src/hooks/useOpenStatus.ts'

const ROW = 'flex gap-5 border-b border-line py-6 first:pt-0 last:border-b-0 last:pb-0'
const ICON = 'grid size-11 shrink-0 place-items-center rounded-full border border-(--field-border) text-gold'
const LABEL = 'mb-1 text-[0.6875rem] font-semibold tracking-[0.16em] text-ink-muted uppercase'

const InfoRow = ({ icon, label, children }: { icon: ReactNode, label: string, children: ReactNode }) => (
  <div className={ROW}>
    <span aria-hidden='true' className={ICON}>{icon}</span>
    <div className='min-w-0 flex-1'>
      <p className={LABEL}>{label}</p>
      {children}
    </div>
  </div>
)

const hoursRows = groupHours(bakery.openingHours)

const VisitSection = () => {
  const { t, locale } = useLocale()
  const { label: statusLabel, status } = useOpenStatus()
  const today = getTbilisiNow().day

  return (
    <section id='visit' aria-labelledby='visit-title' className='section-y relative'>
      <div className='container-page'>
        <SectionHeading id='visit-title' eyebrow={t.visit.eyebrow} title={t.visit.title} description={t.visit.description} />

        <div className='mt-14 grid gap-6 lg:grid-cols-12'>
          <div data-reveal='left' className='card-surface rounded-2xl p-6 sm:p-8 lg:col-span-5'>
            {statusLabel && (
              <p className='mb-8 inline-flex items-center gap-2.5 rounded-full border border-(--field-border) px-4 py-2 text-button font-medium text-heading'>
                <span className='status-dot' data-closed={!status?.isOpen} />
                {statusLabel}
              </p>
            )}

            <InfoRow icon={<MapPinIcon size={18} strokeWidth={1.6} />} label={t.visit.address}>
              <address className='text-heading not-italic'>{bakery.address[locale]}</address>
              <ExternalLink href={bakery.directionsUrl} className='arrow-link'>
                {t.actions.directions}
                <NavigationIcon size={14} strokeWidth={2} className='arrow-icon arrow-icon-diagonal' />
              </ExternalLink>
            </InfoRow>

            <InfoRow icon={<ClockIcon size={18} strokeWidth={1.6} />} label={t.visit.hours}>
              <table className='w-full text-left'>
                <caption className='sr-only'>{t.visit.hours}</caption>
                <tbody>
                  {hoursRows.map(({ from, to, opens, closes }) => {
                    const isToday = today >= from && today <= to
                    return (
                      <tr key={from} className={isToday ? 'text-heading' : 'text-ink-muted'}>
                        <th scope='row' className='py-0.5 pr-4 font-normal whitespace-nowrap'>
                          {from === to ? t.days.short[from] : `${t.days.short[from]} – ${t.days.short[to]}`}
                          {isToday && <span className='ml-2 text-caption text-primary'>· {t.visit.today}</span>}
                        </th>
                        <td className='py-0.5 text-right whitespace-nowrap tabular-nums'>{opens ? `${opens} – ${closes}` : t.visit.closed}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </InfoRow>

            <InfoRow icon={<PhoneIcon size={18} strokeWidth={1.6} />} label={t.visit.phone}>
              <a href={bakery.phoneHref} className='font-heading text-xl text-heading tabular-nums transition-colors hover:text-primary'>{bakery.phone}</a>
            </InfoRow>

            <InfoRow icon={<BikeIcon size={18} strokeWidth={1.6} />} label={t.visit.delivery}>
              <ul className='flex flex-col gap-1 text-ink'>
                <li className='flex items-center gap-2'>
                  <StarIcon size={14} fill='currentColor' className='text-gold' />
                  {format(t.visit.googleRating, { value: bakery.googleRating.value.toFixed(1), count: bakery.googleRating.count })}
                </li>
                <li className='flex items-center gap-2'>
                  <StarIcon size={14} fill='currentColor' className='text-gold' />
                  {format(t.visit.rating, { value: bakery.woltRating.value, count: bakery.woltRating.count })}
                </li>
              </ul>
              <div className='mt-4 flex flex-wrap gap-2'>
                <AppButton href={bakery.woltUrl[locale]} isCompact>
                  {t.actions.orderWolt}
                  <ArrowUpRightIcon size={16} strokeWidth={2} className='arrow-icon arrow-icon-diagonal' />
                </AppButton>
                <AppButton href={bakery.glovoUrl[locale]} variant='secondary' isCompact>
                  {t.actions.orderGlovo}
                  <ArrowUpRightIcon size={16} strokeWidth={2} className='arrow-icon arrow-icon-diagonal' />
                </AppButton>
              </div>
            </InfoRow>
          </div>

          <div data-reveal-image className='image-frame relative min-h-96 rounded-2xl border border-(--card-border) lg:col-span-7'>
            <iframe
              title={t.visit.mapTitle}
              src={bakery.mapEmbedUrl}
              loading='lazy'
              referrerPolicy='no-referrer-when-downgrade'
              className='absolute inset-0 size-full border-0 [filter:var(--map-filter)]'
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default VisitSection
