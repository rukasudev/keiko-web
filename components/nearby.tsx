'use client'

import {
  ComponentType,
  Suspense,
  lazy,
  memo,
  useEffect,
  useRef,
  useState,
} from 'react'

type Load<Props> = () => Promise<{ default: ComponentType<Props> }>

const MARGIN = '600px 0px'
const WAKES = ['pointerdown', 'keydown', 'popstate']
const never = () => new Promise<never>(() => undefined)

function gated<Props extends object>(load: Load<Props>) {
  let open = () => {}
  const near = new Promise<void>((resolve) => {
    open = resolve
  })
  if (typeof window === 'undefined') open()
  const Island = lazy(() =>
    near.then(load).catch(never),
  ) as unknown as ComponentType<Props>
  return { open, Island }
}

/** Keeps the server HTML on screen until its code loads: near the viewport, on any input or after the page. */
export function nearby<Props extends object>(
  load: Load<Props>,
  { atOnce, onLoad }: { atOnce?: () => boolean; onLoad?: boolean } = {},
) {
  const wakes = onLoad ? [...WAKES, 'load'] : WAKES
  const now = () => atOnce?.() || (onLoad && document.readyState === 'complete')

  function Nearby(props: Props) {
    const host = useRef<HTMLDivElement>(null)
    const [{ open, Island }] = useState(() => gated(load))

    useEffect(() => {
      const element = host.current
      if (!element?.firstElementChild || now()) return open()
      const watcher = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && wake(),
        { rootMargin: MARGIN },
      )
      const stop = () => {
        watcher.disconnect()
        wakes.forEach((name) => window.removeEventListener(name, wake))
      }
      const wake = () => {
        stop()
        open()
      }
      watcher.observe(element)
      wakes.forEach((name) => window.addEventListener(name, wake))
      return stop
    }, [open])

    return (
      <div ref={host}>
        <Suspense fallback={null}>
          <Island {...props} />
        </Suspense>
      </div>
    )
  }

  return memo(Nearby)
}
