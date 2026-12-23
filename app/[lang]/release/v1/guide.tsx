'use client'

import { smooth } from '@/components/motion/count'
import { cn } from '@/lib/utils'
import {
  RefObject,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import styles from './release.module.css'

export type Hint = {
  target: string
  label: string
  wait?: number
  key?: string
} | null
export type GuideState = { shown: string | null; waiting: boolean }

type Rect = { x: number; y: number; width: number; height: number }
type Point = [number, number]
type Turn = { css: string; map: (x: number, y: number, h: number) => Point }
type Way = 'down' | 'up' | 'left' | 'right'
type Spot = { turn: string; label: Rect; arrow: Rect }
type Box = {
  id: string
  target: Rect
  radius: number
  stage: Rect | null
  spot: Spot
}
type Blocked = { rect: Rect; weight: number }

const NEAR = '600px 0px'
const REVEAL_MS = 1000
const ARROW = 44
const PAD = 4
const GAP = 4
const EDGE = 8
const STAGE_RADIUS = 16
const WIDE = 240
const SETTLE_FRAMES = 12
const NUDGES = [0, 12, -12, 24, -24]
const REACHES = [0, 36, 72]
const REACH_COST = 24
const FINISHED = '*'
const TAIL: Point = [12, 3]
const TURNS: Record<Way, Turn[]> = {
  down: [
    { css: '', map: (x, y) => [x, y] },
    { css: 'scaleX(-1)', map: (x, y) => [ARROW - x, y] },
  ],
  up: [
    { css: 'scaleY(-1)', map: (x, y, h) => [x, h - y] },
    { css: 'scale(-1, -1)', map: (x, y, h) => [ARROW - x, h - y] },
  ],
  left: [
    { css: 'rotate(90deg)', map: (x, y) => [ARROW - y, x] },
    { css: 'rotate(90deg) scaleX(-1)', map: (x, y) => [ARROW - y, ARROW - x] },
  ],
  right: [
    { css: 'rotate(-90deg)', map: (x, y) => [y, ARROW - x] },
    { css: 'rotate(-90deg) scaleX(-1)', map: (x, y) => [y, x] },
  ],
}

const memory = new Map<string, Set<string>>()
const listeners = new Set<() => void>()
let version = 0

function remember(demo: string, step: string) {
  const steps = memory.get(demo) ?? new Set<string>()
  if (steps.has(step)) return
  steps.add(step)
  memory.set(demo, steps)
  version += 1
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useSteps(demo: string) {
  useSyncExternalStore(
    subscribe,
    () => version,
    () => 0,
  )
  const steps = memory.get(demo)
  const open = (step: string) => !steps?.has(step) && !steps?.has(FINISHED)
  return {
    hint: (step: string, label: string, target = step): Hint =>
      open(step) ? { target, label } : null,
    did: (step: string) => remember(demo, step),
    finish: () => remember(demo, FINISHED),
  }
}

function useWait(hint: Hint) {
  const id = hint ? `${hint.target}\n${hint.label}\n${hint.key ?? ''}` : ''
  const wait = hint?.wait ?? 0
  const [ready, setReady] = useState('')
  useEffect(() => {
    setReady('')
    if (!id || !wait) return
    const timer = window.setTimeout(() => setReady(id), wait)
    return () => window.clearTimeout(timer)
  }, [id, wait])
  return !wait || ready === id ? hint : null
}

function reveal(log: HTMLElement, element: HTMLElement) {
  const view = log.getBoundingClientRect()
  const rect = element.getBoundingClientRect()
  if (rect.top >= view.top + 8 && rect.bottom <= view.bottom - 8) return
  const top =
    log.scrollTop + rect.top - view.top - view.height / 2 + rect.height / 2
  log.scrollTo({ top, behavior: smooth() })
}

function place(rect: DOMRect, outer: DOMRect): Rect {
  return {
    x: Math.round(rect.left - outer.left),
    y: Math.round(rect.top - outer.top),
    width: Math.round(rect.width),
    height: Math.round(rect.height),
  }
}

function overlap(a: Rect, b: Rect) {
  const width = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)
  const height = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y)
  return width > 0 && height > 0 ? width * height : 0
}

