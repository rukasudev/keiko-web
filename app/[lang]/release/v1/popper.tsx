'use client'

import { burst } from '@/components/motion/confetti'
import { cn } from '@/lib/utils'
import { useEffect, useRef, useState } from 'react'
import styles from './release.module.css'

const FIRE_MS = 420
const RIBBONS = [
  {
    d: 'M24.5 20.5C20.5 16.5 26 13.5 22.5 9.5 21 7.8 19 7.5 17.2 8.5',
    color: '#FF5C93',
  },
  {
    d: 'M27.5 19.5C28 14.5 32.5 16 33 11.5 33.3 8.5 36.5 9 37.3 6',
    color: '#FFFFFF',
  },
  {
    d: 'M29.5 22.5C33 19.5 35.5 24.5 39 22 40.5 21 42.3 21.3 43.3 22.7',
    color: '#3DDC84',
  },
]
const BITS = [
  { x: 28, y: 5.5, size: 3.8, color: '#FFD84A' },
  { x: 42, y: 14, size: 3.8, color: '#FF5C93' },
  { x: 37, y: 30, size: 3.8, color: '#FFD84A' },
  { x: 12.5, y: 14.5, size: 3.4, color: '#FFFFFF' },
  { x: 38.3, y: 16.5, size: 3.6, turn: 25, color: '#B78BFF' },
  { x: 43.2, y: 29.7, size: 3.4, turn: 40, color: '#FF9F45' },
  { x: 16.7, y: 3.2, size: 3.4, turn: -15, color: '#3DDC84' },
]

export function Popper({ label }: { label: string }) {
  const mouth = useRef<HTMLSpanElement>(null)
  const timer = useRef(0)
  const [shots, setShots] = useState(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const shoot = () => {
    setShots((count) => count + 1)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => burst(mouth.current), FIRE_MS)
  }

  return (
    <span className={cn('absolute left-full top-0', styles.popper)}>
      <button
        type="button"
        onClick={shoot}
        aria-label={label}
        className="relative block rounded-xl p-1 before:absolute before:-inset-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
      >
        <svg
          key={shots}
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className={cn(
            'h-10 w-10 overflow-visible md:h-14 md:w-14',
            shots ? styles.shoot : styles.wiggle,
          )}
        >
          <defs>
            <linearGradient
              id="popper-gold"
              x1="-11"
              x2="11"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFE57F" />
              <stop offset=".5" stopColor="#FFC93C" />
              <stop offset="1" stopColor="#F59E1B" />
            </linearGradient>
            <linearGradient
              id="popper-violet"
              x1="-11"
              x2="11"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#B78BFF" />
              <stop offset="1" stopColor="#7A3FE0" />
            </linearGradient>
            <linearGradient
              id="popper-mouth"
              x1="0"
              x2="0"
              y1="-17"
              y2="-8"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#A8540F" />
              <stop offset="1" stopColor="#E58A1C" />
            </linearGradient>
            <clipPath id="popper-body">
              <path d="M-11.5-12.5C-10-4-6.5 6-4.6 11.2-3.7 13.7-2 15 0 15s3.7-1.3 4.6-3.8C6.5 6 10-4 11.5-12.5Z" />
            </clipPath>
          </defs>
          <g className={styles.cone}>
            <g transform="translate(18.5 30) rotate(42)">
              <g clipPath="url(#popper-body)">
                <rect
                  x="-13"
                  y="-14"
                  width="26"
                  height="30"
                  fill="url(#popper-gold)"
                />
                <path
                  d="M-13-6.5Q0 1 13-6.5"
                  stroke="url(#popper-violet)"
                  strokeWidth="4.2"
                />
                <path
                  d="M-13 3.5Q0 9.5 13 3.5"
                  stroke="url(#popper-violet)"
                  strokeWidth="3.8"
                />
                <path
                  d="M-7.5-10C-6.5-3-4.5 4-2.8 9.5"
                  stroke="#FFFFFF"
                  strokeOpacity=".45"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </g>
              <ellipse cy="-12.5" rx="11.5" ry="5" fill="#FFE27A" />
              <ellipse cy="-12.3" rx="9.6" ry="3.7" fill="url(#popper-mouth)" />
            </g>
          </g>
          <g strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            {RIBBONS.map(({ d, color }) => (
              <path
                key={color}
                d={d}
                pathLength="1"
                stroke={color}
                className={styles.ribbon}
              />
            ))}
          </g>
          {BITS.map(({ x, y, size, turn, color }) => (
            <g key={`${x} ${y}`} className={styles.bit}>
              <rect
                x={x - size / 2}
                y={y - size / 2}
                width={size}
                height={size}
                rx={turn === undefined ? size / 2 : 1}
                transform={turn ? `rotate(${turn} ${x} ${y})` : undefined}
                fill={color}
              />
            </g>
          ))}
        </svg>
        <span
          ref={mouth}
          aria-hidden="true"
          className="pointer-events-none absolute left-[56%] top-[44%]"
        />
      </button>
    </span>
  )
}
