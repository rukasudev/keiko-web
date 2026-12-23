import type { Metadata } from 'next'

const TITLES = {
  pt: 'Página não encontrada | Keiko Bot',
  en: 'Page not found | Keiko Bot',
}

export const missingMetadata = (lang: string): Metadata => ({
  title: TITLES[lang === 'pt' ? 'pt' : 'en'],
  robots: { index: false },
  alternates: { canonical: null, languages: {} },
})
