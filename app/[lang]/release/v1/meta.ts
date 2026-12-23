import { Metadata } from 'next'
import changelogData from '@/dictionaries/release-v1-changelog.json'
import { Dictionary, Locale, getDictionary } from '@/dictionaries'
import {
  SITE_URL,
  V1_RELEASED_ON,
  localePath,
  pageMetadata,
  pageUrl,
} from '@/lib/site'

type Changelog = {
  categories: ({ id: string } & Record<Locale, string>)[]
  entries: ({ pr: number; category: string } & Record<Locale, string>)[]
  skipped: { pr: number }[]
}

export type Props = {
  params: {
    lang: Locale
  }
}

const changelog = changelogData as unknown as Changelog
const SHOWN = [
  'new_features',
  'improvements',
  'bug_fixes',
  'security',
  'reliability',
]
const PAGE = '/release/v1'
const picture = (lang: Locale) => `/release-v1/og.${lang}.png`

export async function releaseMetadata(lang: Locale): Promise<Metadata> {
  const { releaseV1 } = await getDictionary(lang)
  return pageMetadata({
    lang,
    path: PAGE,
    title: releaseV1.meta.title,
    description: releaseV1.meta.description,
    imageAlt: releaseV1.hero.imageAlt,
    image: picture(lang),
    type: 'article',
  })
}

export type ChangelogGroup = {
  id: string
  name: string
  first: number
  changes: string[]
}

export const changesIn = (groups: ChangelogGroup[]) =>
  groups.reduce((sum, group) => sum + group.changes.length, 0)

export function changelogFor(lang: Locale) {
  return changelog.categories
    .filter((category) => SHOWN.includes(category.id))
    .reduce<ChangelogGroup[]>((groups, category) => {
      const changes = changelog.entries
        .filter((entry) => entry.category === category.id)
        .map((entry) => entry[lang])
      const first = changesIn(groups) + 1
      return [
        ...groups,
        { id: category.id, name: category[lang], first, changes },
      ]
    }, [])
}

export function heroCounts(page: Dictionary) {
  const features: { id: string }[] = page.news.features
  return {
    features: features.filter((feature) => feature.id !== 'more').length,
    changes: changesIn(changelogFor('en')),
  }
}

export function navFor(lang: Locale, { navbar }: Dictionary) {
  return [
    { href: localePath(lang), label: navbar.home },
    ...['news', 'better', 'admins', 'changelog'].map((id) => ({
      href: `#${id}`,
      label: navbar[id],
    })),
  ]
}

export function releaseSchema(lang: Locale, { meta, navbar }: Dictionary) {
  const url = pageUrl(lang, PAGE)
  const publisher = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Keiko Bot',
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: meta.title,
        description: meta.description,
        url,
        mainEntityOfPage: url,
        image: `${SITE_URL}${picture(lang)}`,
        inLanguage: lang === 'pt' ? 'pt-BR' : 'en',
        ...(V1_RELEASED_ON && { datePublished: V1_RELEASED_ON }),
        author: publisher,
        publisher: { '@id': publisher['@id'] },
        about: {
          '@type': 'SoftwareApplication',
          name: 'Keiko Bot',
          applicationCategory: 'CommunicationApplication',
          operatingSystem: 'Discord',
          softwareVersion: '1.0.0',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { name: navbar.home, item: pageUrl(lang) },
          { name: meta.title, item: url },
        ].map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          ...crumb,
        })),
      },
    ],
  }
}
