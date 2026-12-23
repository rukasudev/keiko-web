import type { Metadata } from 'next'
import type { Locale } from '@/dictionaries'

export const SITE_URL = 'https://www.keikobot.com'
export const SUPPORT_URL = 'https://api.keikobot.com/v1/support'
export const V1_RELEASED_ON: string = ''
const INVITE_URL = 'https://api.keikobot.com/v1/invite'

const LOCALES: Record<Locale, string> = { en: 'en_US', pt: 'pt_BR' }

export const inviteUrl = (source: string) =>
  `${INVITE_URL}?source=${encodeURIComponent(source)}`

export const localePath = (lang: Locale, path = '') =>
  lang === 'en' ? path || '/' : `/${lang}${path}`

export const pageUrl = (lang: Locale, path = '') =>
  lang === 'en' ? `${SITE_URL}${path}` : `${SITE_URL}/${lang}${path}`

export const languagesFor = (path = '') => ({
  en: pageUrl('en', path),
  pt: pageUrl('pt', path),
  'x-default': pageUrl('en', path),
})

type PageMetadata = {
  lang: Locale
  path?: string
  title: string
  description: string
  imageAlt: string
  image?: string
  type?: 'website' | 'article'
}

export function pageMetadata({
  lang,
  path = '',
  title,
  description,
  imageAlt,
  image: url = `/og.${lang}.png`,
  type = 'website',
}: PageMetadata): Metadata {
  const image = { url, width: 1200, height: 630 }
  return {
    title,
    description,
    alternates: {
      canonical: pageUrl(lang, path),
      languages: languagesFor(path),
    },
    openGraph: {
      title,
      description,
      url: pageUrl(lang, path),
      siteName: 'Keiko Bot',
      locale: LOCALES[lang],
      alternateLocale: LOCALES[lang === 'en' ? 'pt' : 'en'],
      type,
      images: [{ ...image, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  }
}
