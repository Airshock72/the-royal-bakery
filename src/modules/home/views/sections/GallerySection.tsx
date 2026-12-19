import { MoveRightIcon } from 'lucide-react'
import StockPhotoNote from 'src/core/components/Decor/StockPhotoNote.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import { type ImageKey, images } from 'src/data/images.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useGalleryAnimation from 'src/modules/home/hooks/useGalleryAnimation.ts'

interface GalleryItem {
  image: ImageKey
  isTall: boolean
}

const ITEMS: Array<GalleryItem> = [
  { image: 'croissantTray', isTall: false },
  { image: 'eclairsWide', isTall: true },
  { image: 'breadWide', isTall: false },
  { image: 'cocoaBunsWide', isTall: true },
  { image: 'display', isTall: false },
  { image: 'pakhlavaWide', isTall: true },
  { image: 'simitWide', isTall: false },
  { image: 'iriskaWide', isTall: true },
  { image: 'kadaWide', isTall: false }
]

const GallerySection = () => {
  const { t, locale } = useLocale()
  const ref = useGalleryAnimation()

  return (
    <section ref={ref} id='gallery' aria-labelledby='gallery-title' className='relative overflow-hidden md:flex md:motion-safe:h-dvh md:items-center md:motion-reduce:py-28'>
      <div className='w-full py-20 md:py-0'>
        <div className='gallery-track flex items-center gap-5 overflow-x-auto px-(--container-padding) [scrollbar-width:none] max-md:snap-x max-md:snap-mandatory md:gap-8 md:motion-safe:overflow-visible md:pr-[12vw] md:pl-[max(var(--container-padding),calc((100vw-var(--container-width))/2))]'>
          <div className='flex w-[78vw] shrink-0 snap-start flex-col justify-center sm:w-[60vw] md:w-[34vw] lg:w-[28vw] md:pr-6'>
            <p data-reveal className='eyebrow mb-5'>{t.gallery.eyebrow}</p>
            <AnimatedTitle id='gallery-title' text={t.gallery.title} />
            <p data-reveal className='mt-6 flex items-center gap-3 text-button text-ink-muted'>
              {t.gallery.hint}
              <MoveRightIcon size={20} strokeWidth={1.5} className='text-gold' />
            </p>
            <StockPhotoNote className='mt-6 max-w-72 text-ink-muted' />
          </div>

          {ITEMS.map(({ image, isTall }) => (
            <figure key={image} className='gallery-item shrink-0 snap-center'>
              <div
                className={`image-frame rounded-2xl ${
                  isTall ? 'aspect-3/4 w-[64vw] sm:w-[40vw] md:h-[62dvh] md:w-auto' : 'aspect-4/3 w-[82vw] sm:w-[56vw] md:h-[50dvh] md:w-auto'
                }`}
              >
                <AppImage image={image} sizes='(min-width: 768px) 50vw, 82vw' />
              </div>
              <figcaption className='mt-4 flex items-center gap-3 text-caption text-ink-muted'>
                <span aria-hidden='true' className='h-px w-6 bg-gold' />
                {images[image].alt[locale]}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div aria-hidden='true' className='absolute inset-x-0 bottom-10 hidden md:block'>
        <div className='container-page'>
          <div className='h-px bg-line'><div className='gallery-progress h-px origin-left bg-gold shadow-[0_0_10px_var(--neon)]' /></div>
        </div>
      </div>
    </section>
  )
}

export default GallerySection
