'use client'

import { smooth } from '@/components/motion/count'
import { RichText } from '@/components/rich-text'
import type { Dictionary } from '@/dictionaries'
import { cn } from '@/lib/utils'
import {
  Ban,
  Hourglass,
  Radio,
  ScreenShare,
  Sparkles,
  Tags,
  Trophy,
  Youtube,
} from 'lucide-react'
import { useDeferredValue, useEffect, useRef, useState } from 'react'
import { Demo } from './islands'
import type { DemoId } from './release-demos'

type Feature = {
  id: DemoId
  name: string
  description: string
}

const FEATURE_ICONS: Record<DemoId, typeof Trophy> = {
  screen_share: ScreenShare,
  levels: Trophy,
  youtube_live: Youtube,
  kick: Radio,
  reaction_roles: Tags,
  tenure_roles: Hourglass,
  block_words: Ban,
  more: Sparkles,
}
const FORWARD = ['ArrowDown', 'ArrowRight']
const BACKWARD = ['ArrowUp', 'ArrowLeft']

export function FeatureTabs({
  features,
  demos,
  label,
  lang,
}: {
  features: Feature[]
  demos: Dictionary
  label: string
  lang: string
}) {
  const [active, setActive] = useState(0)
  const shown = features[useDeferredValue(active)]
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const strip = list.current
    const tab = document.getElementById(`feature-tab-${active}`)
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return
    strip.scrollTo({ left: tab.offsetLeft - 32, behavior: smooth() })
  }, [active])

  const onKey = (event: React.KeyboardEvent) => {
    const step = FORWARD.includes(event.key)
      ? 1
      : BACKWARD.includes(event.key)
        ? -1
        : 0
    if (!step) return
    event.preventDefault()
    const next = (active + step + features.length) % features.length
    setActive(next)
    document.getElementById(`feature-tab-${next}`)?.focus()
  }

  return (
    <>
      <div
        ref={list}
        role="tablist"
        aria-orientation="vertical"
        aria-label={label}
        onKeyDown={onKey}
        className="-mx-8 flex snap-x gap-3 overflow-x-auto px-8 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {features.map((item, index) => {
          const Icon = FEATURE_ICONS[item.id]
          const selected = index === active
          return (
            <button
              key={item.id}
              id={`feature-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="feature-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={cn(
                'relative flex flex-none snap-start items-center gap-3 overflow-hidden rounded-xl border p-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue lg:min-w-0 lg:items-start',
                selected
                  ? 'border-keiko-bg-primary bg-keiko-bg-secondary'
                  : 'border-transparent hover:bg-keiko-bg-secondary',
              )}
            >
              <span
                className={cn(
                  'flex h-10 w-10 flex-none items-center justify-center rounded-lg transition-colors duration-150',
                  selected
                    ? 'bg-keiko-bg-primary text-white'
                    : 'bg-muted text-keiko-gray',
                )}
              >
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="flex flex-col gap-1">
                <span className="whitespace-nowrap font-semibold lg:whitespace-normal">
                  <RichText text={item.name} />
                </span>
                <span className="hidden text-sm text-muted-foreground lg:block">
                  <RichText text={item.description} />
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <div
        id="feature-panel"
        role="tabpanel"
        aria-labelledby={`feature-tab-${active}`}
        className="flex min-w-0 flex-col gap-3"
      >
        <p className="text-muted-foreground lg:hidden">
          <RichText text={features[active].description} />
        </p>
        <Demo id={shown.id} copy={demos} lang={lang} />
      </div>
    </>
  )
}
