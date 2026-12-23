'use client'

import { type MotionValue, motion, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { Moment } from './moments'
import styles from './day.module.css'

const HALF_TURN = 180
const SUNSET = [181, 190]
const MOONRISE = [188, 198]
const STARS = [
  [1, 10],
  [3, 36],
  [2, 61],
  [2, 79],
  [57, 8],
  [62, 2],
  [99, 14],
  [98, 29],
  [99, 47],
  [97, 63],
  [98, 80],
]
const LOW_STARS = [
  [12, 88],
  [29, 90],
  [51, 87],
  [68, 90],
  [89, 88],
]

export const angleOf = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number)
  return (hours + minutes / 60 - 6) * 15
}

function edgeAt(angle: number) {
  const turn = (angle * Math.PI) / HALF_TURN
  const [across, up] = [Math.cos(turn), Math.sin(turn)]
  const reach = 50 / Math.max(Math.abs(across), Math.abs(up))
  return {
    x: `${(-across * reach).toFixed(2)}%`,
    y: `${(-up * reach).toFixed(2)}%`,
  }
}

function Traveller({
  angle,
  moon,
}: {
  angle: MotionValue<number>
  moon?: boolean
}) {
  const place = (at: number) => edgeAt(moon ? at - HALF_TURN : at)
  const x = useTransform(angle, (at) => place(at).x)
  const y = useTransform(angle, (at) => place(at).y)
  const opacity = useTransform(
    angle,
    moon ? MOONRISE : SUNSET,
    moon ? [0, 1] : [1, 0],
  )
  return (
    <motion.div className={styles.path} style={{ x, y, opacity }}>
      <span className={cn(styles.disc, moon && styles.moon)} />
    </motion.div>
  )
}

export function Orbit({ angle }: { angle: MotionValue<number> }) {
  return (
    <li aria-hidden="true" className={styles.orbit}>
      <Traveller angle={angle} />
      <Traveller angle={angle} moon />
    </li>
  )
}

export function Disc({ time }: { time: string }) {
  const angle = angleOf(time)
  const moon = angle > SUNSET[0]
  const { x, y } = edgeAt(moon ? angle - HALF_TURN : angle)
  return (
    <div
      aria-hidden="true"
      className={cn(styles.path, styles.still)}
      style={{ transform: `translate(${x}, ${y})` }}
    >
      <span className={cn(styles.disc, moon && styles.moon)} />
    </div>
  )
}

function Stars({ at }: { at: number[][] }) {
  return at.map(([x, y]) => (
    <line
      key={`${x} ${y}`}
      x1={x}
      x2={x}
      y1={y}
      y2={y}
      stroke="#F4F7FA"
      strokeWidth={x % 2 ? 3 : 2}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
    />
  ))
}

export function Sky({
  moments,
  active,
}: {
  moments: Moment[]
  active: number
}) {
  return (
    <div
      aria-hidden="true"
      className={styles.sky}
      style={{ background: moments[0].sky }}
    >
      <div className={styles.view}>
        {moments.slice(1).map((moment, index) => (
          <div
            key={moment.id}
            className={styles.tone}
            style={{ background: moment.sky }}
            data-on={index + 1 <= active}
          />
        ))}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className={cn(styles.stars, 'size-full')}
          data-on={moments[Math.max(active, 0)].night}
        >
          <Stars at={STARS} />
          <g className="hidden lg:block">
            <Stars at={LOW_STARS} />
          </g>
        </svg>
      </div>
    </div>
  )
}
