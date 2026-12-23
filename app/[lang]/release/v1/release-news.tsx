import { Reveal } from '@/components/motion/reveal'
import { Dictionary, Locale } from '@/dictionaries'
import { FeatureTabs } from './feature-tabs'

export default function ReleaseNews({
  page,
  lang,
}: {
  page: Dictionary
  lang: Locale
}) {
  const { news, demos } = page

  return (
    <section id="news" className="scroll-mt-4 bg-background pb-16 md:pb-24">
      <Reveal
        className="container grid max-w-6xl gap-8 pt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start"
        delay={100}
      >
        <FeatureTabs
          features={news.features}
          demos={demos}
          label={news.title}
          lang={lang}
        />
      </Reveal>
    </section>
  )
}
