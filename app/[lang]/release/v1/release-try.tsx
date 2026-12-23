import { Reveal } from '@/components/motion/reveal'
import { Dictionary, Locale } from '@/dictionaries'
import { TryChat } from './islands'

export default function ReleaseTry({
  page,
  lang,
}: {
  page: Dictionary
  lang: Locale
}) {
  const copy = page.try
  const { people, ephemeral, dismiss } = page.demos

  return (
    <section
      id="try"
      className="scroll-mt-4 bg-keiko-bg-secondary pb-16 md:pb-24"
    >
      <Reveal className="container max-w-3xl pt-10" delay={100}>
        <TryChat
          copy={copy}
          names={{ keiko: people.keiko, ephemeral, dismiss }}
          lang={lang}
        />
      </Reveal>
    </section>
  )
}
