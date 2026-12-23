'use client'

import { cn } from '@/lib/utils'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ExternalLink,
  Eye,
  Hash,
  RotateCcw,
  SendHorizontal,
  X,
} from 'lucide-react'
import Image from 'next/image'
import {
  Fragment,
  KeyboardEvent,
  ReactNode,
  RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import styles from './discord.module.css'

export type Person = {
  name: string
  avatar: string
  bot?: boolean
}

export type Look = 'primary' | 'secondary' | 'success' | 'danger' | 'link'

export const KEIKO_BLUE = '#4F97F9'
export const SPRING = { type: 'spring', stiffness: 260, damping: 32 } as const

const INLINE =
  /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|<[@#]&?[^>]+>|https?:\/\/\S+)/g
const LOOKS: Record<Look, string> = {
  primary: 'bg-[#5865f2] text-white hover:bg-[#4752c4]',
  secondary: 'bg-[#424249] text-[#dbdee1] hover:bg-[#4e4f57]',
  success: 'bg-[#00863a] text-white hover:bg-[#047a36]',
  danger: 'bg-[#d22d39] text-white hover:bg-[#b52530]',
  link: 'bg-[#424249] text-[#dbdee1] hover:bg-[#4e4f57]',
}
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a8fc]'
export const TOUCH = 'relative before:absolute'
export const DISCORD_FONT = 'font-[family-name:var(--font-discord)]'

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Inline({ text }: { text: string }) {
  return (
    <>
      {text
        .replace(/\\\*/g, '*')
        .split(INLINE)
        .map((part, index) => {
          if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>
          if (part.startsWith('**'))
            return (
              <strong key={index} className="font-bold">
                {part.slice(2, -2)}
              </strong>
            )
          if (part.startsWith('*'))
            return <em key={index}>{part.slice(1, -1)}</em>
          if (part.startsWith('`'))
            return (
              <code
                key={index}
                className="rounded bg-[#1e1f22] px-1 py-px font-mono text-[0.85em]"
              >
                {part.slice(1, -1)}
              </code>
            )
          if (part.startsWith('<'))
            return (
              <span
                key={index}
                className="whitespace-nowrap rounded-[3px] bg-[#5865f2]/30 px-0.5 font-medium text-[#c9cdfb]"
              >
                {part.startsWith('<#') ? '#' : '@'}
                {part.replace(/^<[@#]&?/, '').slice(0, -1)}
              </span>
            )
          return (
            <span
              key={index}
              className="text-[#00a8fc] [overflow-wrap:anywhere]"
            >
              {part}
            </span>
          )
        })}
    </>
  )
}

export function Markdown({ text }: { text: string }) {
  return (
    <div className="flex min-w-0 flex-col">
      {text.split('\n').map((line, index) => {
        if (!line.trim()) return <span key={index} className="h-[1.375em]" />
        if (line.startsWith('## '))
          return (
            <p
              key={index}
              className="mb-1 text-lg font-bold leading-[1.375] text-[#f2f3f5] sm:text-xl"
            >
              <Inline text={line.slice(3)} />
            </p>
          )
        if (line.startsWith('### '))
          return (
            <p
              key={index}
              className="mb-0.5 font-bold leading-[1.375] text-[#f2f3f5]"
            >
              <Inline text={line.slice(4)} />
            </p>
          )
        if (line.startsWith('-# '))
          return (
            <p
              key={index}
              className="text-[13px] leading-[1.375] text-[#949ba4]"
            >
              <Inline text={line.slice(3)} />
            </p>
          )
        if (line.startsWith('> '))
          return (
            <p
              key={index}
              className="break-words border-l-4 border-[#4e5058] pl-3 [border-radius:2px]"
            >
              <Inline text={line.slice(2)} />
            </p>
          )
        if (line.startsWith('- '))
          return (
            <p key={index} className="flex gap-2 pl-1">
              <span aria-hidden="true">•</span>
              <span className="min-w-0">
                <Inline text={line.slice(2)} />
              </span>
            </p>
          )
        return (
          <p key={index} className="break-words">
            <Inline text={line} />
          </p>
        )
      })}
    </div>
  )
}

export function useFollow(
  log: RefObject<HTMLElement>,
  key: unknown,
  initial = true,
) {
  const frame = useRef(0)
  const start = useRef(key)

  const follow = useCallback(
    (duration = 900) => {
      const element = log.current
      if (!element) return
      cancelAnimationFrame(frame.current)
      if (reducedMotion()) {
        element.scrollTop = element.scrollHeight
        return
      }
      const start = element.scrollTop
      const began = performance.now()
      const tick = (now: number) => {
        const progress = Math.min(1, (now - began) / duration)
        const eased = 1 - Math.pow(1 - progress, 3)
        const target = element.scrollHeight - element.clientHeight
        element.scrollTop = start + (target - start) * eased
        if (progress < 1) frame.current = requestAnimationFrame(tick)
      }
      frame.current = requestAnimationFrame(tick)
    },
    [log],
  )

  useEffect(() => {
    if (!initial && key === start.current) return
    follow()
  }, [key, follow, initial])

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  return follow
}

export function Channel({
  name,
  action,
  logRef,
  composer,
  overlay,
  top,
  className,
  children,
}: {
  name: string
  action?: {
    label: string
    onClick: () => void
    disabled?: boolean
    back?: boolean
  }
  logRef: RefObject<HTMLDivElement>
  composer?: ReactNode
  overlay?: ReactNode
  top?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div
        data-stage
        className={cn(
          'relative overflow-hidden rounded-2xl bg-[#2e2e33] text-[15px] font-normal leading-[1.375] text-[#dbdee1] antialiased shadow-xl sm:text-base',
          DISCORD_FONT,
        )}
      >
        <div className="flex h-12 items-center justify-between border-b border-black/30 px-4">
          <span
            data-guide-spare
            className="flex items-center gap-1 font-semibold text-white"
          >
            <Hash size={18} className="text-[#80848e]" aria-hidden="true" />
            {name}
          </span>
          {action && (
            <button
              type="button"
              onClick={action.onClick}
              disabled={action.disabled}
              className={cn(
                'flex h-8 items-center gap-2 rounded-md px-2 text-sm text-[#b5bac1] transition-colors duration-150 hover:bg-white/10 before:inset-x-0 before:-inset-y-1.5 disabled:opacity-40',
                TOUCH,
                FOCUS,
              )}
            >
              {action.back ? (
                <ArrowLeft size={16} aria-hidden="true" />
              ) : (
                <RotateCcw size={16} aria-hidden="true" />
              )}
              {action.label}
            </button>
          )}
        </div>
        <div
          ref={logRef}
          data-log
          className={cn(
            'flex flex-col gap-4 overflow-y-auto overflow-x-hidden px-3 py-4 sm:px-4',
            className,
          )}
        >
          {!top && <span className="flex-1" aria-hidden="true" />}
          {children}
        </div>
        {composer}
        {overlay}
      </div>
    </MotionConfig>
  )
}

export function Appear({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING}
        className={cn(styles.appear, className)}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}

export function Swap({ id, children }: { id: string; children: ReactNode }) {
  return (
    <motion.div
      key={id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={styles.appear}
    >
      {children}
    </motion.div>
  )
}

export function Message({
  who,
  time,
  used,
  ephemeral,
  after,
  children,
}: {
  who: Person
  time: string
  used?: { who: Person; verb: string; command: string }
  ephemeral?: { text: string; dismiss: string; onDismiss?: () => void }
  after?: ReactNode
  children: ReactNode
}) {
  return (
    <Appear className="flex flex-col">
      {used && (
        <p className="relative flex h-6 items-center gap-1 pl-[44px] text-sm text-[#b5bac1] sm:pl-[56px]">
          <span
            aria-hidden="true"
            className="absolute left-[15px] top-3 h-3 w-6 rounded-tl-md border-l-2 border-t-2 border-[#4e5058] sm:left-[19px] sm:w-7"
          />
          <Image
            src={used.who.avatar}
            alt=""
            width={16}
            height={16}
            className="rounded-full"
          />
          <span className="font-medium text-[#f2f3f5]">{used.who.name}</span>
          {used.verb}
          <span className="font-medium text-[#00a8fc]">{used.command}</span>
        </p>
      )}
      <div className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 sm:grid-cols-[40px_minmax(0,1fr)] sm:gap-4">
        <Image
          src={who.avatar}
          alt=""
          width={40}
          height={40}
          className="mt-0.5 h-8 w-8 rounded-full sm:h-10 sm:w-10"
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          <p className="flex items-baseline gap-1.5">
            <span className="font-medium text-[#f2f3f5]">{who.name}</span>
            {who.bot && (
              <span className="relative -top-px rounded-[3px] bg-[#5865f2] px-1 text-[10px] font-semibold leading-4 text-white">
                APP
              </span>
            )}
            <span className="text-xs text-[#949ba4]">{time}</span>
          </p>
          {children}
          {after}
          {ephemeral && (
            <p
              data-guide-spare
              className="flex flex-wrap items-center gap-1.5 text-xs text-[#949ba4]"
            >
              <Eye size={14} aria-hidden="true" />
              {ephemeral.text} •
              {ephemeral.onDismiss ? (
                <button
                  type="button"
                  onClick={ephemeral.onDismiss}
                  className={cn(
                    'rounded-sm text-[#00a8fc] hover:underline',
                    FOCUS,
                  )}
                >
                  {ephemeral.dismiss}
                </button>
              ) : (
                <span className="text-[#00a8fc]">{ephemeral.dismiss}</span>
              )}
            </p>
          )}
        </div>
      </div>
    </Appear>
  )
}

export function Card({
  accent = KEIKO_BLUE,
  children,
}: {
  accent?: string
  children: ReactNode
}) {
  return (
    <div
      className="flex min-w-0 max-w-[560px] flex-col gap-2 rounded-lg border border-l-4 border-[#434349] bg-[#37373d] p-3 sm:p-4"
      style={{ borderLeftColor: accent }}
    >
      {children}
    </div>
  )
}

export function Section({
  thumbnail,
  accessory,
  children,
}: {
  thumbnail?: string
  accessory?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-start gap-3">
      <div className="flex min-w-0 flex-[1_1_9rem] flex-col gap-2">
        {children}
      </div>
      {thumbnail && (
        <Image
          src={thumbnail}
          alt=""
          width={85}
          height={85}
          className="h-16 w-16 flex-none rounded-lg object-cover sm:h-[85px] sm:w-[85px]"
        />
      )}
      {accessory}
    </div>
  )
}

export function Separator() {
  return <hr className="my-1 border-[#4b4b53]" />
}

export function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-2">{children}</div>
}

export function Button({
  look = 'secondary',
  emoji,
  label,
  onClick,
  disabled,
  guide,
  href,
}: {
  look?: Look
  emoji?: string
  label: string
  onClick?: () => void
  disabled?: boolean
  guide?: string
  href?: string
}) {
  const className = cn(
    'inline-flex h-8 min-w-[60px] items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] border border-white/5 px-3 text-sm font-medium transition-colors duration-150 before:inset-x-0 before:-inset-y-[7px] disabled:cursor-not-allowed disabled:opacity-50 sm:px-4',
    TOUCH,
    LOOKS[look],
    FOCUS,
  )
  const content = (
    <>
      {emoji && <span aria-hidden="true">{emoji}</span>}
      {label}
      {look === 'link' && (
        <ExternalLink size={14} aria-hidden="true" className="opacity-80" />
      )}
    </>
  )
  if (href)
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        data-guide={guide}
        className={className}
      >
        {content}
      </a>
    )
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      data-guide={guide}
      className={className}
    >
      {content}
    </button>
  )
}

export function Reaction({
  emoji,
  count,
  mine,
  label,
  onClick,
  guide,
}: {
  emoji: string
  count: number
  mine?: boolean
  label?: string
  onClick?: () => void
  guide?: string
}) {
  return (
    <button
      type="button"
      data-guide={guide}
      onClick={onClick}
      aria-pressed={onClick ? Boolean(mine) : undefined}
      aria-label={label}
      disabled={!onClick}
      className={cn(
        'inline-flex h-7 items-center gap-1.5 rounded-lg border px-2 text-sm font-semibold transition-colors duration-150 before:inset-x-0 before:-inset-y-[9px] disabled:cursor-default',
        TOUCH,
        mine
          ? 'border-[#5865f2] bg-[#5865f2]/15 text-[#c9cdfb]'
          : 'border-[#434349] bg-[#37373d] text-[#b5bac1] enabled:hover:border-[#50515a] enabled:hover:bg-[#3f3f46]',
        FOCUS,
      )}
    >
      <span aria-hidden="true">{emoji}</span>
      <span className="tabular-nums">{count}</span>
    </button>
  )
}

export type Option = { value: string; label: string; emoji?: string }

export function RolePicker({
  placeholder,
  options,
  chosen,
  onPick,
}: {
  placeholder: string
  options: Option[]
  chosen: string[]
  onPick: (value: string) => void
}) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const shown = options.filter((option) => chosen.includes(option.value))

  useEffect(() => {
    if (!open) return
    const close = (event: MouseEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  const shut = () => {
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && open) shut()
  }

  return (
    <div ref={box} className="relative w-full max-w-[400px]" onKeyDown={onKey}>
      {open && (
        <ul
          role="listbox"
          aria-multiselectable="true"
          className={cn(
            'absolute bottom-full left-0 right-0 z-10 overflow-hidden rounded-t-lg border border-b-0 border-[#1e1f22] bg-[#2b2d31] shadow-[0_-6px_16px_rgba(0,0,0,0.28)]',
            styles.fade,
          )}
        >
          {options.map((option) => {
            const on = chosen.includes(option.value)
            return (
              <li key={option.value} role="presentation">
                <button
                  type="button"
                  role="option"
                  data-guide={on ? undefined : 'option'}
                  aria-selected={on}
                  onClick={() => {
                    onPick(option.value)
                    shut()
                  }}
                  className={cn(
                    'flex w-full items-center gap-2.5 px-3 py-2.5 text-left font-medium text-[#dbdee1] transition-colors duration-150 hover:bg-[#35373c]',
                    FOCUS,
                  )}
                >
                  {option.emoji && (
                    <span aria-hidden="true">{option.emoji}</span>
                  )}
                  <span className="flex-1">{option.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex h-5 w-5 items-center justify-center rounded border-2',
                      on ? 'border-[#5865f2] bg-[#5865f2]' : 'border-[#b5bac1]',
                    )}
                  >
                    {on && <Check size={14} strokeWidth={3} />}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
      <button
        ref={trigger}
        type="button"
        data-guide="picker"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className={cn(
          'flex h-10 w-full items-center justify-between gap-2 border border-[#1a1b1e] bg-[#1e1f22] pl-3 pr-2 text-left',
          open ? 'rounded-b-lg' : 'rounded-lg',
          FOCUS,
        )}
      >
        <span
          className={cn(
            'truncate',
            shown.length ? 'text-[#dbdee1]' : 'text-[#949ba4]',
          )}
        >
          {shown.length
            ? shown.map((option) => option.label).join(', ')
            : placeholder}
        </span>
        <ChevronDown
          size={20}
          aria-hidden="true"
          className={cn(
            'flex-none text-[#b5bac1] transition-transform duration-150',
            open && 'rotate-180',
          )}
        />
      </button>
    </div>
  )
}

export function Embed({
  color,
  author,
  title,
  thumbnail,
  fields,
  image,
  footer,
}: {
  color: string
  author?: { name: string; icon: string }
  title?: string
  thumbnail?: string
  fields?: { name: string; value: string }[]
  image?: { src: string; alt: string }
  footer?: string
}) {
  return (
    <div
      className="grid min-w-0 max-w-[520px] grid-cols-[minmax(0,1fr)_auto] gap-x-4 rounded border border-l-4 border-[#434349] bg-[#37373d] pb-4 pl-3 pr-4 pt-2 text-sm leading-snug"
      style={{ borderLeftColor: color }}
    >
      <div className="mt-2 flex min-w-0 flex-col gap-2">
        {author && (
          <p className="flex items-center gap-2 font-semibold text-[#f2f3f5]">
            <Image
              src={author.icon}
              alt=""
              width={24}
              height={24}
              className="rounded-full"
            />
            {author.name}
          </p>
        )}
        {title && (
          <p className="text-base font-semibold text-[#00a8fc]">{title}</p>
        )}
        {fields?.map((field) => (
          <div key={field.name}>
            <p className="font-semibold text-[#f2f3f5]">{field.name}</p>
            <p>{field.value}</p>
          </div>
        ))}
      </div>
      {thumbnail && (
        <Image
          src={thumbnail}
          alt=""
          width={80}
          height={80}
          className="mt-2 h-16 w-16 rounded object-cover sm:h-20 sm:w-20"
        />
      )}
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          width={640}
          height={360}
          sizes="(max-width: 640px) 80vw, 400px"
          className="col-span-2 mt-4 h-auto w-full max-w-[400px] rounded"
        />
      )}
      {footer && (
        <p className="col-span-2 mt-2 text-xs text-[#949ba4]">{footer}</p>
      )}
    </div>
  )
}

export function Typing({
  text,
  className = 'pl-11 sm:pl-14',
}: {
  text: string
  className?: string
}) {
  return (
    <Appear>
      <p
        className={cn(
          'flex items-center gap-2 text-sm text-[#b5bac1]',
          className,
        )}
      >
        <span className={styles.typing} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        {text}
      </p>
    </Appear>
  )
}

export function Composer({
  value,
  placeholder,
  onChange,
  onSend,
  sendLabel,
  locked,
  disabled,
}: {
  value: string
  placeholder: string
  onChange?: (value: string) => void
  onSend: () => void
  sendLabel: string
  locked?: boolean
  disabled?: boolean
}) {
  const ready = Boolean(value.trim()) && !disabled
  return (
    <form
      className="px-3 pb-3 sm:px-4 sm:pb-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (ready) onSend()
      }}
    >
      <div
        data-guide={locked ? undefined : 'type'}
        className="flex h-11 items-center gap-2 rounded-lg bg-[#383a40] pl-4 pr-1.5"
      >
        {locked ? (
          <span className="flex-1 truncate font-medium text-[#00a8fc]">
            {value}
          </span>
        ) : (
          <input
            value={value}
            onChange={(event) => onChange?.(event.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            maxLength={120}
            disabled={disabled}
            className="h-full min-w-0 flex-1 bg-transparent text-[#dbdee1] placeholder:text-[#80848e] focus:outline-none"
          />
        )}
        <button
          type="submit"
          data-guide="send"
          disabled={!ready}
          aria-label={sendLabel}
          className={cn(
            'flex h-8 w-8 flex-none items-center justify-center rounded-md transition-colors duration-150 before:-inset-1.5 disabled:opacity-40',
            TOUCH,
            ready
              ? 'bg-[#5865f2] text-white hover:bg-[#4752c4]'
              : 'text-[#b5bac1]',
            FOCUS,
          )}
        >
          <SendHorizontal size={18} aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}

export function Said({
  who,
  time,
  lines,
}: {
  who: Person
  time: string
  lines: string[]
}) {
  return (
    <Message who={who} time={time}>
      {lines.map((line, index) => (
        <p key={index} className="break-words">
          <Inline text={line} />
        </p>
      ))}
    </Message>
  )
}

export function Modal({
  title,
  label,
  description,
  placeholder,
  value,
  onChange,
  onSubmit,
  onCancel,
  submitLabel,
  cancelLabel,
}: {
  title: string
  label: string
  description: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  onCancel: () => void
  submitLabel: string
  cancelLabel: string
}) {
  const field = useRef<HTMLTextAreaElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const ready = Boolean(value.trim())

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    field.current?.focus({ preventScroll: true })
    return () => {
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') onCancel()
    if (event.key !== 'Tab' || !form.current) return
    const stops = Array.from(
      form.current.querySelectorAll<HTMLElement>(
        'textarea, button:not([disabled])',
      ),
    )
    const first = stops[0]
    const last = stops[stops.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <div
      className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 p-3"
      onKeyDown={onKey}
    >
      <motion.form
        ref={form}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        onSubmit={(event) => {
          event.preventDefault()
          if (ready) onSubmit()
        }}
        className="w-full max-w-[440px] overflow-hidden rounded-lg bg-[#313338] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 px-4 pb-2 pt-4">
          <p className="text-xl font-bold text-[#f2f3f5]">{title}</p>
          <button
            type="button"
            onClick={onCancel}
            aria-label={cancelLabel}
            className={cn(
              'flex h-8 w-8 flex-none items-center justify-center rounded-md text-[#b5bac1] before:-inset-1.5 hover:text-[#f2f3f5]',
              TOUCH,
              FOCUS,
            )}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="flex flex-col gap-2 px-4 pb-4">
          <label
            htmlFor="discord-modal-field"
            className="font-semibold text-[#f2f3f5]"
          >
            {label}
            <span className="text-[#f23f43]"> *</span>
          </label>
          <p className="text-sm text-[#b5bac1]">{description}</p>
          <textarea
            id="discord-modal-field"
            ref={field}
            data-guide="word"
            rows={3}
            value={value}
            maxLength={120}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
            className="resize-none rounded-lg border border-[#1e1f22] bg-[#1e1f22] p-3 text-[#dbdee1] placeholder:text-[#80848e] focus:border-[#00a8fc] focus:outline-none"
          />
        </div>
        <div className="flex justify-end gap-2 bg-[#2b2d31] p-4">
          <button
            type="button"
            onClick={onCancel}
            className={cn(
              'h-10 rounded-md px-4 text-sm font-medium text-[#f2f3f5] hover:underline',
              FOCUS,
            )}
          >
            {cancelLabel}
          </button>
          <button
            type="submit"
            data-guide="submit"
            disabled={!ready}
            className={cn(
              'h-10 rounded-md bg-[#5865f2] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#4752c4] disabled:cursor-not-allowed disabled:opacity-50',
              FOCUS,
            )}
          >
            {submitLabel}
          </button>
        </div>
      </motion.form>
    </div>
  )
}

export function Select({
  children,
  onClick,
}: {
  children: ReactNode
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex h-10 w-full max-w-[400px] items-center justify-between gap-2 rounded-lg border border-[#1a1b1e] bg-[#1e1f22] pl-3 pr-2 text-left text-[#dbdee1]',
        FOCUS,
      )}
    >
      <span className="truncate">{children}</span>
      <ChevronDown
        size={20}
        aria-hidden="true"
        className="flex-none text-[#b5bac1]"
      />
    </button>
  )
}

export function StepStrip({ step, count }: { step: number; count: number }) {
  const centres = Array.from(
    { length: count },
    (_, index) => 16 + (448 * index) / Math.max(count - 1, 1),
  )
  return (
    <svg viewBox="0 0 480 36" className="h-auto w-full" aria-hidden="true">
      {centres.slice(1).map((right, index) => (
        <rect
          key={right}
          x={centres[index] + 18}
          y={16.5}
          width={right - centres[index] - 36}
          height={3}
          rx={1.5}
          fill={index + 2 <= step ? KEIKO_BLUE : '#5c5e66'}
        />
      ))}
      {centres.map((centre, index) => {
        const number = index + 1
        if (number < step)
          return (
            <g key={centre}>
              <circle cx={centre} cy={18} r={12} fill={KEIKO_BLUE} />
              <path
                d={`M${centre - 5} 18.5 l3.5 3.5 l6.5 -7`}
                fill="none"
                stroke="white"
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )
        if (number === step)
          return (
            <g key={centre}>
              <circle
                cx={centre}
                cy={18}
                r={15}
                fill={KEIKO_BLUE}
                opacity={0.3}
              />
              <circle cx={centre} cy={18} r={12} fill={KEIKO_BLUE} />
              <text
                x={centre}
                y={22.5}
                textAnchor="middle"
                fontSize={13}
                fontWeight={700}
                fill="white"
              >
                {number}
              </text>
            </g>
          )
        return (
          <g key={centre}>
            <circle
              cx={centre}
              cy={18}
              r={11}
              fill="none"
              stroke="#6d6f78"
              strokeWidth={2}
            />
            <text
              x={centre}
              y={22.5}
              textAnchor="middle"
              fontSize={13}
              fontWeight={700}
              fill="#969aa3"
            >
              {number}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export type ServerRole = { name: string; color: string }

export function RoleChip({
  role,
  fresh,
}: {
  role: ServerRole
  fresh?: boolean
}) {
  return (
    <motion.span
      layout
      initial={fresh ? { opacity: 0, scale: 0.6 } : false}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6 }}
      transition={SPRING}
      className="relative inline-flex h-6 items-center gap-1.5 rounded-[4px] bg-[#3a3c42] px-1.5 text-xs font-medium text-[#dbdee1]"
    >
      {fresh && (
        <span
          aria-hidden="true"
          className={cn('absolute -inset-1 rounded-md', styles.landed)}
          style={{
            boxShadow: `0 0 0 2px ${role.color}, 0 0 16px 2px ${role.color}`,
          }}
        />
      )}
      <span
        aria-hidden="true"
        className="h-3 w-3 rounded-full"
        style={{ backgroundColor: role.color }}
      />
      {role.name}
    </motion.span>
  )
}

export function Profile({
  person,
  handle,
  banner,
  rows,
  rolesLabel,
  roles,
  fresh,
}: {
  person: Person
  handle: string
  banner: string
  rows: { label: string; value: string }[]
  rolesLabel: string
  roles: ServerRole[]
  fresh?: string | null
}) {
  return (
    <div className="w-full max-w-[300px] overflow-hidden rounded-lg border border-[#3f4147] bg-[#232428] shadow-xl">
      <div className="h-[60px]" style={{ backgroundColor: banner }} />
      <div className="relative px-4 pb-4 pt-12">
        <Image
          src={person.avatar}
          alt=""
          width={80}
          height={80}
          className="absolute -top-10 left-4 h-20 w-20 rounded-full border-[6px] border-[#232428] bg-[#232428]"
        />
        <p className="text-xl font-bold leading-tight text-[#f2f3f5]">
          {person.name}
        </p>
        <p className="text-sm text-[#b5bac1]">{handle}</p>
        <div className="mt-3 flex flex-col gap-3 rounded-lg bg-[#2b2d31] p-3">
          {rows.map((row) => (
            <div key={row.label} className="flex flex-col gap-0.5">
              <p className="text-xs font-bold text-[#f2f3f5]">{row.label}</p>
              <p className="text-sm tabular-nums">{row.value}</p>
            </div>
          ))}
          <div className="flex flex-col gap-1.5">
            <p className="text-xs font-bold text-[#f2f3f5]">{rolesLabel}</p>
            <div className="flex flex-wrap gap-1">
              <AnimatePresence initial={false}>
                {roles.map((role) => (
                  <RoleChip
                    key={role.name}
                    role={role}
                    fresh={role.name === fresh}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
