'use client'

import { useReduced } from '@/components/motion/count'
import { Moving } from '@/components/motion/moving'
import { RichText } from '@/components/rich-text'
import { fill } from '@/lib/fill'
import { cn } from '@/lib/utils'
import {
  MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from 'framer-motion'
import { Check, Pause, Play } from 'lucide-react'
import Image from 'next/image'
import {
  Fragment,
  KeyboardEvent,
  RefObject,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import styles from './release.module.css'

type Side = 'before' | 'after'
type Plural = { one: string; other: string }
type Box = [number, number, number, number]
type Shot = { size: [number, number]; click: Box }
type Flow = {
  id: string
  tab: string
  line: string
  before: string
  after: string
  shots: Record<Side, Shot[]>
}
type TourLabels = {
  screens: Record<Side, Plural>
  position: string
  done: string
  pause: string
  play: string
  tabs: string
}
export type TourProps = { flows: Flow[]; lang: string; labels: TourLabels }

function Screens({
  flow,
  lang,
  labels,
}: {
  flow: Flow
  lang: string
  labels: Record<Side, Plural>
}) {
  const { shots } = flow
  const base = Math.max(
    ...shots.before.concat(shots.after).map((shot) => shot.size[0]),
  )
  const heading = (side: Side) => {
    const count = shots[side].length
    const plural = labels[side]
    return count === 1 ? plural.one : fill(plural.other, { n: count })
  }
  const picture = (side: Side, index: number) => {
    const [width, height] = shots[side][index].size
    return (
      <Image
        src={`/release-v1/better/screens/${flow.id}.${side}.${index + 1}.${lang}.webp`}
        alt=""
        width={width}
        height={height}
        sizes="(max-width: 767px) 100vw, 600px"
        className="h-auto"
        style={{ width: `${(width / base) * 100}%` }}
      />
    )
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 md:items-start md:gap-6">
      <figure className="order-2 flex min-w-0 flex-col gap-3 md:order-1">
        <figcaption className="text-lg font-semibold">
          {heading('before')}
        </figcaption>
        <ol aria-label={flow.before} className="flex flex-col gap-3">
          {shots.before.map((_, index) => (
            <li
              key={index}
              className="-mx-8 flex flex-col items-start gap-2 bg-[#2e2e33] p-3 md:mx-0 md:rounded-2xl"
            >
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-keiko-blue text-xs font-bold tabular-nums text-white"
              >
                {index + 1}
              </span>
              {picture('before', index)}
            </li>
          ))}
        </ol>
      </figure>
      <figure className="order-1 flex min-w-0 flex-col gap-3 md:order-2">
        <figcaption className="text-lg font-semibold">
          {heading('after')}
        </figcaption>
        <div
          role="group"
          aria-label={flow.after}
          className="-mx-8 flex flex-col items-start gap-4 bg-[#2e2e33] p-3 md:mx-0 md:rounded-2xl"
        >
          {shots.after.map((_, index) => (
            <Fragment key={index}>{picture('after', index)}</Fragment>
          ))}
        </div>
      </figure>
    </div>
  )
}

type Area = { width: number; height: number }
type Plan = {
  start: number
  end: number
  panAt: number
  moveAt: number
  pressAt: number
  left: number
  top: number
  width: number
  height: number
  pan: number
  box: Box
  x: number
  y: number
}

const PAD = 12
const FADE_IN = 220
const READ = 900
const PAN = 1000
const MOVE = 700
const PRESS = 220
const SETTLE = 480
const FADE_OUT = 160
const REST = 1800
const LOOP_FADE = 320
const AIM = 0.62
const RING = 520

const clamp = (value: number, low = 0, high = 1) =>
  Math.min(high, Math.max(low, value))
const ease = (value: number) =>
  value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2

function planned(shots: Shot[], area: Area) {
  const base = Math.max(...shots.map((shot) => shot.size[0]))
  const scale = Math.min(1, (area.width - PAD * 2) / base)
  let time = 0
  return shots.map((shot, index): Plan => {
    const [width, height] = shot.size.map((value) => value * scale)
    const box = shot.click.map((value) => value * scale) as Box
    const tall = height + PAD * 2 > area.height
    const left = (area.width - width) / 2
    const top = tall ? PAD : (area.height - height) / 2
    const pan = tall
      ? clamp(
          top + box[1] + box[3] / 2 - area.height * AIM,
          0,
          height + PAD * 2 - area.height,
        )
      : 0
    const start = time
    const panAt = start + FADE_IN + READ
    const moveAt = panAt + (pan ? PAN : 0)
    const pressAt = moveAt + MOVE
    const last = index === shots.length - 1
    const end = pressAt + PRESS + SETTLE + (last ? 0 : FADE_OUT)
    time = end
    return {
      start,
      end,
      panAt,
      moveAt,
      pressAt,
      left,
      top,
      width,
      height,
      pan,
      box,
      x: left + box[0] + box[2] / 2,
      y: top + box[1] + box[3] / 2 - pan,
    }
  })
}

function shownAt(plans: Plan[], time: number) {
  let index = 0
  plans.forEach((plan, at) => {
    if (plan.start <= time) index = at
  })
  return index
}

function frameAt(plans: Plan[], time: number, period: number, area: Area) {
  const index = shownAt(plans, time)
  const plan = plans[index]
  const last = index === plans.length - 1
  const rest = { x: area.width * 0.84, y: area.height * 0.88 }
  const from = index ? plans[index - 1] : rest
  const moved = ease(clamp((time - plan.moveAt) / MOVE))
  const pressed = clamp((time - plan.pressAt) / PRESS)
  const ring = clamp((time - plan.pressAt) / RING)
  const looping = clamp((period - time) / LOOP_FADE)
  const shown = Math.min(
    clamp((time - plan.start) / FADE_IN),
    last ? 1 : clamp((plan.end - time) / FADE_OUT),
    looping,
  )
  return {
    pan: -plan.pan * ease(clamp((time - plan.panAt) / PAN)),
    shown,
    x: from.x + (plan.x - from.x) * moved,
    y: from.y + (plan.y - from.y) * moved,
    cursor: Math.min(clamp(time / FADE_IN), looping),
    squeeze: 1 - 0.16 * Math.sin(Math.PI * pressed),
    hover:
      time < plan.pressAt - 60 ? 0 : pressed > 0 && pressed < 1 ? 0.24 : 0.1,
    ring: time < plan.pressAt ? 0 : 0.55 * (1 - ring),
    spread: 0.4 + 1.4 * ring,
    done: last && time >= plan.pressAt + PRESS,
  }
}

function useArea<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [area, setArea] = useState<Area>({ width: 560, height: 600 })
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const watcher = new ResizeObserver(([entry]) =>
      setArea({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      }),
    )
    watcher.observe(element)
    return () => watcher.disconnect()
  }, [])
  return [ref, area] as const
}

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const watcher = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    )
    watcher.observe(element)
    return () => watcher.disconnect()
  }, [])
  return [ref, inView] as const
}

