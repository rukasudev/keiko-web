'use client'

import { CountUp, useSeen } from '@/components/motion/count'
import { fill } from '@/lib/fill'
import { cn } from '@/lib/utils'
import styles from './release.module.css'

export type Count = { name: string; before: number; after: number }

export function Drop({
  count,
  locale,
  unit: words,
}: {
  count: Count
  locale: string
  unit: { one: string; other: string }
}) {
  const [ref, seen] = useSeen<HTMLTableRowElement>()
  const drop = Math.round((1 - count.after / count.before) * 100)
  const screens = (value: number) =>
    value === 1 ? words.one : fill(words.other, { n: value })
  const unit = (value: number) => screens(value).replace(/^\d+\s*/, '')

  return (
    <tr ref={ref} className="border-t">
      <th
        scope="row"
        className="px-3 py-4 font-semibold max-[374px]:px-1 sm:px-6"
      >
        {count.name}
      </th>
      <td className="px-3 py-4 max-[374px]:px-1 sm:px-6">
        <del
          className={cn(
            'whitespace-nowrap text-lg font-medium max-[374px]:text-base tabular-nums text-muted-foreground decoration-2 transition-[text-decoration-color] duration-500',
            seen ? 'decoration-muted-foreground' : 'decoration-transparent',
          )}
        >
          {screens(count.before)}
        </del>
      </td>
      <td className="px-3 py-4 max-[374px]:px-1 sm:px-6">
        <span className="flex flex-wrap items-center gap-2">
          <span className="whitespace-nowrap text-lg font-bold max-[374px]:text-base tabular-nums text-keiko-blue">
            <CountUp
              value={count.after}
              from={count.before}
              locale={locale}
              duration={900}
              run={seen}
            />{' '}
            {unit(count.after)}
          </span>
          <span
            className={cn(
              'whitespace-nowrap rounded-full bg-keiko-blue/10 px-2 py-0.5 text-xs font-bold tabular-nums text-[#4752c4]',
              styles.pop,
              seen && styles.popped,
            )}
          >
            <CountUp
              value={drop}
              prefix="-"
              locale={locale}
              run={seen}
              duration={1100}
            />
            %
          </span>
        </span>
      </td>
    </tr>
  )
}
