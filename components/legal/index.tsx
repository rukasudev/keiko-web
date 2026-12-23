import { readFile } from 'fs/promises'
import path from 'path'
import { Navbar } from '@/components/navbar'
import { HomeShell } from '@/components/home/home-shell'
import { SiteFooter } from '@/components/home/site-footer'
import { type Locale, getHomeCopy } from '@/dictionaries'
import { localePath, pageMetadata } from '@/lib/site'
import { Markdown, anchorOf, blocksOf } from './markdown'

export type LegalText = 'terms' | 'privacy'

const LABELS = {
  pt: { home: 'Início', contents: 'Nesta página' },
  en: { home: 'Home', contents: 'On this page' },
}

async function read(text: LegalText, lang: Locale) {
  const file = path.join(process.cwd(), 'content/legal', `${text}.${lang}.md`)
  const blocks = blocksOf(await readFile(file, 'utf8'))
  const named = (kind: string) =>
    blocks.flatMap((block) =>
      block.kind === kind && 'text' in block ? [block.text] : [],
    )
  return { blocks, title: named('title')[0], sections: named('section') }
}

function Contents({ sections }: { sections: string[] }) {
  return (
    <ol>
      {sections.map((section) => (
        <li key={section}>
          <a
            href={`#${anchorOf(section)}`}
            className="block py-2 text-sm text-slate-600 hover:text-slate-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue"
          >
            {section}
          </a>
        </li>
      ))}
    </ol>
  )
}

export async function legalMetadata(text: LegalText, lang: Locale) {
  const { title } = await read(text, lang)
  return {
    ...pageMetadata({
      lang,
      path: `/${text}`,
      title,
      description: title,
      imageAlt: title,
    }),
    robots: { index: false, follow: true },
  }
}

export async function LegalPage({
  text,
  lang,
}: {
  text: LegalText
  lang: Locale
}) {
  const { blocks, title, sections } = await read(text, lang)
  const copy = await getHomeCopy(lang)
  const labels = LABELS[lang]

  return (
    <HomeShell lang={lang}>
      <header className="bg-keiko-bg-primary pb-10 md:pb-14">
        <Navbar
          items={[
            { href: localePath(lang), label: labels.home },
            { href: localePath(lang, '/release/v1'), label: copy.nav.news },
          ]}
        />
        <div className="container max-w-6xl pt-8 md:pt-12">
          <h1 className="text-balance text-4xl font-black text-white md:text-5xl">
            {title}
          </h1>
        </div>
      </header>
      <main className="container grid max-w-6xl gap-8 py-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16 lg:py-14">
        <details className="border-b border-slate-900/10 pb-4 lg:hidden">
          <summary className="min-h-11 cursor-pointer content-center text-sm font-semibold text-slate-900">
            {labels.contents}
          </summary>
          <Contents sections={sections} />
        </details>
        <nav
          aria-label={labels.contents}
          className="hidden lg:sticky lg:top-8 lg:block lg:h-fit"
        >
          <p className="pb-2 text-sm font-semibold text-slate-900">
            {labels.contents}
          </p>
          <Contents sections={sections} />
        </nav>
        <article className="flex min-w-0 flex-col gap-4 text-slate-700">
          <Markdown blocks={blocks} />
        </article>
      </main>
      <SiteFooter lang={lang} copy={copy} />
    </HomeShell>
  )
}
