import { MoonIcon, SunIcon } from 'lucide-react'
import useLocale from 'src/hooks/useLocale.ts'
import useTheme from 'src/hooks/useTheme.ts'

const ThemeToggle = () => {
  const { t } = useLocale()
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type='button'
      aria-label={isDark ? t.theme.toLight : t.theme.toDark}
      onClick={({ currentTarget }) => {
        const { left, top, width, height } = currentTarget.getBoundingClientRect()
        toggleTheme(left + width / 2, top + height / 2)
      }}
      className='icon-btn relative'
    >
      <SunIcon size={20} strokeWidth={1.8} className={`absolute inset-0 m-auto transition-[opacity,rotate,scale] duration-500 ease-premium ${isDark ? '' : 'scale-50 -rotate-90 opacity-0'}`} />
      <MoonIcon size={20} strokeWidth={1.8} className={`absolute inset-0 m-auto transition-[opacity,rotate,scale] duration-500 ease-premium ${isDark ? 'scale-50 rotate-90 opacity-0' : ''}`} />
    </button>
  )
}

export default ThemeToggle
