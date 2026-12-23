'use client'

import { useReduced, useSeen } from '@/components/motion/count'
import { Moving, Values } from '@/components/motion/moving'
import reveal from '@/components/motion/reveal.module.css'
import { cn } from '@/lib/utils'
import { MotionValue, useScroll, useTransform } from 'framer-motion'
import { Fragment, useRef } from 'react'
import styles from './release.module.css'

export type Chapter = { id: string; title: string; line: string }
type SwellProps = { chapter: Chapter; above?: string; below: string }

const HOME_WAVE =
  'M385.66 32.03C306.67 11.2 223.78-29.8 143.84-46.61c-82.26-17.34-168.06-16.33-250.45.39-57.84 11.73-114 31.07-172 41.86A600.21 600.21 0 01-600-33.45V59.2H600V35c-67.81 23.12-144.29 15.51-214.34-2.97z'
const BAND_COVER =
  'M0,256L80,229.3C160,203,320,149,480,149.3C640,149,800,203,960,224C1120,245,1280,235,1360,229.3L1440,224L1440,0L0,0Z'

function HomeWave({ tone }: { tone: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 780 134"
      width="100%"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="relative z-[1] -mt-px block h-auto w-full"
    >
      <path
        fill={tone}
        d={HOME_WAVE}
        transform="matrix(.82 0 0 .97 491 76.74)"
      />
    </svg>
  )
}

function Joined({ word }: { word: string }) {
  return (
    <>
      {word.split('\u00a0').map((part, index) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          <span>{part}</span>
        </Fragment>
      ))}
    </>
  )
}

function Word({
  word,
  start,
  progress,
}: {
  word: string
  start: number
  progress: MotionValue<number>
}) {
  const opacity = useTransform(progress, [start, start + 0.12], [0, 1])
  const y = useTransform(progress, [start, start + 0.12], ['0.8em', '0em'])
  return (
    <Moving
      as="span"
      className="inline-flex [column-gap:inherit]"
      moves={{ opacity, y }}
    >
      <Joined word={word} />
    </Moving>
  )
}

function Scene({
  chapter,
  above,
  below,
  reduced,
}: SwellProps & { reduced: boolean }) {
  const scene = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: scene,
    offset: ['start end', 'end start'],
  })
  const roll = useTransform(scrollYProgress, [0, 1], ['-12%', '0%'])
  const rollBack = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const sinking = useTransform(scrollYProgress, [0.02, 0.48], ['0vh', '-52vh'])
  const swell = useTransform(scrollYProgress, [0.02, 0.48], [1.8, 1])
  const rising = useTransform(scrollYProgress, [0.6, 0.98], ['52vh', '0vh'])
  const lift = useTransform(scrollYProgress, [0.6, 0.98], [1, 1.8])
  const away = useTransform(scrollYProgress, [0.56, 0.7], [1, 0])
  const awayY = useTransform(scrollYProgress, [0.56, 0.72], [0, -48])
  const line = useTransform(scrollYProgress, [0.36, 0.46], [0, 1])
  const lineY = useTransform(scrollYProgress, [0.36, 0.46], [24, 0])
  const [content, seen] = useSeen<HTMLDivElement>()
  const words = chapter.title.split(' ')
  const moving = (values: Values) => (reduced ? undefined : values)

  return (
    <header
      ref={scene}
      id={`scene-${chapter.id}`}
      className={cn(
        'relative flex min-h-screen flex-col overflow-hidden bg-keiko-bg-primary text-white',
        styles.scene,
      )}
    >
      {above && (
        <Moving
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[1]"
          moves={moving({ y: sinking })}
        >
          {!reduced && (
            <div
              className={cn('h-[52vh]', styles.spill)}
              style={{ background: above }}
            />
          )}
          <Moving
            as="svg"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 100 1440 160"
            preserveAspectRatio="none"
            className="absolute bottom-[-3vw] left-0 block h-[11vw] w-[114%]"
            moves={moving({ x: rollBack, scaleY: swell })}
          >
            <path fill={above} fillOpacity={0.4} d={BAND_COVER} />
          </Moving>
          <Moving
            as="svg"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 100 1440 160"
            preserveAspectRatio="none"
            className="-mt-px block h-[8vw] w-[114%] -translate-x-[6%]"
            moves={moving({ x: roll, scaleY: swell })}
          >
            <path fill={above} d={BAND_COVER} />
          </Moving>
        </Moving>
      )}
      <div className="flex flex-1 items-center justify-center py-32">
        <Moving
          host={content}
          className={cn(
            'container relative flex flex-col items-center gap-4 text-center',
            reduced && reveal.reveal,
            reduced && seen && reveal.revealed,
          )}
          moves={moving({ opacity: away, y: awayY })}
        >
          <h2 className="flex max-w-4xl flex-wrap justify-center gap-x-[0.28em] text-balance text-4xl font-black leading-tight md:text-7xl">
            {words.map((word, index) => (
              <Fragment key={index}>
                {index > 0 && ' '}
                {reduced ? (
                  <span className="flex [column-gap:inherit]">
                    <Joined word={word} />
                  </span>
                ) : (
                  <Word
                    word={word}
                    start={0.16 + (index / words.length) * 0.16}
                    progress={scrollYProgress}
                  />
                )}
              </Fragment>
            ))}
          </h2>
          <Moving
            as="p"
            className="max-w-2xl text-balance text-2xl"
            moves={moving({ opacity: line, y: lineY })}
          >
            {chapter.line}
          </Moving>
        </Moving>
      </div>
      <Moving
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1]"
        moves={moving({ y: rising })}
      >
        <Moving
          className={cn(
            'absolute left-0 w-[114%] origin-bottom opacity-40',
            styles.crest,
            reduced ? 'bottom-[2vw]' : 'bottom-[calc(52vh+2vw)]',
          )}
          moves={moving({ x: rollBack, scaleY: lift })}
        >
          <HomeWave tone={below} />
        </Moving>
        <Moving
          className="relative -mb-px w-[114%] origin-bottom -translate-x-[6%]"
          moves={moving({ x: roll, scaleY: lift })}
        >
          <HomeWave tone={below} />
        </Moving>
        {!reduced && (
          <div
            className={cn('h-[52vh]', styles.spill)}
            style={{ background: below }}
          />
        )}
      </Moving>
    </header>
  )
}

export function Swell(props: SwellProps) {
  const reduced = useReduced()
  return <Scene key={String(reduced)} {...props} reduced={reduced} />
}
