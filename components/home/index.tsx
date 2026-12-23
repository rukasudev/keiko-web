import { SiteFooter } from '@/components/home/site-footer'
import { Navbar } from '@/components/navbar'
import type { HomeCopy, Locale } from '@/dictionaries'
import { inviteUrl } from '@/lib/site'
import { pageCopy } from './copy'
import { KeikoDay } from './day'
import {
  About,
  Catalog,
  Closing,
  Opening,
  Questions,
  Release,
  Stages,
  Start,
} from './sections'

export default function Home({ lang, copy }: { lang: Locale; copy: HomeCopy }) {
  const { nav } = copy
  const props = { lang, copy, page: pageCopy(lang) }

  return (
    <>
      <header className="bg-keiko-bg-primary">
        <Navbar
          items={[
            { href: '#start', label: nav.start },
            { href: '#news', label: nav.features },
            { href: '#faq', label: nav.faq },
          ]}
          action={{ href: inviteUrl('site-nav'), label: nav.add }}
        />
      </header>
      <main>
        <Opening {...props} />
        <About {...props} />
        <Stages {...props} />
        <Start {...props} />
        <KeikoDay lang={lang} />
        <Catalog {...props} />
        <Release {...props} />
        <Questions {...props} />
        <Closing {...props} />
      </main>
      <SiteFooter lang={lang} copy={copy} />
    </>
  )
}
