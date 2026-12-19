import { ArrowUpRightIcon, MenuIcon, PhoneIcon, XIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import ThemeToggle from 'src/core/components/Controls/ThemeToggle.tsx'
import MainLogo from 'src/core/components/Logos/MainLogo.tsx'
import { bakery } from 'src/data/bakery.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useOpenStatus from 'src/hooks/useOpenStatus.ts'
import useAppHeader from 'src/modules/header/hooks/useAppHeader.ts'
import LanguageSwitch from 'src/modules/header/views/LanguageSwitch.tsx'

const AppHeader = () => {
  const { t, to, locale } = useLocale()
  const { label: statusLabel, status } = useOpenStatus()
  const { navItems, headerRef, isHidden, isScrolled, menuRef, openMenu, closeMenu } = useAppHeader()

  return (
    <>
      {/* Keyboard focus inside brings a hidden header back. */}
      <header
        ref={headerRef}
        className={`pointer-events-none fixed inset-x-0 top-3.5 z-40 transition-[translate] duration-500 ease-premium has-focus-visible:translate-y-0 ${isHidden ? '-translate-y-28' : ''}`}
      >
        <div className='container-page'>
          <div
            className={`header-bar pointer-events-auto flex h-(--header-height) items-center justify-between gap-3 rounded-full border pr-2.5 pl-5 transition-[background-color,border-color,box-shadow] duration-500 xl:gap-6 ${
              isScrolled ? 'border-(--card-border) bg-(--glass) shadow-card backdrop-blur-xl' : 'border-transparent'
            }`}
          >
            <Link to={to('/')} aria-label={t.seo.brand} className='header-item rounded-full'><MainLogo /></Link>

            <nav aria-label={t.drawer.label} className='hidden lg:block'>
              <ul className='flex items-center gap-6 xl:gap-9'>
                {navItems.map(({ label, path }) => (
                  <li key={path} className='header-item'>
                    <Link to={path} className='nav-link inline-flex min-h-11 items-center text-button font-medium text-ink whitespace-nowrap'>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className='flex items-center gap-1 sm:gap-2'>
              {/* Phones have room for the logo and the menu button only: these two move into the menu there. */}
              <div className='header-item flex max-sm:hidden'><ThemeToggle /></div>
              <div className='header-item max-sm:hidden'><LanguageSwitch /></div>
              <div className='header-item flex lg:hidden'>
                <button type='button' aria-label={t.drawer.open} aria-haspopup='dialog' onClick={openMenu} className='icon-btn'>
                  <MenuIcon size={24} strokeWidth={1.6} />
                </button>
              </div>
              <div className='header-item hidden xl:block'>
                <AppButton href={bakery.woltUrl[locale]} isCompact className='whitespace-nowrap'>
                  {t.actions.orderWolt}
                  <ArrowUpRightIcon size={16} strokeWidth={2} className='arrow-icon arrow-icon-diagonal' />
                </AppButton>
              </div>
            </div>
          </div>
        </div>
      </header>

      <dialog ref={menuRef} aria-label={t.drawer.label} className='mobile-menu'>
        <div className='container-page flex min-h-full flex-col pb-8'>
          <div className='flex h-(--header-space) shrink-0 items-center justify-between pt-3.5'>
            <span className='pl-5'><MainLogo /></span>
            <button type='button' aria-label={t.drawer.close} onClick={closeMenu} className='icon-btn mr-2.5'>
              <XIcon size={24} strokeWidth={1.6} />
            </button>
          </div>

          <nav aria-label={t.drawer.label} className='my-8'>
            <ul>
              {navItems.map(({ label, path }, index) => (
                <li key={path} style={{ transitionDelay: `${0.12 + index * 0.06}s` }} className='mobile-menu-item border-b border-line'>
                  <Link to={path} onClick={closeMenu} className='group flex min-h-18 items-center justify-between font-heading text-3xl text-heading'>
                    {label}
                    <span aria-hidden='true' className='font-body text-caption text-ink-muted tabular-nums'>0{index + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div style={{ transitionDelay: '0.45s' }} className='mobile-menu-item mb-8 flex items-center justify-between sm:hidden'>
            <LanguageSwitch />
            <ThemeToggle />
          </div>

          <div style={{ transitionDelay: '0.5s' }} className='mobile-menu-item mt-auto flex flex-col gap-3'>
            {statusLabel && (
              <p className='mb-2 flex items-center gap-2.5 text-button text-ink-muted'>
                <span className='status-dot' data-closed={!status?.isOpen} />
                {statusLabel}
              </p>
            )}
            <div className='grid gap-3'>
              <AppButton href={bakery.woltUrl[locale]} onClick={closeMenu}>
                {t.actions.orderWolt}
                <ArrowUpRightIcon size={18} strokeWidth={2} className='arrow-icon arrow-icon-diagonal' />
              </AppButton>
              <AppButton href={bakery.glovoUrl[locale]} variant='secondary'>
                {t.actions.orderGlovo}
                <ArrowUpRightIcon size={18} strokeWidth={2} className='arrow-icon arrow-icon-diagonal' />
              </AppButton>
            </div>
            <AppButton href={bakery.phoneHref} variant='secondary'>
              <PhoneIcon size={18} strokeWidth={1.8} />
              {bakery.phone}
            </AppButton>
          </div>
        </div>
      </dialog>
    </>
  )
}

export default AppHeader
