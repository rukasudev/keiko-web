'use client'

import { AnimatePresence } from 'framer-motion'
import { ReactNode, useRef } from 'react'
import { Channel } from '@/components/discord/discord'
import { cn } from '@/lib/utils'

const ACTION =
  'inline-flex h-11 items-center rounded-lg bg-keiko-blue px-5 text-sm font-bold text-white transition-colors hover:bg-[#4752c4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue focus-visible:ring-offset-2 aria-disabled:cursor-default aria-disabled:opacity-60 aria-disabled:hover:bg-keiko-blue'

const LAYER = 'flex min-w-0 flex-col gap-4 [grid-area:1/1]'

/** A Discord window as tall as its `fullest` state, so playing it moves nothing. */
export function Stage({
  channel,
  fullest,
  children,
  hint,
  action,
}: {
  channel: string
  fullest: ReactNode
  children: ReactNode
  hint?: string
  action?: { label: string; onClick: () => void; busy?: boolean }
}) {
  const log = useRef<HTMLDivElement>(null)

  return (
    <div className="flex flex-col gap-4">
      <AnimatePresence initial={false}>
        <div key="window" className="-mx-4 sm:mx-0">
          <Channel name={channel} logRef={log} top>
            <div className="grid grid-cols-1">
              <div aria-hidden="true" className={cn(LAYER, 'invisible')}>
                {fullest}
              </div>
              <div className={LAYER}>{children}</div>
            </div>
          </Channel>
        </div>
      </AnimatePresence>
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p
          className="flex-[1_1_14rem] text-sm leading-5 text-slate-600 max-sm:min-h-10"
          aria-live="polite"
        >
          {hint}
        </p>
        {action && (
          <button
            type="button"
            onClick={action.busy ? undefined : action.onClick}
            aria-disabled={action.busy}
            className={ACTION}
          >
            {action.label}
          </button>
        )}
      </div>
    </div>
  )
}
