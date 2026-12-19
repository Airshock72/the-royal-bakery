import type { RouteType } from 'src/core/types'
import IndexPage from 'src/modules/menu/views/IndexPage.tsx'

export default [
  {
    path: 'menu',
    element: IndexPage
  }
] satisfies Array<RouteType>
