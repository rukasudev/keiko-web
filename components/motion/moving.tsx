'use client'

import { MotionValue, frame } from 'framer-motion'
import {
  CSSProperties,
  HTMLAttributes,
  ReactNode,
  RefObject,
  SVGAttributes,
  createElement,
  useRef,
} from 'react'
import { useBeforePaint } from './count'

type Value = MotionValue<number> | MotionValue<string>
export type Values = {
  x?: Value
  y?: Value
  scale?: Value
  scaleY?: Value
  opacity?: Value
}
type Props = (HTMLAttributes<HTMLElement> & SVGAttributes<SVGSVGElement>) & {
  as?: 'div' | 'span' | 'p' | 'svg'
  moves?: Values
  host?: RefObject<HTMLElement>
  children?: ReactNode
}

const TRANSFORMS = [
  ['x', 'translateX', 0],
  ['y', 'translateY', 0],
  ['scale', 'scale', 1],
  ['scaleY', 'scaleY', 1],
] as const

function styleOf(values: Values): CSSProperties {
  const used = TRANSFORMS.filter(([key]) => values[key])
  const moves = used.flatMap(([key, name, still]) => {
    const value = values[key]!.get()
    if (parseFloat(String(value)) === still) return []
    const unit = still === 0 && typeof value === 'number' ? 'px' : ''
    return `${name}(${value}${unit})`
  })
  return {
    ...(used.length && { transform: moves.join(' ') || 'none' }),
    ...(values.opacity && { opacity: values.opacity.get() }),
  }
}

/** Writes motion values to transform and opacity without a render. */
export function Moving({ as = 'div', moves, host, style, ...props }: Props) {
  const own = useRef<HTMLElement>(null)
  const { current: live } = useRef(moves)
  const ref = host ?? own

  useBeforePaint(() => {
    const element = ref.current
    if (!element || !live) return
    const write = () => {
      Object.assign(element.style, styleOf(live))
    }
    const stops = Object.values(live).map((value: Value) =>
      value.on('change', () => frame.render(write)),
    )
    write()
    return () => stops.forEach((stop) => stop())
  }, [ref, live])

  return createElement(as, {
    ...props,
    ref,
    style: live ? { ...style, ...styleOf(live) } : style,
  })
}
