import { useLayoutEffect } from 'react'
import { Outlet } from 'react-router-dom'
import BackToTop from 'src/core/components/Controls/BackToTop.tsx'
import AppHeader from 'src/modules/header/views/IndexPage.tsx'
import AppFooter from 'src/modules/footer/views/IndexPage.tsx'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollToHash from 'src/hooks/useScrollToHash.ts'

const PublicLayout = () => {
  const { t, locale } = useLocale()
  useScrollToHash()

  // Before paint: heading sizes and fonts depend on :lang().
  useLayoutEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <>
      <a href='#main' className='app-btn app-btn-primary fixed! left-4 top-4 z-50 -translate-y-24 focus:translate-y-0'>
        {t.skipToContent}
      </a>
      <AppHeader />
      <main id='main' tabIndex={-1} className='overflow-x-clip outline-none'>
        <Outlet />
      </main>
      <AppFooter />
      <BackToTop />
    </>
  )
}

export default PublicLayout
