'use client'

import {
  type MotionValue,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  type CSSProperties,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import { cn } from '@/lib/utils'
import type { DayCopy } from './copy'
import type { Moment } from './moments'
import { Disc, Orbit, Sky, angleOf } from './sky'
import { DiscordWindow } from './window'
import styles from './day.module.css'

const PINNED =
  '(scripting: enabled) and ((min-height: 640px) or ((min-width: 1024px) and (min-height: 560px)))'
const LINE = 0.5

const anchorOf = (moment: Moment) => `day-${moment.id}`

function usePinned() {
  return useSyncExternalStore(
    (changed) => {
      const query = window.matchMedia(PINNED)
      query.addEventListener('change', changed)
      return () => query.removeEventListener('change', changed)
    },
    () => window.matchMedia(PINNED).matches,
    () => true,
  )
}

function useWaiting<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [waiting, setWaiting] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const watcher = new IntersectionObserver(
      ([entry]) => {
        setWaiting(!entry.isIntersecting)
        if (entry.isIntersecting) watcher.disconnect()
      },
      { rootMargin: '0px 0px -15% 0px' },
    )
    watcher.observe(ref.current)
    return () => watcher.disconnect()
  }, [])

  return [ref, waiting] as const
}

function useSamePlace(
  progress: MotionValue<number>,
  moments: Moment[],
  step: number,
) {
  const current = useRef(step)
  current.current = step

  useEffect(() => {
    let width = window.innerWidth
    const stay = () => {
      if (window.innerWidth === width) return
      width = window.innerWidth
      const at = progress.get()
      if (at <= 0 || at >= 1) return
      const anchor = anchorOf(moments[current.current])
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
    }
    window.addEventListener('resize', stay)
    return () => window.removeEventListener('resize', stay)
  }, [progress, moments])
}

function momentAt(list: HTMLElement, at: number) {
  const line = list.offsetTop + list.offsetHeight * at
  const above = Array.from(
    list.querySelectorAll<HTMLElement>('[data-id]'),
  ).filter((moment) => moment.offsetTop <= line)
  return Math.max(0, above.length - 1)
}

function stateOf(index: number, active: number) {
  if (index < active) return 'past'
  if (index === active) return 'now'
  return index === 0 ? 'ready' : 'next'
}

function sceneOf({ screen, posts }: Moment) {
  if (screen) return 'screen'
  return posts.find(({ kind }) => kind !== 'said')?.kind
}

function MomentView({
  copy,
  moment,
  index,
  state,
}: {
  copy: DayCopy['day']
  moment: Moment
  index: number
  state: string
}) {
  return (
    <li
      className={styles.moment}
      data-state={state}
      data-id={moment.id}
      data-scene={sceneOf(moment)}
      data-settled={moment.settled}
      style={
        {
          '--at': index + 1,
          '--sky': moment.sky,
        } as CSSProperties
      }
    >
      <span id={anchorOf(moment)} className={styles.anchor} />
      <div className={styles.text}>
        <div className="lg:max-w-xl">
          <p className="text-lg font-semibold tabular-nums lg:text-2xl">
            <time dateTime={moment.time}>{moment.time}</time>
          </p>
          <h3 className="mt-1 text-balance text-[clamp(1.25rem,6.6vw,1.625rem)] font-black leading-[1.15] lg:mt-3 lg:text-5xl lg:leading-[1.1]">
            {moment.title}
          </h3>
          <p className="mt-2 text-balance text-base font-medium lg:mt-4 lg:text-xl">
            {moment.line}
          </p>
        </div>
      </div>
      <div className={styles.window}>
        <Disc time={moment.time} />
        <DiscordWindow copy={copy} moment={moment} />
      </div>
    </li>
  )
}

export default function Day({
  copy,
  moments,
}: {
  copy: DayCopy['day']
  moments: Moment[]
}) {
  const list = useRef<HTMLOListElement>(null)
  const track = useRef<HTMLLIElement>(null)
  const [day, waiting] = useWaiting<HTMLElement>()
  const [step, setStep] = useState(0)
  const pinned = usePinned()
  const active = pinned && !waiting ? step : -1
  const count = moments.length
  const { scrollYProgress } = useScroll({
    target: pinned ? track : list,
    offset: [`start ${LINE}`, `end ${LINE}`],
  })
  const angle = useTransform(
    scrollYProgress,
    moments.map((_, index) => (index + 0.5) / count),
    moments.map((moment) => angleOf(moment.time)),
  )
  const along = useTransform(scrollYProgress, (at) => `${at * 100}%`)

  useMotionValueEvent(scrollYProgress, 'change', (at) => {
    if (pinned) setStep(Math.min(count - 1, Math.floor(at * count)))
    else if (list.current) setStep(momentAt(list.current, at))
  })
  useSamePlace(scrollYProgress, moments, step)

  return (
    <section
      ref={day}
      id="day"
      aria-labelledby="day-title"
      className={styles.day}
      data-night={moments[Math.max(active, 0)].night}
      style={{ '--count': count, '--sky': moments[0].sky } as CSSProperties}
    >
      <Sky moments={moments} active={active} />
      <div className={styles.frame}>
        <div className={styles.bar}>
          <div className="flex items-center justify-between gap-4 lg:pt-4">
            <h2 id="day-title" className={styles.title}>
              {copy.title}
            </h2>
            <a
              href="#features"
              className="inline-flex min-h-11 flex-none items-center rounded-md font-semibold underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
            >
              {copy.skip}
            </a>
          </div>
          <nav aria-label={copy.hours} className={styles.hours}>
            {moments.map((moment, index) => (
              <a
                key={moment.id}
                href={`#${anchorOf(moment)}`}
                aria-label={`${moment.time} ${moment.title}`}
                aria-current={index === active ? 'step' : undefined}
                className={cn(
                  styles.hour,
                  'rounded-md text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current lg:text-sm',
                  index === active && 'font-bold',
                )}
              >
                {moment.time}
              </a>
            ))}
            <motion.span
              aria-hidden="true"
              className={styles.marker}
              style={{ x: along }}
            />
          </nav>
        </div>
      </div>
      <ol ref={list} className={styles.moments}>
        <li ref={track} aria-hidden="true" className={styles.track} />
        <Orbit angle={angle} />
        {moments.map((moment, index) => (
          <MomentView
            key={moment.id}
            copy={copy}
            moment={moment}
            index={index}
            state={stateOf(index, active)}
          />
        ))}
      </ol>
    </section>
  )
}
