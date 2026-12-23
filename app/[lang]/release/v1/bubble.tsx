'use client'

import { cn } from '@/lib/utils'
import { REDUCED } from '@/components/motion/count'
import { useEffect, useState } from 'react'
import styles from './release.module.css'

function useTyped(text: string, on: boolean, startMs: number, stepMs: number) {
  const [count, setCount] = useState(on ? 0 : text.length)

  useEffect(() => {
    if (!on || window.matchMedia(REDUCED).matches) {
      setCount(text.length)
      return
    }
    setCount(0)
    let shown = 0
    let timer = window.setTimeout(function next() {
      shown += 1
      setCount(shown)
      if (shown < text.length) timer = window.setTimeout(next, stepMs)
    }, startMs)
    return () => window.clearTimeout(timer)
  }, [text, on, startMs, stepMs])

  return count
}

export function Bubble({
  text,
  typing = false,
}: {
  text: string
  typing?: boolean
}) {
  const count = useTyped(text, typing, 1100, 110)
  const done = count >= text.length

  return (
    <div
      className={cn(
        'rounded-md bg-white text-left shadow-lg',
        typing
          ? 'min-w-[12rem] px-5 py-3 md:min-w-[17rem] md:px-7 md:py-4'
          : 'px-4 py-2',
        styles.rise,
      )}
      style={{ animationDelay: '700ms' }}
    >
      <p className="flex items-center gap-1">
        <span className="font-bold text-keiko-orange">Keiko</span>
        <span className="rounded-sm bg-keiko-blue px-1 text-[0.6rem] font-bold text-white">
          APP
        </span>
      </p>
      <p className="font-bold text-keiko-gray">
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">{text.slice(0, count)}</span>
        {typing && !done && (
          <span
            aria-hidden="true"
            className={cn(
              'ml-0.5 inline-block w-[2px] animate-pulse bg-keiko-gray align-middle',
              styles.caret,
            )}
            style={{ height: '1em' }}
          />
        )}
        {typing && (
          <span aria-hidden="true" className={cn('invisible', styles.unsaid)}>
            {text.slice(count)}
          </span>
        )}
      </p>
    </div>
  )
}