function within(rect: DOMRect, view?: DOMRect) {
  if (!view) return rect
  const left = Math.max(rect.left, view.left)
  const top = Math.max(rect.top, view.top)
  const right = Math.min(rect.right, view.right)
  const bottom = Math.min(rect.bottom, view.bottom)
  return right > left && bottom > top
    ? new DOMRect(left, top, right - left, bottom - top)
    : null
}

function obstacles(frame: HTMLElement, overlay: HTMLElement | null) {
  const outer = frame.getBoundingClientRect()
  const found: Blocked[] = []
  const add = (element: Element, rect: DOMRect, weight: number) => {
    const log = element.closest('[data-log]')?.getBoundingClientRect()
    const seen = within(rect, log)
    const spare = element.closest('[data-guide-spare]') ? 0.1 : 1
    if (seen) found.push({ rect: place(seen, outer), weight: weight * spare })
  }
  const walker = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement
    if (!parent || !node.textContent?.trim() || overlay?.contains(parent))
      continue
    range.selectNodeContents(node)
    for (const rect of Array.from(range.getClientRects())) add(parent, rect, 1)
  }
  frame
    .querySelectorAll('button, input, textarea, select, img, [role="slider"]')
    .forEach((element) => {
      if (overlay?.contains(element)) return
      const track = element.getAttribute('type') === 'range'
      const weight = track ? 0.05 : element.tagName === 'IMG' ? 0.25 : 0.5
      add(element, element.getBoundingClientRect(), weight)
    })
  return found
}

function choose(
  target: Rect,
  label: { width: number; height: number },
  room: { width: number; height: number },
  blocked: Blocked[],
): Spot {
  const { width, height } = label
  const ring = {
    x: target.x - PAD,
    y: target.y - PAD,
    width: target.width + PAD * 2,
    height: target.height + PAD * 2,
  }
  const centre = target.x + target.width * (target.width > WIDE ? 0.7 : 0.5)
  const middle = Math.round(target.y + target.height / 2)
  const shift = target.width > ARROW * 2 ? target.width * 0.3 : 0
  const across = [0, shift, -shift].map((offset) =>
    Math.max(0, Math.min(centre + offset - ARROW / 2, room.width - ARROW)),
  )
  const arrowAt = (x: number, y: number, reach = 0) => ({
    x,
    y,
    width: ARROW,
    height: ARROW + reach,
  })
  const boxes: [Way, Rect][] = [
    ...across.flatMap((x) =>
      REACHES.map((reach): [Way, Rect] => [
        'down',
        arrowAt(x, ring.y - GAP - ARROW - reach, reach),
      ]),
    ),
    ...across.flatMap((x) =>
      REACHES.map((reach): [Way, Rect] => [
        'up',
        arrowAt(x, ring.y + ring.height + GAP, reach),
      ]),
    ),
    ['left', arrowAt(ring.x + ring.width + GAP, middle - ARROW / 2)],
    ['right', arrowAt(ring.x - GAP - ARROW, middle - ARROW / 2)],
  ]
  const ends: Spot[] = []
  const sides: Spot[] = []
  for (const [way, arrow] of boxes)
    TURNS[way].forEach((turn, mirrored) => {
      const { x, y } = arrow
      const [tailX, tailY] = turn.map(...TAIL, arrow.height)
      const tail = { x: x + tailX, y: y + tailY }
      const upright = way === 'down' || way === 'up'
      const add = (list: Spot[], left: number, top: number) =>
        NUDGES.forEach((nudge) =>
          list.push({
            turn: turn.css,
            arrow,
            label: {
              x: Math.round(left + (upright ? nudge : 0)),
              y: Math.round(top + (upright ? 0 : nudge)),
              width,
              height,
            },
          }),
        )
      if (upright) {
        const top = way === 'down' ? tail.y - 2 - height : tail.y + 2
        const fit = (left: number) =>
          Math.max(EDGE, Math.min(left, room.width - width - EDGE))
        for (const left of [
          tail.x - 18,
          tail.x + 18 - width,
          tail.x - width / 2,
        ])
          add(ends, fit(left), top)
        const beside = mirrored ? tail.x + 4 : tail.x - 4 - width
        for (const top of [
          tail.y - height / 2,
          way === 'down' ? tail.y - 6 : tail.y - height + 6,
        ])
          add(sides, beside, top)
        return
      }
      const left = way === 'left' ? tail.x + 2 : tail.x - 2 - width
      for (const top of [tail.y - height / 2, tail.y - height + 8, tail.y - 8])
        add(ends, left, top)
      const top = tailY < ARROW / 2 ? tail.y - 4 - height : tail.y + 4
      for (const left of [tail.x - 16, tail.x + 16 - width])
        add(sides, left, top)
    })
  const cost = (spot: Spot) => {
    const { label: box, arrow } = spot
    const outside =
      box.x < 0 ||
      box.y < 0 ||
      box.x + box.width > room.width ||
      box.y + box.height > room.height ||
      arrow.x < 0 ||
      arrow.y < 0 ||
      arrow.x + ARROW > room.width ||
      arrow.y + arrow.height > room.height
    const core = {
      x: arrow.x + 10,
      y: arrow.y + 10,
      width: ARROW - 20,
      height: arrow.height - 20,
    }
    const padded = {
      x: box.x - 4,
      y: box.y - 4,
      width: box.width + 8,
      height: box.height + 8,
    }
    return blocked.reduce(
      (sum, { rect, weight }) =>
        sum + (overlap(padded, rect) + overlap(core, rect) * 0.3) * weight,
      (outside ? 1e9 : 0) +
        (arrow.height - ARROW) * REACH_COST +
        (overlap(padded, ring) + overlap(core, ring) + overlap(padded, core)) *
          4,
    )
  }
  return [...ends, ...sides].reduce((best, spot) =>
    cost(spot) < cost(best) ? spot : best,
  )
}

