import { Route, Routes } from 'react-router-dom'
import PageCurtain from 'src/core/components/Motion/PageCurtain.tsx'
import type { Locale } from 'src/core/types'
import usePageTransition from 'src/hooks/usePageTransition.ts'
import PublicLayout from 'src/layouts/PublicLayout.tsx'
import NotFoundPage from 'src/modules/notFound/views/IndexPage.tsx'
import { routes } from 'src/router/routes.ts'

/** The key restarts a page, and so its enter animation, when the language changes. */
const getPageRoutes = (locale: Locale) => routes.map(({ path, element: Page }) =>
  path === ''
    ? <Route key='index' index element={<Page key={locale} />} />
    : <Route key={path} path={path} element={<Page key={locale} />} />
)

/** Georgian lives at the root, English under /en. Both render the same module routes. */
const App = () => {
  const { location, curtainRef } = usePageTransition()

  return (
    <>
      <Routes location={location}>
        <Route element={<PublicLayout />}>
          <Route path='/'>{getPageRoutes('ka')}</Route>
          <Route path='/en'>{getPageRoutes('en')}</Route>
          <Route path='*' element={<NotFoundPage />} />
        </Route>
      </Routes>
      <PageCurtain ref={curtainRef} />
    </>
  )
}

export default App
