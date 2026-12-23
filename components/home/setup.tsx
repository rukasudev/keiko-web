'use client'

import { AnimatePresence } from 'framer-motion'
import { Hash, Pause, Play, RotateCcw } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import {
  Card,
  Channel,
  Composer,
  Markdown,
  Message,
  Row,
  Said,
  Section,
  Separator,
  Typing,
} from '@/components/discord/discord'
import { useReduced } from '@/components/motion/count'
import type { HomeCopy } from '@/dictionaries'
import { cn } from '@/lib/utils'
import { useBeats } from './beats'
import { BIA, CAIO, KEIKO, picture } from './cast'
import type { PageCopy } from './copy'
import { POINTED_MS, Pointer } from './pointer'
import styles from './home.module.css'
import { scenesFor } from './scenes'

const CONTROL =
  'inline-flex h-11 items-center gap-2 rounded-lg border border-slate-900/15 bg-white px-4 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900/30 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue focus-visible:ring-offset-2 aria-disabled:cursor-default aria-disabled:text-slate-500'

const TYPING_MS = 90
const WAITS = [
  1200,
  2600,
  1700,
  POINTED_MS + 700,
  POINTED_MS + 300,
  POINTED_MS + 900,
  POINTED_MS + 700,
]
const GREETED = 1
const TYPED = 2
const FIRST_CARD = 3
const STARTS = [0, TYPED, 5]
const TARGETS: Record<number, string> = {
  3: 'open',
  4: 'pick',
  5: 'next',
  6: 'confirm',
}
const EDGE = 16

const span = (from: number, to?: number) =>
  WAITS.slice(from, to).reduce((total, wait) => total + wait, 0)

function useTyped(text: string, on: boolean, running: boolean) {
  const reduced = useReduced()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (on && !running) return
    setCount(on && reduced ? text.length : 0)
    if (!on || reduced) return
    const timer = window.setInterval(
      () => setCount((current) => Math.min(current + 1, text.length)),
      TYPING_MS,
    )
    return () => window.clearInterval(timer)
  }, [text, on, running, reduced])

  return text.slice(0, count)
}

function Beginning({ title, line }: { title: string; line: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="mb-1 flex size-16 items-center justify-center rounded-full bg-[#41434a] text-white">
        <Hash className="size-9" aria-hidden="true" />
      </span>
      <p className="text-2xl font-bold leading-tight text-[#f2f3f5]">{title}</p>
      <p className="text-sm text-[#b5bac1]">{line}</p>
    </div>
  )
}

