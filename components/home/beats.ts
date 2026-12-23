'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export const onScreen = (element: Element) => {
  const { top, bottom } = element.getBoundingClientRect()
  return top < window.innerHeight && bottom > 0
}

const inUse = (element: Element) =>
  onScreen(element) || element.contains(document.activeElement)

export function useBeats(waits: readonly number[], insist = false) {
  const last = waits.length
  const ref = useRef<HTMLDivElement>(null)
  const arrival = useRef<IntersectionObserver>()
  const [beat, setBeat] = useState(last)
  const [take, setTake] = useState({ from: last, round: 0 })
  const [running, setRunning] = useState(false)

  const play = useCallback((from = 0) => {
    arrival.current?.disconnect()
    setBeat(from)
    setTake(({ round }) => ({ from, round: round + 1 }))
    setRunning(true)
  }, [])

  const pause = () => setRunning(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (inUse(element)) {
      if (insist) play()
      return
    }
    setBeat(0)
    const watcher = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && play(),
      { rootMargin: '0px 0px -35% 0px' },
    )
    arrival.current = watcher
    watcher.observe(element)
    return () => watcher.disconnect()
  }, [play, insist])

  useEffect(() => {
    if (!running || beat >= last) return
    const timer = window.setTimeout(() => setBeat(beat + 1), waits[beat])
    return () => window.clearTimeout(timer)
  }, [running, beat, last, waits, take])

  return { ref, beat, ...take, running, done: beat >= last, play, pause }
}
