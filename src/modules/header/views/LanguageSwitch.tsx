import { Link } from 'react-router-dom'
import { dictionaries } from 'src/core/i18n'
import type { Locale } from 'src/core/types'
import useLocale from 'src/hooks/useLocale.ts'

const LANGUAGES: Array<{ language: Locale, label: string }> = [
  { language: 'ka', label: 'ქარ' },
  { language: 'en', label: 'EN' }
]

const ITEM = 'relative flex items-center justify-center rounded-full text-sm font-semibold transition-colors'

/** Both languages side by side, with a thumb under the current one. */
const LanguageSwitch = () => {
  const { t, locale, otherLocalePath } = useLocale()

  return (
    <div role='group' aria-label={t.language} className='relative grid h-11 w-25 shrink-0 grid-cols-2 rounded-full bg-(--field) p-1'>
      <span
        aria-hidden='true'
        className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-(image:--gradient-gold) transition-[translate] duration-500 ease-premium ${locale === 'en' ? 'translate-x-full' : ''}`}
      />
      {LANGUAGES.map(({ language, label }) => language === locale
        ? <span key={language} lang={language} aria-current='true' className={`${ITEM} text-(--button-ink)`}>{label}</span>
        : (
          <Link
            key={language}
            to={otherLocalePath}
            lang={language}
            hrefLang={language}
            aria-label={dictionaries[language].languageName}
            className={`${ITEM} text-ink-muted hover:text-heading`}
          >
            {label}
          </Link>
        ))}
    </div>
  )
}

export default LanguageSwitch