function useClock(running: boolean, period: number) {
  const clock = useMotionValue(0)
  useEffect(() => {
    if (!running) return
    let last = performance.now()
    let frame = 0
    const tick = (now: number) => {
      clock.set((clock.get() + Math.min(100, now - last)) % period)
      last = now
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [running, period, clock])
  return clock
}

function Pointer({ size }: { size: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      className="drop-shadow-[0_2px_3px_rgb(0_0_0/0.45)]"
    >
      <path
        d="M4 2.5v17.2l4.6-4.4 3.2 7 2.9-1.3-3.1-6.9h6.3z"
        fill="white"
        stroke="#111214"
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Stage({
  side,
  flow,
  lang,
  shots,
  clock,
  period,
  area,
  areaRef,
  labels,
}: {
  side: Side
  flow: Flow
  lang: string
  shots: Shot[]
  clock: MotionValue<number>
  period: number
  area: Area
  areaRef: RefObject<HTMLDivElement>
  labels: TourLabels
}) {
  const plans = useMemo(() => planned(shots, area), [shots, area])
  const [index, setIndex] = useState(0)
  const [finished, setFinished] = useState(false)
  const at = (time: number) => frameAt(plans, time, period, area)
  const pan = useTransform(clock, (time) => at(time).pan)
  const shown = useTransform(clock, (time) => at(time).shown)
  const x = useTransform(clock, (time) => at(time).x)
  const y = useTransform(clock, (time) => at(time).y)
  const cursor = useTransform(clock, (time) => at(time).cursor)
  const squeeze = useTransform(clock, (time) => at(time).squeeze)
  const hover = useTransform(clock, (time) => at(time).hover)
  const ring = useTransform(clock, (time) => at(time).ring)
  const spread = useTransform(clock, (time) => at(time).spread)

  useMotionValueEvent(clock, 'change', (time) => {
    setIndex(shownAt(plans, time))
    setFinished(at(time).done)
  })

  const plan = plans[index]
  const many = shots.length > 1
  const ready = side === 'after' && finished
  const plural = labels.screens[side]
  const heading = many ? fill(plural.other, { n: shots.length }) : plural.one
  const position = fill(labels.position, { n: index + 1, total: shots.length })

  return (
    <figure className="flex min-w-0 flex-col gap-3">
      <figcaption className="flex items-baseline justify-between gap-3">
        <span className="text-lg font-semibold">{heading}</span>
        <span className="flex items-center gap-1.5 text-sm tabular-nums text-muted-foreground">
          {ready && <Check size={16} aria-hidden="true" />}
          {ready ? labels.done : many && position}
        </span>
      </figcaption>
      <p className="sr-only">{flow[side]}</p>
      <div
        ref={areaRef}
        aria-hidden="true"
        className="relative -mx-8 h-[460px] select-none overflow-hidden bg-[#2e2e33] md:mx-0 md:h-[600px] md:rounded-2xl"
      >
        <Moving
          className={cn('absolute inset-0', styles.shots)}
          moves={{ opacity: shown, y: pan }}
        >
          {plans.map((item, number) => (
            <div
              key={number}
              className="absolute"
              style={{
                left: item.left,
                top: item.top,
                width: item.width,
                visibility: number === index ? 'visible' : 'hidden',
              }}
            >
              <Image
                src={`/release-v1/better/screens/${flow.id}.${side}.${number + 1}.${lang}.webp`}
                alt=""
                width={shots[number].size[0]}
                height={shots[number].size[1]}
                sizes="(max-width: 767px) 100vw, 600px"
                draggable={false}
                className="h-auto w-full"
              />
              {number === index && (
                <Moving
                  as="span"
                  className="absolute rounded-[4px] bg-white"
                  style={{
                    left: item.box[0],
                    top: item.box[1],
                    width: item.box[2],
                    height: item.box[3],
                  }}
                  moves={{ opacity: hover }}
                />
              )}
            </div>
          ))}
        </Moving>
        <Moving
          as="span"
          className="absolute left-0 top-0 -ml-5 -mt-5 h-10 w-10 rounded-full border-2 border-white"
          moves={{ x, y, opacity: ring, scale: spread }}
        />
        <Moving
          as="span"
          className="absolute left-0 top-0 -ml-1 -mt-0.5"
          moves={{ x, y, opacity: cursor, scale: squeeze }}
        >
          <Pointer size={plan.width < 400 ? 22 : 26} />
        </Moving>
      </div>
    </figure>
  )
}

function Player({
  flow,
  lang,
  labels,
  paused,
}: {
  flow: Flow
  lang: string
  labels: TourLabels
  paused: boolean
}) {
  const { shots } = flow
  const [view, inView] = useInView<HTMLDivElement>()
  const [beforeRef, beforeArea] = useArea<HTMLDivElement>()
  const [afterRef, afterArea] = useArea<HTMLDivElement>()
  const period = useMemo(() => {
    const ends = [
      planned(shots.before, beforeArea),
      planned(shots.after, afterArea),
    ].map((plans) => plans[plans.length - 1].end)
    return Math.max(...ends) + REST + LOOP_FADE
  }, [shots, beforeArea, afterArea])
  const clock = useClock(inView && !paused, period)

  return (
    <div
      ref={view}
      className={cn('grid gap-8 md:grid-cols-2 md:gap-6', styles.fade)}
    >
      {(['before', 'after'] as const).map((side) => (
        <div
          key={side}
          className={
            side === 'after' ? 'order-1 md:order-2' : 'order-2 md:order-1'
          }
        >
          <Stage
            side={side}
            flow={flow}
            lang={lang}
            shots={shots[side]}
            clock={clock}
            period={period}
            area={side === 'before' ? beforeArea : afterArea}
            areaRef={side === 'before' ? beforeRef : afterRef}
            labels={labels}
          />
        </div>
      ))}
    </div>
  )
}

export default function Tour({ flows, lang, labels }: TourProps) {
  const reduced = useReduced()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const flow = flows[active]
  const onKey = (event: KeyboardEvent) => {
    const moves: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: flows.length - 1,
    }
    if (!(event.key in moves)) return
    event.preventDefault()
    const next = (moves[event.key] + flows.length) % flows.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label={labels.tabs}
          onKeyDown={onKey}
          className="flex flex-wrap gap-2"
        >
          {flows.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                tabs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`tour-${item.id}`}
              aria-selected={index === active}
              aria-controls={`tour-panel-${item.id}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              className={cn(
                'relative h-10 rounded-full border px-4 text-sm font-semibold transition-colors before:absolute before:inset-x-0 before:-inset-y-[3px] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue focus-visible:ring-offset-2',
                index === active
                  ? 'border-keiko-blue bg-keiko-blue text-white'
                  : 'bg-background hover:border-keiko-blue',
              )}
            >
              {item.tab}
            </button>
          ))}
        </div>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="relative inline-flex h-10 flex-none items-center gap-2 self-start rounded-full border bg-background px-4 text-sm font-semibold before:absolute before:inset-x-0 before:-inset-y-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue focus-visible:ring-offset-2 md:self-auto"
          >
            {paused ? (
              <Play size={16} aria-hidden="true" />
            ) : (
              <Pause size={16} aria-hidden="true" />
            )}
            {paused ? labels.play : labels.pause}
          </button>
        )}
      </div>
      <div
        role="tabpanel"
        id={`tour-panel-${flow.id}`}
        aria-labelledby={`tour-${flow.id}`}
        className="flex flex-col gap-6"
      >
        <p className="text-muted-foreground">
          <RichText text={flow.line} />
        </p>
        {reduced ? (
          <Screens
            key={`${flow.id}-${lang}`}
            flow={flow}
            lang={lang}
            labels={labels.screens}
          />
        ) : (
          <Player
            key={`${flow.id}-${lang}`}
            flow={flow}
            lang={lang}
            labels={labels}
            paused={paused}
          />
        )}
      </div>
      {flows
        .filter((item) => item !== flow)
        .map((item) => (
          <div
            key={item.id}
            role="tabpanel"
            id={`tour-panel-${item.id}`}
            aria-labelledby={`tour-${item.id}`}
            hidden
          >
            <p>
              <RichText text={item.line} />
            </p>
            <p>{item.before}</p>
            <p>{item.after}</p>
          </div>
        ))}
    </div>
  )
}
