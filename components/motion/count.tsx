'use client'

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

export const useBeforePaint =
  typeof window === 'undefined' ? useEffect : useLayoutEffect

export const REDUCED = '(prefers-reduced-motion: reduce)'
export const prefersReduced = () => window.matchMedia(REDUCED).matches
export const smooth = (): ScrollBehavior =>
  prefersReduced() ? 'auto' : 'smooth'

export function useReduced() {
  return useSyncExternalStore(
    (changed) => {
      const query = window.matchMedia(REDUCED)
      query.addEventListener('change', changed)
      return () => query.removeEventListener('change', changed)
    },
    prefersReduced,
    () => false,
  )
}

export function useSeen<T extends HTMLElement>(margin = '0px 0px -15% 0px') {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        watcher.disconnect()
      },
      { rootMargin: margin },
    )
    watcher.observe(element)
    return () => watcher.disconnect()
  }, [margin])

  return [ref, seen] as const
}

export function useCount(
  value: number,
  run: boolean,
  duration = 1400,
  from = 0,
) {
  const [shown, setShown] = useState(value)
  const armed = useRef(false)

  useBeforePaint(() => {
    armed.current = true
    setShown(from)
  }, [from])

  useEffect(() => {
    if (!run || !armed.current) {
      if (!armed.current) setShown(value)
      return
    }
    const started = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setShown(Math.round(from + (value - from) * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, run, duration, from])

  return shown
}

export function CountUp({
  value,
  locale,
  prefix = '',
  duration,
  from,
  run,
}: {
  value: number
  locale: string
  prefix?: string
  duration?: number
  from?: number
  run?: boolean
}) {
  const [ref, seen] = useSeen<HTMLSpanElement>()
  const shown = useCount(value, run ?? seen, duration, from)
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {shown.toLocaleString(locale)}
    </span>
  )
}