export default function Setup({
  copy,
  steps,
}: {
  copy: PageCopy
  steps: HomeCopy['steps']
}) {
  const { start, stages } = copy
  const { ref, beat, from, round, running, done, play, pause } = useBeats(
    WAITS,
    true,
  )
  const log = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const typed = useTyped(start.command, beat === TYPED, running)
  const scene = scenesFor(copy)[beat - FIRST_CARD]
  const step = STARTS.filter((first) => beat >= first).length - 1

  useEffect(() => {
    const frame = log.current
    if (!frame) return
    const shown = card.current
    const above = frame.getBoundingClientRect().top + EDGE
    frame.scrollBy({
      top: shown
        ? shown.getBoundingClientRect().top - above
        : frame.scrollHeight,
    })
  }, [beat, round])

  useEffect(() => {
    if (!done || !running) return
    import('@/components/motion/confetti').then(({ celebrate }) =>
      celebrate(ref.current),
    )
  }, [done, running, ref])

  const jump = (index: number) => {
    play(STARTS[index])
    ref.current?.scrollIntoView({ block: 'nearest' })
  }

  const [Icon, label, press] = done
    ? ([RotateCcw, start.again, () => jump(0)] as const)
    : running
      ? ([Pause, start.pause, pause] as const)
      : beat === 0
        ? ([Play, start.play, () => jump(0)] as const)
        : ([Play, start.resume, () => play(beat)] as const)

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div>
        <ol className="flex flex-col gap-2">
          {steps.map(({ title, line }, index) => {
            const active = index === step
            return (
              <li key={title}>
                <button
                  type="button"
                  onClick={() => jump(index)}
                  aria-current={active ? 'step' : undefined}
                  className={cn(
                    'relative flex w-full items-center gap-4 overflow-hidden rounded-2xl p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-keiko-blue md:p-5',
                    active ? 'bg-keiko-bg-secondary' : 'hover:bg-slate-50',
                  )}
                >
                  <Image
                    src={`/KEIKO_FACE_0${index + 1}.png`}
                    alt=""
                    width={64}
                    height={64}
                    className={cn(
                      'size-14 flex-none rounded-full transition-colors duration-200 md:size-16',
                      active ? 'bg-keiko-bg-primary' : 'bg-[#cfe2ff]',
                    )}
                  />
                  <span>
                    <span className="block text-lg font-bold text-slate-900 md:text-xl">
                      {index + 1}. {title}
                    </span>
                    <span className="mt-1 block text-pretty text-slate-600">
                      {line}
                    </span>
                  </span>
                  {active && !done && (
                    <span
                      key={`${step}-${round}`}
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-0 bottom-0 h-1 bg-keiko-bg-primary',
                        styles.meter,
                      )}
                      style={{
                        animationDuration: `${span(STARTS[step], STARTS[step + 1])}ms`,
                        animationDelay: `-${span(STARTS[step], from)}ms`,
                        animationPlayState: running ? 'running' : 'paused',
                      }}
                    />
                  )}
                </button>
              </li>
            )
          })}
        </ol>
        <button
          type="button"
          onClick={press}
          className={cn(CONTROL, 'mt-4 md:ml-5')}
        >
          <Icon className="size-4" aria-hidden="true" />
          {label}
        </button>
      </div>
      <div
        ref={ref}
        role="img"
        aria-label={start.demo}
        className="relative -mx-4 scroll-my-4 sm:mx-0"
      >
        <div {...({ inert: '' } as object)}>
          <AnimatePresence initial={false}>
            <div key="window">
              <Channel
                name={start.channel}
                logRef={log}
                top
                className="h-[480px] flex-col-reverse sm:h-[560px]"
                composer={
                  <Composer
                    value={typed}
                    placeholder={start.placeholder}
                    onSend={() => undefined}
                    sendLabel={start.send}
                    locked={beat === TYPED}
                  />
                }
              >
                <div className="flex flex-col gap-4">
                  <Beginning {...start.beginning} />
                  <Said who={BIA} time={start.times[0]} lines={[start.need]} />
                  <Said who={CAIO} time={start.times[1]} lines={[start.chat]} />
                  {beat < GREETED ? (
                    <Typing text={stages.typing} className="pl-1" />
                  ) : (
                    <Message who={KEIKO} time={start.times[1]}>
                      <Card>
                        <Section thumbnail={picture('keiko-card')}>
                          <Markdown text={start.greeting} />
                        </Section>
                        <Separator />
                        <Markdown text={start.greetingEnd} />
                      </Card>
                    </Message>
                  )}
                  {scene && (
                    <div ref={card}>
                      <Message
                        key={beat}
                        who={KEIKO}
                        time={start.times[step + 1]}
                        used={{
                          who: CAIO,
                          verb: stages.used,
                          command: start.command,
                        }}
                        ephemeral={{
                          text: stages.ephemeral,
                          dismiss: stages.dismiss,
                        }}
                        after={scene.buttons && <Row>{scene.buttons}</Row>}
                      >
                        {scene.card}
                      </Message>
                    </div>
                  )}
                </div>
              </Channel>
            </div>
          </AnimatePresence>
        </div>
        <Pointer
          stage={ref}
          log={log}
          target={running ? TARGETS[beat] : undefined}
        />
      </div>
    </div>
  )
}
