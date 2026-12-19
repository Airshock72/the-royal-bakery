import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'
import useSeo from 'src/hooks/useSeo.ts'
import HeroSection from 'src/modules/home/views/sections/HeroSection.tsx'
import MarqueeSection from 'src/modules/home/views/sections/MarqueeSection.tsx'
import AboutSection from 'src/modules/home/views/sections/AboutSection.tsx'
import FavouritesSection from 'src/modules/home/views/sections/FavouritesSection.tsx'
import MenuSection from 'src/modules/home/views/sections/MenuSection.tsx'
import GallerySection from 'src/modules/home/views/sections/GallerySection.tsx'
import CakesSection from 'src/modules/home/views/sections/CakesSection.tsx'
import ReviewsSection from 'src/modules/home/views/sections/ReviewsSection.tsx'
import VisitSection from 'src/modules/home/views/sections/VisitSection.tsx'

const IndexPage = () => {
  const { t } = useLocale()
  const ref = useScrollReveal<HTMLDivElement>()
  useSeo({ title: t.seo.title, description: t.seo.description })

  return (
    <div ref={ref}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <FavouritesSection />
      <MenuSection />
      <GallerySection />
      <CakesSection />
      <ReviewsSection />
      <VisitSection />
    </div>
  )
}

export default IndexPage
