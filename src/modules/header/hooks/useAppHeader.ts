import { type RefObject, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { getEnterDelay } from 'src/core/motion/pageEnter.ts'
import useGsap from 'src/hooks/useGsap.ts'
import useLocale from 'src/hooks/useLocale.ts'

/** Scrolling less than this neither hides nor shows the header. */
const SCROLL_TOLERANCE = 6
const ALWAYS_SHOWN_UNTIL = 120
const DESKTOP_QUERY = '(min-width: 1024px)'

export interface NavItem {
  label: string
  path: string
}

interface UseAppHeader {
  navItems: Array<NavItem>
  headerRef: RefObject<HTMLElement | null>
  isHidden: boolean
  /** Past the top of the page: the bar gets its glass background. */
  isScrolled: boolean
  menuRef: RefObject<HTMLDialogElement | null>
  openMenu: () => void
  closeMenu: () => void
}

const animateHeader = () => {
  const delay = getEnterDelay()
  gsap.from('.header-bar', { y: -100, opacity: 0, duration: 1, delay, ease: 'power3.out', clearProps: 'transform,opacity' })
  gsap.from('.header-item', { y: -16, opacity: 0, duration: 0.6, delay: delay + 0.4, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity' })
}

const useAppHeader = (): UseAppHeader => {
  const { t, to } = useLocale()
  const [isHidden, setIsHidden] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useGsap<HTMLElement>(animateHeader)
  const menuRef = useRef<HTMLDialogElement>(null)

  const openMenu = () => menuRef.current?.showModal()
  const closeMenu = () => menuRef.current?.close()

  useEffect(() => {
    let previous = window.scrollY
    // Hides on the way down, returns on the way up.
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
      const distance = window.scrollY - previous
      if (Math.abs(distance) < SCROLL_TOLERANCE) return
      previous = window.scrollY
      setIsHidden(distance > 0 && window.scrollY > ALWAYS_SHOWN_UNTIL)
    }
    const desktopMedia = window.matchMedia(DESKTOP_QUERY)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    desktopMedia.addEventListener('change', closeMenu)
    return () => {
      window.removeEventListener('scroll', onScroll)
      desktopMedia.removeEventListener('change', closeMenu)
    }
  }, [])

  return {
    navItems: [
      { label: t.nav.about, path: to('/#about') },
      { label: t.nav.favourites, path: to('/#favourites') },
      { label: t.nav.menu, path: to('/menu') },
      { label: t.nav.cakes, path: to('/#cakes') },
      { label: t.nav.visit, path: to('/#visit') }
    ],
    headerRef,
    isHidden,
    isScrolled,
    menuRef,
    openMenu,
    closeMenu
  }
}

export default useAppHeader
