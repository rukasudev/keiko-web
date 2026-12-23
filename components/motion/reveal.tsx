'use client'

import { cn } from '@/lib/utils'
import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react'
import styles from './reveal.module.css'

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'section' | 'article'
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          watcher.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    watcher.observe(element)
    return () => watcher.disconnect()
  }, [])

  const style: CSSProperties = { transitionDelay: `${delay}ms` }

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node
      }}
      className={cn(styles.reveal, shown && styles.revealed, className)}
      style={style}
      data-revealed={shown || undefined}
      onFocus={() => setShown(true)}
    >
      {children}
    </Tag>
  )
}
