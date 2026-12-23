'use client'

import { cn } from '@/lib/utils'
import {
  Bug,
  ChevronDown,
  Gauge,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react'
import { Fragment, useMemo, useState } from 'react'
import type { ChangelogGroup } from './meta'

type Labels = Record<
  | 'title'
  | 'search'
  | 'searchLabel'
  | 'all'
  | 'openAll'
  | 'closeAll'
  | 'empty'
  | 'clear'
  | 'shown',
  string
>

const ICONS: Record<string, typeof Sparkles> = {
  new_features: Sparkles,
  improvements: Wrench,
  bug_fixes: Bug,
  security: ShieldCheck,
  reliability: Gauge,
}
const LIST =
  'overflow-hidden text-sm [&>li]:flex [&>li]:items-baseline [&>li]:gap-4 [&>li]:border-t [&>li]:px-5 [&>li]:py-3 [&_p]:flex-1 [&_span]:w-8 [&_span]:flex-none [&_span]:text-right [&_span]:tabular-nums [&_span]:text-muted-foreground'

const fold = (text: string) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

function Marked({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>
  const folded = fold(text)
  const parts: { text: string; hit: boolean }[] = []
  let from = 0
  let at = folded.indexOf(query)
  while (at > -1) {
    parts.push({ text: text.slice(from, at), hit: false })
    parts.push({ text: text.slice(at, at + query.length), hit: true })
    from = at + query.length
    at = folded.indexOf(query, from)
  }
  parts.push({ text: text.slice(from), hit: false })
  return (
    <>
      {parts.map((part, index) =>
        part.hit ? (
          <mark
            key={index}
            className="rounded bg-keiko-orange/30 px-0.5 text-inherit"
          >
            {part.text}
          </mark>
        ) : (
          <Fragment key={index}>{part.text}</Fragment>
        ),
      )}
    </>
  )
}

export function ChangelogList({
  groups,
  copy,
}: {
  groups: ChangelogGroup[]
  copy: Labels
}) {
  const [query, setQuery] = useState('')
  const [only, setOnly] = useState<string | null>(null)
  const [open, setOpen] = useState<string[]>([groups[0]?.id])

  const needle = fold(query.trim())
  const found = useMemo(
    () =>
      groups.map(({ id, name, first, changes }) => ({
        id,
        name,
        changes: changes
          .map((text, index) => ({ n: first + index, text }))
          .filter(
            ({ n, text }) =>
              !needle || fold(text).includes(needle) || String(n) === needle,
          ),
      })),
    [groups, needle],
  )
  const countOf = (list: typeof found) =>
    list.reduce((sum, group) => sum + group.changes.length, 0)

  const chips: { id: string | null; name: string; count: number }[] = [
    { id: null, name: copy.all, count: countOf(found) },
    ...found.map(({ id, name, changes }) => ({
      id,
      name,
      count: changes.length,
    })),
  ]
  const shown = found.filter(
    (group) => group.changes.length > 0 && (!only || only === group.id),
  )
  const total = countOf(shown)
  const isOpen = (id: string) =>
    Boolean(needle) || only === id || open.includes(id)
  const toggle = (id: string) =>
    setOpen((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )

  return (
    <>
      <div className="relative">
        <Search
          size={18}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-keiko-gray"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={copy.search}
          aria-label={copy.searchLabel}
          className="h-12 w-full rounded-xl border bg-background pl-10 pr-10 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label={copy.clear}
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-keiko-gray hover:bg-muted"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>
      <div
        className="flex flex-wrap gap-2 pt-4"
        role="group"
        aria-label={copy.title}
      >
        {chips.map((chip) => (
          <button
            key={chip.id ?? 'all'}
            type="button"
            aria-pressed={only === chip.id}
            onClick={() => setOnly(chip.id)}
            disabled={chip.id !== null && chip.count === 0}
            className={cn(
              'relative flex h-9 items-center gap-2 rounded-full border px-3 text-sm transition-colors before:absolute before:inset-x-0 before:-inset-y-[5px] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue disabled:opacity-40',
              only === chip.id
                ? 'border-keiko-blue bg-keiko-blue text-white'
                : 'bg-background hover:border-keiko-bg-primary',
            )}
          >
            {chip.name}
            <span
              className={cn(
                'tabular-nums opacity-80',
                only === chip.id && 'opacity-100',
              )}
            >
              {chip.count}
            </span>
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-4 pt-6">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {copy.shown.replace('$count', String(total))}
        </p>
        {!needle && (
          <div className="flex gap-2 text-sm">
            <button
              type="button"
              onClick={() => setOpen(groups.map((group) => group.id))}
              className="relative rounded-md px-2 py-1 font-medium text-keiko-blue before:absolute before:inset-x-0 before:-inset-y-2 hover:bg-keiko-bg-secondary"
            >
              {copy.openAll}
            </button>
            <button
              type="button"
              onClick={() => setOpen([])}
              className="relative rounded-md px-2 py-1 font-medium text-keiko-blue before:absolute before:inset-x-0 before:-inset-y-2 hover:bg-keiko-bg-secondary"
            >
              {copy.closeAll}
            </button>
          </div>
        )}
      </div>

      {!shown.length && (
        <div className="flex flex-col items-center gap-3 rounded-xl bg-keiko-bg-secondary p-10 text-center">
          <p>{copy.empty.replace('$query', query.trim())}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setOnly(null)
            }}
            className="rounded-md border px-3 py-2 text-sm font-medium hover:bg-muted"
          >
            {copy.clear}
          </button>
        </div>
      )}

      <ul className="flex flex-col gap-3 pt-3">
        {shown.map((group) => {
          const Icon = ICONS[group.id] || Sparkles
          const expanded = isOpen(group.id)
          return (
            <li
              key={group.id}
              className="overflow-hidden rounded-xl border bg-background"
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`changes-${group.id}`}
                  onClick={() => toggle(group.id)}
                  className="flex w-full items-center gap-3 px-5 py-4 text-left hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-keiko-blue"
                >
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-keiko-bg-secondary text-keiko-bg-primary">
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="flex-1 font-semibold">{group.name}</span>{' '}
                  <span className="rounded-full bg-keiko-bg-secondary px-2.5 py-0.5 text-sm tabular-nums">
                    {group.changes.length}
                  </span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={cn(
                      'text-keiko-gray transition-transform duration-200 motion-reduce:transition-none',
                      expanded && 'rotate-180',
                    )}
                  />
                </button>
              </h3>
              <div
                id={`changes-${group.id}`}
                className={cn(
                  'grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none',
                  expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
              >
                <ul className={LIST} hidden={!expanded}>
                  {group.changes.map((change) => (
                    <li key={change.n}>
                      <span>{change.n}</span>
                      <p>
                        <Marked text={change.text} query={needle} />
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
