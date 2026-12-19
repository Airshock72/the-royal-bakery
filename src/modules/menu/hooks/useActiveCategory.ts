import { useEffect, useState } from 'react'
import { menu } from 'src/data/menu.ts'

/** The category section that crosses the upper third of the screen, for the sticky category bar. */
const useActiveCategory = (): string => {
  const [activeId, setActiveId] = useState(menu[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(({ isIntersecting }) => isIntersecting)
        if (visible.length) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -65% 0px' }
    )
    menu.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  return activeId
}

export default useActiveCategory
