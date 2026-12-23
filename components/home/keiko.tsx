'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { onScreen } from './beats'
import { picture } from './cast'
import type { PageCopy } from './copy'
import styles from './home.module.css'

const HOLD_MS = 2600
const LETTER_MS = 45

type Portrait = {
  src: string
  alt: string
  label: string
  sizes: string
  size: number
  priority?: boolean
  className?: string
  onPet?: () => void
}

type Line = PageCopy['opening']['lines'][number]

const celebrateOn = (host: HTMLElement | null) =>
  import('@/components/motion/confetti').then(({ celebrate }) =>
    celebrate(host),
  )

export function Pet({
  src,
  alt,
  label,
  sizes,
  size,
  priority,
  className,
  onPet,
}: Portrait) {
  const host = useRef<HTMLDivElement>(null)

  const pet = () => {
    onPet?.()
    celebrateOn(host.current)
  }

  return (
    <div ref={host} className={cn('relative', className)}>
      <button
        type="button"
        onClick={pet}
        aria-label={label}
        className="block w-full rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-slate-900"
      >
        <Image
          src={src}
          alt={alt}
          width={size}
          height={size}
          sizes={sizes}
          priority={priority}
          className={cn('h-auto w-full', styles.wag)}
        />
      </button>
    </div>
  )
}

function Speech({ text, typed }: { text: string; typed: boolean }) {
  return (
    <span className={cn('[grid-area:1/1]', styles.line)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {typed
          ? Array.from(text, (letter, index) => (
              <span
                key={index}
                className={styles.letter}
                style={{ animationDelay: `${index * LETTER_MS}ms` }}
              >
                {letter}
              </span>
            ))
          : text}
      </span>
    </span>
  )
}

function Guest({ guest, live }: Line) {
  if (!guest) return null
  return (
    <Image
      src={picture(guest)}
      alt=""
      width={64}
      height={64}
      className={cn(
        'absolute -top-7 right-4 size-14 rounded-full border-4 bg-white object-cover md:-top-8 md:right-6 md:size-16',
        live ? 'border-[#f0284a]' : 'border-white',
        styles.guest,
      )}
    />
  )
}

export function Greeter({
  lines,
  bark,
  ...portrait
}: Omit<Portrait, 'onPet' | 'size' | 'sizes' | 'src'> & {
  lines: Line[]
  bark: string
}) {
  const host = useRef<HTMLDivElement>(null)
  const [turn, setTurn] = useState(0)
  const [barks, setBarks] = useState(0)
  const line: Line = barks ? { text: bark } : lines[turn % lines.length]

  useEffect(() => {
    if (barks || turn >= lines.length) return
    const timer = window.setTimeout(
      () => setTurn(turn + 1),
      HOLD_MS + line.text.length * LETTER_MS,
    )
    return () => window.clearTimeout(timer)
  }, [turn, barks, line.text, lines.length])

  useEffect(() => {
    if (line.party && host.current && onScreen(host.current))
      celebrateOn(host.current)
  }, [line.party])

  return (
    <div
      ref={host}
      className="relative flex w-full max-w-[440px] flex-col items-center"
    >
      <Pet
        {...portrait}
        src="/KEIKO_01.png"
        size={560}
        sizes="(max-width: 767px) 236px, (max-width: 1023px) 320px, 540px"
        onPet={() => setBarks(barks + 1)}
      />
      <div className="relative w-full rounded-xl bg-white px-5 py-4 text-left md:px-6 md:py-5 shadow-xl">
        <p className="flex items-center gap-1.5">
          <span className="text-lg font-bold text-[#b8590a]">Keiko</span>
          <span className="rounded bg-keiko-blue px-1 text-[11px] font-bold leading-4 text-white">
            APP
          </span>
        </p>
        <p className="mt-1 grid text-xl font-bold text-keiko-gray md:text-2xl">
          {[...lines.map(({ text }) => text), bark].map((text) => (
            <span
              key={text}
              aria-hidden="true"
              className="invisible [grid-area:1/1]"
            >
              {text}
            </span>
          ))}
          <Speech
            key={`${turn}-${barks}`}
            text={line.text}
            typed={turn + barks > 0}
          />
        </p>
        <Guest key={`guest-${turn}`} {...line} />
      </div>
    </div>
  )
}