const same = (a: Box | null, b: Box | null) =>
  JSON.stringify(a) === JSON.stringify(b)

export function Guide({
  hint: asked,
  root,
  onState,
}: {
  hint: Hint
  root: RefObject<HTMLElement>
  onState?: (state: GuideState) => void
}) {
  const hint = useWait(asked)
  const [box, setBox] = useState<Box | null>(null)
  const [near, setNear] = useState(false)
  const overlay = useRef<HTMLDivElement>(null)
  const measure = useRef<HTMLSpanElement>(null)
  const target = hint?.target
  const text = hint?.label
  const current = box?.id === target ? box : null
  const shown = hint && current ? hint.label : null
  const waiting = Boolean(asked && !hint)

  useEffect(() => {
    onState?.({ shown, waiting })
  }, [shown, waiting, onState])

  useEffect(() => {
    const frame = root.current
    if (!frame) return
    const watcher = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: NEAR },
    )
    watcher.observe(frame)
    return () => watcher.disconnect()
  }, [root])

  useEffect(() => {
    const frame = root.current
    if (!frame || !target || !near) {
      setBox(null)
      return
    }
    const selector = target
      .split('|')
      .map((name) => `[data-guide="${name}"]`)
      .join(',')
    let frameId = 0
    let still = 0
    let last: Box | null | undefined
    let measured: Element | null = null
    let radius = 0
    const timer = window.setTimeout(() => {
      const element = frame.querySelector<HTMLElement>(selector)
      const log = element?.closest<HTMLElement>('[data-log]')
      if (element && log) reveal(log, element)
    }, REVEAL_MS)
    const read = (): Box | null => {
      const element = frame.querySelector<HTMLElement>(selector)
      if (!element) return null
      if (element !== measured) {
        measured = element
        radius = parseFloat(getComputedStyle(element).borderTopLeftRadius)
      }
      const outer = frame.getBoundingClientRect()
      const rect = element.getBoundingClientRect()
      const log = element
        .closest<HTMLElement>('[data-log]')
        ?.getBoundingClientRect()
      const visible =
        rect.width > 0 &&
        (!log || (rect.top >= log.top - 4 && rect.bottom <= log.bottom + 4))
      if (!visible) return null
      const spot = place(rect, outer)
      const stage = frame.querySelector('[data-stage]')
      const size = {
        width: measure.current?.offsetWidth || 0,
        height: measure.current?.offsetHeight || 0,
      }
      const room = {
        width: Math.round(outer.width),
        height: Math.round(outer.height),
      }
      return {
        id: target,
        target: spot,
        radius: Math.round(radius || 0),
        stage: stage ? place(stage.getBoundingClientRect(), outer) : null,
        spot: choose(spot, size, room, obstacles(frame, overlay.current)),
      }
    }
    const tick = () => {
      const next = read()
      if (last !== undefined && same(next, last)) still += 1
      else {
        still = 0
        last = next
        setBox(next)
      }
      frameId = still < SETTLE_FRAMES ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      still = 0
      if (!frameId) frameId = requestAnimationFrame(tick)
    }
    const changes = new MutationObserver((records) => {
      if (records.some((record) => !overlay.current?.contains(record.target)))
        wake()
    })
    changes.observe(frame, {
      subtree: true,
      childList: true,
      attributes: true,
      characterData: true,
    })
    const sizes = new ResizeObserver(wake)
    sizes.observe(frame)
    if (measure.current) sizes.observe(measure.current)
    frame.addEventListener('scroll', wake, true)
    window.addEventListener('resize', wake)
    document.fonts?.addEventListener('loadingdone', wake)
    wake()
    return () => {
      cancelAnimationFrame(frameId)
      window.clearTimeout(timer)
      changes.disconnect()
      sizes.disconnect()
      frame.removeEventListener('scroll', wake, true)
      window.removeEventListener('resize', wake)
      document.fonts?.removeEventListener('loadingdone', wake)
    }
  }, [target, text, near, root])

  if (!hint || !near) return null

  return (
    <div
      ref={overlay}
      className="pointer-events-none absolute inset-0 z-20"
      aria-hidden="true"
    >
      <span
        ref={measure}
        className={cn(
          'invisible absolute left-0 top-0 whitespace-nowrap',
          styles.guideLabel,
        )}
      >
        {hint.label}
      </span>
      {current && <Pointer key={target} box={current} label={hint.label} />}
    </div>
  )
}

