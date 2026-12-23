import { ReactNode } from 'react'
import { JsonLd } from '@/components/json-ld'
import { pageFonts } from '@/components/fonts'
import { Locale, getDictionary } from '@/dictionaries'
import { SITE_URL, inviteUrl, pageUrl } from '@/lib/site'
import { I18nProvider } from '@/providers/i18nProvider'

const schemaFor = (lang: Locale, title: string, description: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Keiko Bot',
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      sameAs: ['https://github.com/rukasudev/keiko-bot'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Keiko Bot',
      url: SITE_URL,
      inLanguage: ['pt-BR', 'en'],
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Keiko Bot',
      headline: title,
      description,
      url: pageUrl(lang),
      image: `${SITE_URL}/og.${lang}.png`,
      applicationCategory: 'CommunicationApplication',
      operatingSystem: 'Discord',
      softwareVersion: '1.0.0',
      installUrl: inviteUrl('site-schema'),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
})

export async function HomeShell({
  lang,
  children,
}: {
  lang: Locale
  children: ReactNode
}) {
  const { title, description, navbar, selectLanguage } =
    await getDictionary(lang)

  return (
    <div className={`relative flex flex-col bg-background ${pageFonts}`}>
      <JsonLd data={schemaFor(lang, title, description)} />
      <I18nProvider lang={lang} dictionary={{ navbar, selectLanguage }}>
        {children}
      </I18nProvider>
    </div>
  )
}
