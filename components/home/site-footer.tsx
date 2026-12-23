import type { HomeCopy, Locale } from '@/dictionaries'
import { SUPPORT_URL, inviteUrl, localePath } from '@/lib/site'

const REPOSITORY = 'https://github.com/rukasudev/keiko-bot'

const LINK =
  'inline-flex min-h-11 items-center text-sm text-slate-600 hover:text-slate-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue'

export function SiteFooter({ lang, copy }: { lang: Locale; copy: HomeCopy }) {
  const { nav, footer } = copy
  const home = localePath(lang)
  const groups = [
    {
      title: footer.site,
      links: [
        { href: `${home}#features`, label: nav.catalog },
        { href: localePath(lang, '/release/v1'), label: nav.news },
        { href: inviteUrl('site-footer'), label: nav.add },
      ],
    },
    {
      title: footer.help,
      links: [
        { href: `${home}#faq`, label: nav.faq },
        { href: SUPPORT_URL, label: nav.support },
        { href: REPOSITORY, label: footer.code },
      ],
    },
    {
      title: footer.legal,
      links: [
        { href: localePath(lang, '/terms'), label: footer.terms },
        { href: localePath(lang, '/privacy'), label: footer.privacy },
      ],
    },
  ]

  return (
    <footer className="border-t border-slate-900/10 bg-white">
      <div className="container flex max-w-6xl flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-lg font-bold text-slate-900">Keiko</p>
          <p className="mt-1 text-sm text-slate-600">{footer.madeBy}</p>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-6 sm:grid-cols-3">
          {groups.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <p className="text-sm font-semibold text-slate-900">{title}</p>
              <ul className="mt-1">
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <a href={href} className={LINK}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  )
}
