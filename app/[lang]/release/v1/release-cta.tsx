import { Reveal } from '@/components/motion/reveal'
import { RichText } from '@/components/rich-text'
import { Dictionary } from '@/dictionaries'
import { InviteButton } from './buttons'
import { KeikoButton } from './keiko-button'
import styles from './release.module.css'

export default function ReleaseCta({ page }: { page: Dictionary }) {
  const { cta, hero } = page

  return (
    <section id="add" className="bg-background pb-16 md:pb-24">
      <Reveal className="container max-w-6xl">
        <div className="flex flex-col items-center gap-6 overflow-hidden rounded-2xl bg-keiko-bg-primary p-8 text-white md:flex-row md:justify-center md:gap-12 md:p-12">
          <KeikoButton
            label={hero.celebrate}
            src="/KEIKO_03.png"
            alt={cta.imageAlt}
            size={200}
            imageClass={`w-40 md:w-48 ${styles.wag}`}
          />
          <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
            <h2 className="text-balance text-3xl font-black">{cta.title}</h2>
            <p className="max-w-md text-balance">
              <RichText text={cta.description} />
            </p>
            <InviteButton
              source="release-cta"
              label={hero.invite}
              className="mt-2"
            />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
