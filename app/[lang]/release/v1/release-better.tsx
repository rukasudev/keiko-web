import { Reveal } from '@/components/motion/reveal'
import { Dictionary, Locale } from '@/dictionaries'
import { cn } from '@/lib/utils'
import { ReactNode } from 'react'
import { Count, Drop } from './drop'

export default function ReleaseBetter({
  page,
  lang,
  children,
}: {
  page: Dictionary
  lang: Locale
  children: ReactNode
}) {
  const { better } = page
  const counts: Count[] = better.counts
  const locale = lang === 'pt' ? 'pt-BR' : 'en-US'

  return (
    <section
      id="better"
      className="scroll-mt-4 bg-keiko-bg-secondary pb-16 md:pb-24"
    >
      <Reveal className="container max-w-7xl pt-10" delay={80}>
        {children}
      </Reveal>

      <div className="container max-w-5xl pt-16">
        <Reveal className="flex flex-col gap-1">
          <h3 className="text-2xl font-bold">{better.countsTitle}</h3>
          <p className="text-muted-foreground">{better.countsDescription}</p>
        </Reveal>
        <Reveal className="mt-6 overflow-hidden rounded-2xl border bg-background">
          <table className="w-full text-left">
            <thead className="bg-keiko-bg-secondary text-sm text-muted-foreground">
              <tr>
                {better.countsHead.map((head: string, index: number) => (
                  <th
                    key={head}
                    scope="col"
                    className={cn(
                      'px-3 py-3 font-medium max-[374px]:px-1 sm:px-6',
                      index === 1 && 'w-24 max-[374px]:w-20 sm:w-40',
                      index === 2 && 'w-32 max-[374px]:w-20 sm:w-56',
                    )}
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {counts.map((count) => (
                <Drop
                  key={count.name}
                  count={count}
                  locale={locale}
                  unit={better.unit}
                />
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  )
}
