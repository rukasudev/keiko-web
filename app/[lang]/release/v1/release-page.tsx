import { Navbar } from '@/components/navbar'
import { Locale, getDictionary } from '@/dictionaries'
import { InviteButton, WhiteButton } from './buttons'
import { KeikoButton } from './keiko-button'
import { heroCounts, navFor } from './meta'
import { ReleaseShell } from './release-shell'
import styles from './release.module.css'
import { sectionsFor } from './sections'
import { Opening } from './opening'
import { SmoothScroll } from './smooth-scroll'
import { Chapter, Swell } from './swell'

const WHITE = '#FFFFFF'
const MIST = '#F4F7FA'
const TONES: Record<string, string> = {
  news: WHITE,
  better: MIST,
  try: MIST,
  admins: WHITE,
  hood: MIST,
  changelog: WHITE,
}

export default async function ReleasePage({ lang }: { lang: Locale }) {
  const dictionary = await getDictionary(lang)
  const page = dictionary.releaseV1
  const { hero, journey } = page
  const chapters: Chapter[] = journey.chapters
  const sections = sectionsFor({ page, lang })

  return (
    <ReleaseShell lang={lang} dictionary={dictionary}>
      <SmoothScroll />
      <Opening
        copy={journey.intro}
        counts={heroCounts(page)}
        navbar={<Navbar items={navFor(lang, page)} />}
        actions={
          <>
            <InviteButton source="release-journey" label={hero.invite} />
            <WhiteButton href="#changelog" label={hero.changelogLink} />
          </>
        }
        keiko={
          <KeikoButton
            label={hero.celebrate}
            src="/KEIKO_01.png"
            alt={hero.imageAlt}
            size={320}
            priority
            className="w-32 md:w-80"
            buttonClass={`block w-full ${styles.fadeIn}`}
            imageClass="w-full"
          />
        }
      />
      {chapters.map(({ id, title, line }, index) => (
        <div key={id} className="relative z-10">
          <Swell
            chapter={{ id, title, line }}
            above={TONES[chapters[index - 1]?.id]}
            below={TONES[id]}
          />
          {sections[id]}
        </div>
      ))}
    </ReleaseShell>
  )
}
