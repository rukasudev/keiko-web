'use client'

import { MousePointer2 } from 'lucide-react'
import { RefObject, useEffect, useState } from 'react'
import { useReduced } from '@/components/motion/count'
import { cn } from '@/lib/utils'
import styles from './home.module.css'

const SETTLE_MS = 900
const SCROLL_MS = 500
const MARGIN = 24

export const POINTED_MS = 2800

type Spot = { x: number; y: number; target: string }

export function Pointer({
  stage,
  log,
  target,
}: {
  stage: RefObject<HTMLElement>
  log: RefObject<HTMLElement>
  target?: string
}) {
  const reduced = useReduced()
  const [spot, setSpot] = useState<Spot>()

  useEffect(() => {
    if (!target) return
    const find = () =>
      stage.current
        ?.querySelector(`[data-guide="${target}"]`)
        ?.getBoundingClientRect()
    const reveal = window.setTimeout(() => {
      const box = find()
      const frame = log.current?.getBoundingClientRect()
      if (!box || !frame || box.bottom + MARGIN <= frame.bottom) return
      log.current?.scrollBy({
        top: box.bottom + MARGIN - frame.bottom,
        behavior: reduced ? 'auto' : 'smooth',
      })
    }, SETTLE_MS)
    const place = () => {
      const box = find()
      const frame = stage.current?.getBoundingClientRect()
      if (!box || !frame) return
      setSpot({
        x: box.left - frame.left + box.width * 0.9,
        y: box.top - frame.top + box.height * 0.8,
        target,
      })
    }
    const move = window.setTimeout(place, SETTLE_MS + SCROLL_MS)
    window.addEventListener('resize', place)
    return () => {
      window.removeEventListener('resize', place)
      window.clearTimeout(reveal)
      window.clearTimeout(move)
    }
  }, [stage, log, target, reduced])

  const arrived = spot?.target === target
  const shown = target && spot && (arrived || !reduced)

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute left-0 top-0 z-10',
        styles.pointer,
        !shown && 'opacity-0',
      )}
      style={{
        transform: `translate(${spot?.x ?? 300}px, ${spot?.y ?? 400}px)`,
      }}
    >
      <span
        key={`ring-${target}`}
        className={cn(
          'absolute -left-5 -top-5 size-10 rounded-full border-2 border-white opacity-0',
          styles.ripple,
        )}
        style={{ animationDelay: `${POINTED_MS - 400}ms` }}
      />
      <MousePointer2
        key={target}
        className={cn('size-6 fill-white text-black', styles.tap)}
        style={{ animationDelay: `${POINTED_MS - 400}ms` }}
      />
    </div>
  )
}
