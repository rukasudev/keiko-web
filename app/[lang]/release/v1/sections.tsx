import { Dictionary, Locale } from '@/dictionaries'
import { ReactNode } from 'react'
import screens from '@/dictionaries/release-v1-screens.json'
import { Tour } from './islands'
import { changelogFor } from './meta'
import ReleaseAdmins from './release-admins'
import ReleaseBetter from './release-better'
import ReleaseChangelog from './release-changelog'
import ReleaseHood from './release-hood'
import ReleaseNews from './release-news'
import ReleaseTry from './release-try'
import type { TourProps } from './tour'

const SHOTS = screens as unknown as Record<
  Locale,
  Record<string, TourProps['flows'][number]['shots']>
>

function BeforeAfter({ page, lang }: { page: Dictionary; lang: Locale }) {
  const { better } = page
  const flows: TourProps['flows'] = better.flows
  return (
    <Tour
      flows={flows.map(({ id, tab, line, before, after }) => ({
        id,
        tab,
        line,
        before,
        after,
        shots: SHOTS[lang][id],
      }))}
      lang={lang}
      labels={{
        screens: better.screens,
        position: better.position,
        done: better.done,
        pause: better.pause,
        play: better.play,
        tabs: better.tabs,
      }}
    />
  )
}

export function sectionsFor({
  page,
  lang,
}: {
  page: Dictionary
  lang: Locale
}): Record<string, ReactNode> {
  return {
    news: <ReleaseNews page={page} lang={lang} />,
    better: (
      <ReleaseBetter page={page} lang={lang}>
        <BeforeAfter page={page} lang={lang} />
      </ReleaseBetter>
    ),
    try: <ReleaseTry page={page} lang={lang} />,
    admins: <ReleaseAdmins page={page} />,
    hood: <ReleaseHood page={page} />,
    changelog: <ReleaseChangelog page={page} groups={changelogFor(lang)} />,
  }
}