function Pointer({ box, label }: { box: Box; label: string }) {
  const { target: spot, stage, spot: where } = box
  const tall = where.arrow.height
  const reach = tall - ARROW
  const ring = {
    left: spot.x - PAD,
    top: spot.y - PAD,
    width: spot.width + PAD * 2,
    height: spot.height + PAD * 2,
    borderRadius: box.radius + PAD,
  }
  return (
    <>
      {stage && (
        <span
          className={cn('absolute overflow-hidden', styles.appear)}
          style={{
            left: stage.x,
            top: stage.y,
            width: stage.width,
            height: stage.height,
            borderRadius: STAGE_RADIUS,
          }}
        >
          <span
            className={styles.hole}
            style={{
              ...ring,
              left: ring.left - stage.x,
              top: ring.top - stage.y,
            }}
          />
        </span>
      )}
      <span className={styles.ring} style={ring} />
      <span
        className="absolute"
        style={{
          left: where.arrow.x,
          top: where.arrow.y,
          transform: where.turn || undefined,
        }}
      >
        <span className={cn('block', styles.bob)}>
          <svg
            width={ARROW}
            height={tall}
            viewBox={`0 0 ${ARROW} ${tall}`}
            className={cn('block', styles.arrow)}
          >
            <path
              d={`M12 3 C 4 ${14 + reach * 0.3}, 8 ${tall - 16}, 22 ${tall - 6}`}
              pathLength={1}
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
            />
            <path
              d={`M22 ${tall - 6} L 11 ${tall - 8} M22 ${tall - 6} L 21 ${tall - 17}`}
              pathLength={1}
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
      <span
        data-guide-label
        className={cn('absolute whitespace-nowrap', styles.guideLabel)}
        style={{ left: where.label.x, top: where.label.y }}
      >
        {label}
      </span>
    </>
  )
}
