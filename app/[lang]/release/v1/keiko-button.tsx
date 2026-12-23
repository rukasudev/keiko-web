'use client'

import { celebrate } from '@/components/motion/confetti'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import { useRef } from 'react'
import { useSay } from './say'

export function KeikoButton({
  label,
  src,
  alt,
  size,
  priority,
  className,
  buttonClass,
  imageClass,
}: {
  label: string
  src: string
  alt: string
  size: number
  priority?: boolean
  className?: string
  buttonClass?: string
  imageClass?: string
}) {
  const keiko = useRef<HTMLDivElement>(null)
  const say = useSay()

  return (
    <div ref={keiko} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => celebrate(keiko.current)}
        aria-label={say(label)}
        className={cn(
          'rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white',
          buttonClass,
        )}
      >
        <Image
          src={src}
          alt={alt}
          width={size}
          height={size}
          priority={priority}
          className={cn('h-auto', imageClass)}
        />
      </button>
    </div>
  )
}
