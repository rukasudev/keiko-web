'use client'

import { drizzle } from '@/components/motion/confetti'
import { useCount, useReduced } from '@/components/motion/count'
import { Moving } from '@/components/motion/moving'
import { cn } from '@/lib/utils'
import { useScroll, useTransform } from 'framer-motion'
import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react'
import { Bubble } from './bubble'
import { Popper } from './popper'
import styles from './release.module.css'

type OpeningProps = {
  copy: {
    title: string
    from: string
    to: string
    bubble: string
    confetti: string
    lines: string[]
    one: Record<string, string>
  }
  counts: { changes: number; features: number }
  navbar: ReactNode
  actions: ReactNode
  keiko: ReactNode
}

const FLIP = 'before:content-[attr(data-text)]'

const rise = (delay: number): CSSProperties => ({
  animationDelay: `${delay}ms`,
})

function Drizzle() {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => (host.current ? drizzle(host.current) : undefined), [])
  return (
    <div
      ref={host}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    />
  )
}

function Hero({
  copy,
  counts,
  navbar,
  actions,
  keiko,
  reduced,
}: OpeningProps & { reduced: boolean }) {
  const [landed, setLanded] = useState(false)
  const shown: Record<string, number> = {
    changes: useCount(counts.changes, true, 1000, 0),
    features: useCount(counts.features, true, 1000, 0),
  }
  const frame = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ['start start', 'end start'],
  })
  const drift = useTransform(scrollYProgress, [0, 1], [0, -80])
  const fade = useTransform(scrollYProgress, [0.35, 0.9], [1, 0])

  useEffect(() => {
    const timer = window.setTimeout(() => setLanded(true), 450)
    return () => window.clearTimeout(timer)
  }, [])

  const line = (text: string) => {
    const token = text.match(/\$(\w+)/)?.[1]
    if (!token || !(token in shown)) return text
    const value = shown[token]
    const [before, after] = (value === 1 ? copy.one[token] : text).split(
      /\$\w+/,
    )
    return (
      <>
        {before}
        <span className="tabular-nums">{value}</span>
        {after}
      </>
    )
  }

  return (
    <section
      ref={frame}
      className="relative z-10 flex flex-col bg-keiko-bg-primary text-white has-[[aria-controls=mobile-menu][aria-expanded=true]]:z-20"
    >
      {!reduced && <Drizzle />}
      {navbar}
      <div className="container flex max-w-6xl flex-col-reverse items-center gap-6 pb-4 pt-10 text-center md:flex-row md:justify-between md:gap-8 md:py-16 md:text-left">
        <Moving
          className="flex flex-col items-center gap-5 md:items-start"
          moves={reduced ? undefined : { y: drift, opacity: fade }}
        >
          <p
            className={cn(
              'rounded-full bg-white px-3 py-1 text-sm font-semibold text-foreground',
              styles.rise,
            )}
          >
            {copy.title}
          </p>
          <div className={cn('relative', styles.rise)} style={rise(120)}>
            <h1 className="text-7xl font-black leading-none md:text-9xl">
              <span className="sr-only">Keiko </span>
              <span className={styles.flip}>
                <span
                  aria-hidden="true"
                  data-text={copy.from}
                  className={cn(FLIP, landed ? styles.flipOld : styles.flipNow)}
                />
                <span className={landed ? styles.flipNow : styles.flipNew}>
                  {copy.to}
                </span>
              </span>
            </h1>
            <Popper label={copy.confetti} />
          </div>
          <p className="flex flex-col gap-1 text-lg font-semibold min-[375px]:text-[1.375rem] sm:text-2xl">
            {copy.lines.map((text, index) => (
              <span
                key={index}
                className={styles.rise}
                style={rise(240 + index * 120)}
              >
                <span>{line(text)}</span>
              </span>
            ))}
          </p>
          <div
            className={cn(
              'flex flex-col items-center gap-4 sm:flex-row',
              styles.rise,
            )}
            style={rise(600)}
          >
            {actions}
          </div>
        </Moving>
        <div className="flex flex-col items-center gap-4">
          <Bubble text={copy.bubble} typing />
          {keiko}
        </div>
      </div>
    </section>
  )
}

export function Opening(props: OpeningProps) {
  const reduced = useReduced()
  return <Hero key={String(reduced)} {...props} reduced={reduced} />
}
