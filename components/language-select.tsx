'use client'

import { selectTrigger } from '@/components/ui/select-trigger'
import { cn } from '@/lib/utils'
import { I18nContext } from '@/providers/i18nProvider'
import { ChevronDown } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import {
  KeyboardEvent,
  Suspense,
  lazy,
  useContext,
  useEffect,
  useState,
} from 'react'

export type Languages = {
  lang: string
  title: string
  names: Record<string, string>
}

const SAVED = 'userLang'
const YEAR = 60 * 60 * 24 * 365
export const FLAGS: Record<string, string> = { pt: '🇧🇷', en: '🇺🇸' }
export const TRIGGER = 'w-[150px] bg-keiko-bg-primary'

const loadMenu = () => import('./language-menu')
const LanguageMenu = lazy(() =>
  loadMenu().catch(() => {
    window.location.reload()
    return new Promise<never>(() => undefined)
  }),
)
const warmMenu = () => {
  loadMenu().catch(() => undefined)
}

const getPathForLang = (lang: string, pathname: string) => {
  const page = pathname.replace(/^\/(pt|en)(?=\/|$)/, '').replace(/^\/$/, '')
  return lang === 'en' ? page || '/' : `/${lang}${page}`
}

const save = (lang: string) => {
  document.cookie = `${SAVED}=${lang}; path=/; max-age=${YEAR}; samesite=lax`
}

export function LanguageSelect() {
  const { i18n, lang } = useContext(I18nContext)
  const router = useRouter()
  const pathname = usePathname()
  const [selectedLang, setSelectedLang] = useState(lang)
  const [opened, setOpened] = useState(false)
  const { title, languages } = i18n.selectLanguage
  const names = { pt: languages[0], en: languages[1] } as Languages['names']

  const handleLanguageChange = (newLang: string) => {
    setSelectedLang(newLang)
    save(newLang)
    router.push(getPathForLang(newLang, pathname) + window.location.search)
  }
  const onKey = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    setOpened(true)
  }

  useEffect(() => setSelectedLang(lang), [lang])

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SAVED)
      if (saved && !document.cookie.includes(`${SAVED}=`)) save(saved)
    } catch {}
  }, [])

  const closed = (
    <button
      type="button"
      role="combobox"
      aria-controls="language-menu"
      aria-label={title}
      aria-expanded={false}
      aria-haspopup="listbox"
      onPointerEnter={warmMenu}
      onFocus={warmMenu}
      onKeyDown={onKey}
      onClick={() => setOpened(true)}
      className={cn(selectTrigger, TRIGGER)}
    >
      {FLAGS[selectedLang]} <span>{names[selectedLang]}</span>
      <ChevronDown className="h-4 w-4 opacity-50" aria-hidden="true" />
    </button>
  )

  return (
    <div className="container flex justify-end md:justify-between">
      {opened ? (
        <Suspense fallback={closed}>
          <LanguageMenu
            lang={selectedLang}
            title={title}
            names={names}
            onPick={handleLanguageChange}
          />
        </Suspense>
      ) : (
        closed
      )}
    </div>
  )
}
