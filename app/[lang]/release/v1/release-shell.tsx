import FooterSection from '../../footer-section'
import { pageFonts } from '@/components/fonts'
import { JsonLd } from '@/components/json-ld'
import { Dictionary, Locale } from '@/dictionaries'
import { I18nProvider } from '@/providers/i18nProvider'
import { ReactNode } from 'react'
import { releaseSchema } from './meta'
import ReleaseCta from './release-cta'

export function ReleaseShell({
  lang,
  dictionary,
  children,
}: {
  lang: Locale
  dictionary: Dictionary
  children: ReactNode
}) {
  const { navbar, selectLanguage, footerSection, releaseV1 } = dictionary
  const texts = {
    navbar,
    selectLanguage,
    verbs: releaseV1.verbs,
  }

  return (
    <div className={`relative flex flex-col bg-background ${pageFonts}`}>
      <JsonLd data={releaseSchema(lang, releaseV1)} />
      <I18nProvider lang={lang} dictionary={texts}>
        <main className="flex flex-col">
          {children}
          <div className="relative z-10">
            <ReleaseCta page={releaseV1} />
          </div>
        </main>
        <footer className="relative z-10">
          <FooterSection lang={lang} copy={footerSection} />
        </footer>
      </I18nProvider>
    </div>
  )
}
