import { Reveal } from '@/components/motion/reveal'
import { COMMAND, RichText } from '@/components/rich-text'
import { Dictionary } from '@/dictionaries'
import { cn } from '@/lib/utils'
import { ArrowRight } from 'lucide-react'
import styles from './release.module.css'

type Item = {
  name: string
  description: string
}

type Rename = {
  category: string
  before: string[]
  after: string
  note: string
}

export default function ReleaseAdmins({ page }: { page: Dictionary }) {
  const { admins } = page

  const changes = (
    <>
      <div className="container max-w-6xl pt-16">
        <Reveal className="flex flex-col gap-1">
          <h3 className="text-2xl font-bold">{admins.changesTitle}</h3>
          <p className="text-muted-foreground">{admins.changesDescription}</p>
        </Reveal>
      </div>
      <ul className="container grid max-w-6xl gap-x-12 pt-6 sm:grid-cols-2">
        {admins.changes.map((item: Item, index: number) => (
          <Reveal
            as="li"
            key={item.name}
            delay={(index % 2) * 80}
            className="flex flex-col gap-1 border-t py-4"
          >
            <span className="font-medium">
              <RichText text={item.name} />
            </span>
            <span className="text-muted-foreground">
              <RichText text={item.description} />
            </span>
          </Reveal>
        ))}
      </ul>
    </>
  )

  const renames = (
    <div className="container max-w-6xl pt-12">
      <Reveal className="flex flex-col gap-1">
        <h3 className="text-2xl font-bold">{admins.renamesTitle}</h3>
        <p className="text-muted-foreground">{admins.renamesDescription}</p>
      </Reveal>
      <div className="mt-6 overflow-hidden rounded-2xl border">
        <div
          aria-hidden="true"
          className="hidden grid-cols-[140px_minmax(0,1fr)_40px_minmax(0,0.8fr)] gap-4 bg-keiko-bg-secondary px-6 py-3 text-sm text-muted-foreground md:grid"
        >
          <span />
          <span>{admins.renamesHead[0]}</span>
          <span />
          <span>{admins.renamesHead[1]}</span>
        </div>
        <ul>
          {admins.renames.map((rename: Rename, index: number) => (
            <Reveal
              as="li"
              key={rename.category}
              delay={index * 100}
              className="grid gap-3 border-t px-6 py-5 first:border-t-0 md:grid-cols-[140px_minmax(0,1fr)_40px_minmax(0,0.8fr)] md:items-center md:gap-4 md:first:border-t"
            >
              <span className="font-semibold">{rename.category}</span>
              <span className="flex flex-wrap gap-x-4 gap-y-1">
                <span className="sr-only">{admins.renamesHead[0]}: </span>
                {rename.before.map((command) => (
                  <del
                    key={command}
                    className="text-sm font-medium text-muted-foreground decoration-muted-foreground/60"
                  >
                    {command}
                  </del>
                ))}
              </span>
              <ArrowRight
                size={20}
                aria-hidden="true"
                className={cn(
                  'rotate-90 text-keiko-bg-primary md:rotate-0',
                  styles.slideOut,
                )}
              />
              <span className="flex flex-col items-start gap-1">
                <span className="sr-only">{admins.renamesHead[1]}: </span>
                <ins className={cn('text-lg no-underline', COMMAND.light)}>
                  {rename.after}
                </ins>
                <span className="text-sm text-muted-foreground">
                  <RichText text={rename.note} className="whitespace-nowrap" />
                </span>
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  )

  return (
    <section id="admins" className="scroll-mt-4 bg-background pb-16 md:pb-24">
      {renames}
      {changes}
    </section>
  )
}
