'use client'

import { cn } from '@/lib/utils'
import { CornerDownRight, Hash, Trash2 } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState } from 'react'
import {
  Appear,
  Button,
  Card,
  DISCORD_FONT,
  Markdown,
  Message,
  Row,
  Section,
  Select,
  Separator,
  TOUCH,
  Typing,
  useFollow,
} from '@/components/discord/discord'
import { useSay } from './say'
import styles from './release.module.css'

type Command = {
  command: string
  answer: string
  hint: string
  alt: string
}

type Block =
  | { kind: 'section' | 'text'; text: string }
  | { kind: 'media'; picture: string; size: [number, number]; alt: string }
  | { kind: 'separator' }

type Reply = {
  ephemeral?: boolean
  blocks: Block[]
  buttons?: { emoji: string; label: string; href?: string }[]
  select?: string
}

export type TryChatProps = {
  copy: {
    channel: string
    used: string
    typing: string
    empty: string
    clear: string
    pick: string
    commands: Command[]
    time: string
    replies: Record<string, Reply>
  }
  names: { keiko: string; ephemeral: string; dismiss: string }
  lang: string
}

type Turn = {
  id: number
  command: Command
  answered: boolean
}

const TYPING_MS = 1400
const KEPT_TURNS = 6
const HISTORY = ['ping', 'invite']

function Answer({
  reply,
  time,
  names,
  lang,
  onLoad,
}: {
  reply: Reply
  time: string
  names: TryChatProps['names']
  lang: string
  onLoad: () => void
}) {
  const keiko = {
    name: names.keiko,
    avatar: '/release-v1/demos/keiko.png',
    bot: true,
  }
  const block = (part: Block, index: number) => {
    if (part.kind === 'separator') return <Separator key={index} />
    if (part.kind === 'media') {
      const [width, height] = part.size
      return (
        <Image
          key={index}
          src={`/release-v1/try/${part.picture}.${lang}.webp`}
          alt={part.alt}
          width={width}
          height={height}
          sizes="(max-width: 640px) 75vw, 520px"
          onLoad={onLoad}
          className="h-auto w-full rounded-lg"
        />
      )
    }
    if (part.kind === 'section')
      return (
        <Section key={index} thumbnail="/release-v1/demos/keiko-card.png">
          <Markdown text={part.text} />
        </Section>
      )
    return <Markdown key={index} text={part.text} />
  }

  return (
    <div
      className={cn(
        'w-full text-[15px] font-normal leading-[1.375] text-[#dbdee1] antialiased sm:text-base',
        DISCORD_FONT,
      )}
    >
      <Message
        who={keiko}
        time={time}
        ephemeral={
          reply.ephemeral
            ? { text: names.ephemeral, dismiss: names.dismiss }
            : undefined
        }
        after={
          <>
            {reply.buttons && (
              <Row>
                {reply.buttons.map((button) => (
                  <Button
                    key={button.label}
                    look={button.href ? 'link' : 'secondary'}
                    emoji={button.emoji}
                    label={button.label}
                    href={button.href}
                  />
                ))}
              </Row>
            )}
            {reply.select && <Select>{reply.select}</Select>}
          </>
        }
      >
        <Card>{reply.blocks.map(block)}</Card>
      </Message>
    </div>
  )
}

export default function TryChat({ copy, names, lang }: TryChatProps) {
  const [turns, setTurns] = useState<Turn[]>(() =>
    HISTORY.map((answer, index) => ({
      id: index,
      command: copy.commands.find((command) => command.answer === answer)!,
      answered: true,
    })),
  )
  const counter = useRef(HISTORY.length)
  const log = useRef<HTMLDivElement>(null)
  const say = useSay()
  const follow = useFollow(
    log,
    turns.map((turn) => `${turn.id}${turn.answered}`).join(),
  )
  const scrollDown = () => follow()

  const ask = (command: Command) => {
    const id = ++counter.current
    setTurns((current) =>
      [...current, { id, command, answered: false }].slice(-KEPT_TURNS),
    )
    window.setTimeout(() => {
      setTurns((current) =>
        current.map((turn) =>
          turn.id === id ? { ...turn, answered: true } : turn,
        ),
      )
    }, TYPING_MS)
  }

  const waiting = turns.some((turn) => !turn.answered)
  const latest = turns[turns.length - 1]

  return (
    <div className="overflow-hidden rounded-2xl bg-[#2E2E33] text-[#dbdee1] shadow-xl">
      <div className="flex items-center justify-between border-b border-black/30 px-4 py-3">
        <span className="flex items-center gap-1 font-semibold text-white">
          <Hash size={18} className="text-[#80848e]" aria-hidden="true" />
          {copy.channel}
        </span>
        <button
          type="button"
          onClick={() => setTurns([])}
          disabled={!turns.length}
          className={cn(
            'flex items-center gap-2 rounded-md px-2 py-1 text-sm text-[#b5bac1] before:-inset-y-2 before:inset-x-0 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-40',
            TOUCH,
          )}
        >
          <Trash2 size={16} aria-hidden="true" />
          {copy.clear}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {latest?.answered ? latest.command.alt : ''}
      </p>
      <div
        ref={log}
        className="flex h-[480px] flex-col gap-5 overflow-y-auto p-4 sm:h-[680px]"
      >
        {!turns.length && (
          <p className="m-auto max-w-xs text-center text-[#b5bac1]">
            {say(copy.empty)}
          </p>
        )}
        {turns.map((turn) => (
          <Appear key={turn.id} className="flex flex-col gap-1">
            <p className="flex items-center gap-1 pl-4 text-sm text-[#b5bac1]">
              <CornerDownRight size={14} aria-hidden="true" />
              {copy.used}
              <span className="font-semibold text-[#c9cdfb]">
                {turn.command.command}
              </span>
            </p>
            {turn.answered ? (
              <Answer
                reply={copy.replies[turn.command.answer]}
                time={copy.time}
                names={names}
                lang={lang}
                onLoad={scrollDown}
              />
            ) : (
              <Typing text={copy.typing} className="pl-4" />
            )}
          </Appear>
        ))}
      </div>
      <div className="border-t border-black/30 p-3">
        <p className="px-1 pb-2 text-xs font-semibold text-[#b5bac1]">
          {copy.pick}
        </p>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {copy.commands.map((command) => (
            <button
              key={command.command}
              type="button"
              onClick={() => ask(command)}
              disabled={waiting}
              className={cn(
                'flex flex-col items-start rounded-lg bg-[#383a40] px-3 py-2 text-left hover:bg-[#404249] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5865F2] disabled:opacity-60',
                styles.lift,
              )}
            >
              <span className="font-semibold text-white">
                {command.command}
              </span>
              <span className="text-xs text-[#b5bac1]">{command.hint}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
