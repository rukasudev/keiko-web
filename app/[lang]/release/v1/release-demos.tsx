'use client'

import dudaLive from '@/components/discord/duda-live.svg'
import { RichText } from '@/components/rich-text'
import { Dictionary } from '@/dictionaries'
import { cn } from '@/lib/utils'
import {
  AtSign,
  BarChart3,
  Check,
  Eye,
  Flag,
  List,
  MessageCircleHeart,
  MoonStar,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react'
import Image from 'next/image'
import { ReactNode, useEffect, useRef, useState } from 'react'
import {
  Button,
  Card,
  Inline,
  Channel,
  Composer,
  DISCORD_FONT,
  Embed,
  Markdown,
  Message,
  Modal,
  Person,
  Profile,
  Reaction,
  RolePicker,
  Row,
  Said,
  Section,
  Select,
  Separator,
  ServerRole,
  StepStrip,
  Swap,
  TOUCH,
  Typing,
  useFollow,
} from '@/components/discord/discord'
import { pop } from '@/components/motion/confetti'
import { Guide, GuideState, Hint, useSteps } from './guide'
import { useSay } from './say'

export type DemoId =
  | 'screen_share'
  | 'levels'
  | 'youtube_live'
  | 'kick'
  | 'reaction_roles'
  | 'tenure_roles'
  | 'block_words'
  | 'more'

type Entry = { id: number; who: string; lines: string[] }
type Role = { name: string; emoji: string; color: string }
type Rung = { at: number; role: string; color: string }
type Sent = { id: number; text: string; state: 'sending' | 'sent' | 'blocked' }

const LOG_HEIGHT =
  'min-h-[200px] max-h-[420px] sm:max-h-[540px] lg:h-[540px] lg:min-h-0'
const TALL_LOG = 'h-[520px] sm:h-[640px]'
const WAIT = {
  reply: 1100,
  edit: 700,
  sending: 600,
  endHint: 3500,
  read: 1000,
  typed: 500,
}
const PLATFORMS = {
  youtube_live: { color: '#FF0033', ink: 'text-white', icon: 'youtube' },
  kick: { color: '#53FC18', ink: 'text-black', icon: 'kick' },
}
const MORE_ICONS = [Flag, Eye, AtSign, BarChart3, List, MessageCircleHeart]

const picture = (name: string) => `/release-v1/demos/${name}.png`
const later = (hint: Hint, wait: number, key?: string): Hint =>
  hint && { ...hint, wait, key }
const fill = (text: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (result, [key, value]) => result.split(`$${key}`).join(String(value)),
    text,
  )

function useLater() {
  const timers = useRef<number[]>([])
  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((timer) => window.clearTimeout(timer))
  }, [])
  const cancel = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    timers.current.length = 0
  }
  const after = (run: () => void, ms: number) => {
    timers.current.push(window.setTimeout(run, ms))
  }
  return { after, cancel }
}

function lasted(seconds: number) {
  const parts = [
    [Math.floor(seconds / 86400), 'd'],
    [Math.floor(seconds / 3600) % 24, 'h'],
    [Math.floor(seconds / 60) % 60, 'm'],
  ]
    .filter(([amount]) => amount)
    .map(([amount, unit]) => `${amount}${unit}`)
  if (seconds % 60 || !parts.length) parts.push(`${seconds % 60}s`)
  return parts.join(' ')
}

function cast(copy: Dictionary) {
  const people: Record<string, Person> = {
    keiko: { name: copy.people.keiko, avatar: picture('keiko'), bot: true },
    bia: { name: copy.people.bia, avatar: picture('bia') },
    caio: { name: copy.people.caio, avatar: picture('caio') },
    rafa: { name: copy.people.rafa, avatar: picture('rafa') },
  }
  return {
    people,
    ephemeral: { text: copy.ephemeral, dismiss: copy.dismiss },
    used: (command: string) => ({ who: people.bia, verb: copy.used, command }),
  }
}

function Frame({
  controls,
  hint,
  note,
  guide = null,
  children,
}: {
  controls?: ReactNode
  hint: string
  note?: string
  guide?: Hint
  children: ReactNode
}) {
  const root = useRef<HTMLDivElement>(null)
  const say = useSay()
  const [state, setState] = useState<GuideState>({
    shown: null,
    waiting: false,
  })
  const said = guide && { ...guide, label: say(guide.label) }
  return (
    <div ref={root} className="relative flex flex-col gap-3">
      {controls && (
        <div className="flex min-h-10 flex-wrap items-center gap-2">
          {controls}
        </div>
      )}
      {children}
      <p className="min-h-6 text-sm text-muted-foreground" aria-live="polite">
        <RichText
          text={say((state.shown || state.waiting) && note ? note : hint)}
        />
      </p>
      <Guide hint={said} root={root} onState={setState} />
    </div>
  )
}

function ScreenShare({ copy }: { copy: Dictionary }) {
  const demo = copy.screenShare
  const { people, ephemeral, used } = cast(copy)
  const [step, setStep] = useState<
    'idle' | 'typing' | 'draft' | 'starting' | 'live'
  >('idle')
  const [note, setNote] = useState('')
  const log = useRef<HTMLDivElement>(null)
  const { after, cancel } = useLater()
  const steps = useSteps('screen_share')
  useFollow(log, step)

  const live = step === 'live'
  const card = live ? demo.live : demo.draft
  const elsewhere = () => setNote(demo.elsewhere)
  const send = () => {
    steps.did('send')
    setStep('typing')
    after(() => setStep('draft'), WAIT.reply)
  }
  const start = () => {
    steps.did('start')
    setStep('starting')
    setNote('')
    after(() => setStep('live'), WAIT.reply)
  }
  const guides: Record<typeof step, Hint> = {
    idle: steps.hint('send', demo.guides.send),
    typing: null,
    draft: later(steps.hint('start', demo.guides.start), WAIT.read),
    starting: null,
    live: later(steps.hint('enter', demo.guides.enter), WAIT.read),
  }

  return (
    <Frame
      hint={note || demo.hints[step]}
      note={note ? undefined : demo.notes[step]}
      guide={guides[step]}
    >
      <Channel
        name={copy.channel}
        logRef={log}
        className={LOG_HEIGHT}
        action={{
          label: copy.reset,
          onClick: () => {
            cancel()
            setStep('idle')
            setNote('')
          },
          disabled: step === 'idle',
        }}
        composer={
          <Composer
            value={step === 'idle' ? demo.command : ''}
            placeholder={copy.placeholder}
            onSend={send}
            sendLabel={copy.send}
            locked
            disabled={step !== 'idle'}
          />
        }
      >
        <Said who={people.caio} time={demo.times[0]} lines={[demo.chat]} />
        {step === 'typing' && <Typing text={copy.typing} />}
        {step !== 'idle' && step !== 'typing' && (
          <Message
            who={people.keiko}
            time={demo.times[1]}
            used={used(demo.command)}
            ephemeral={ephemeral}
            after={
              <Swap id={live ? 'live' : 'draft'}>
                <div className="flex flex-col gap-2">
                  <Row>
                    {live ? (
                      <Button
                        look="link"
                        emoji="🎬"
                        label={card.go}
                        onClick={elsewhere}
                      />
                    ) : (
                      <Button
                        look="primary"
                        emoji="📡"
                        label={card.start}
                        guide="start"
                        disabled={step === 'starting'}
                        onClick={start}
                      />
                    )}
                    {live && (
                      <Button
                        emoji="🔗"
                        label={card.copy}
                        onClick={elsewhere}
                      />
                    )}
                    <Button
                      emoji="📜"
                      label={card.history}
                      onClick={elsewhere}
                    />
                  </Row>
                  {live && (
                    <Row>
                      <Button
                        look="danger"
                        emoji="🛑"
                        label={card.end}
                        onClick={elsewhere}
                      />
                    </Row>
                  )}
                </div>
              </Swap>
            }
          >
            <Swap id={live ? 'live' : 'draft'}>
              <Card>
                <Section thumbnail={picture('keiko-card')}>
                  <Markdown
                    text={`## ${card.title}\n${card.text}\n-# ${demo.room}`}
                  />
                </Section>
                <Separator />
                <Section
                  accessory={
                    <Button emoji="✏️" label={demo.edit} onClick={elsewhere} />
                  }
                >
                  <Markdown text={demo.settings} />
                </Section>
                {live && (
                  <>
                    <Separator />
                    <Markdown text={demo.live.rows} />
                  </>
                )}
                <Separator />
                <Markdown text={`-# ${copy.footer}`} />
              </Card>
            </Swap>
          </Message>
        )}
        {step === 'starting' && <Typing text={copy.typing} />}
        {live && (
          <Message
            who={people.keiko}
            time={demo.times[1]}
            after={
              <Row>
                <Button
                  look="link"
                  emoji="👀"
                  label={demo.invite.enter}
                  guide="enter"
                  onClick={() => {
                    steps.finish()
                    setNote(demo.enter)
                  }}
                />
                <Button
                  emoji="🔗"
                  label={demo.invite.copy}
                  onClick={elsewhere}
                />
              </Row>
            }
          >
            <Card>
              <Section thumbnail={picture('bia-thumb')}>
                <Markdown
                  text={`## ${demo.invite.title}\n${demo.invite.text}`}
                />
              </Section>
              <Separator />
              <Markdown text={demo.invite.people} />
              <Separator />
              <Markdown text={`-# ${demo.invite.expires}`} />
            </Card>
          </Message>
        )}
      </Channel>
    </Frame>
  )
}

function Levels({ copy, lang }: { copy: Dictionary; lang: string }) {
  const demo = copy.levels
  const { people } = cast(copy)
  const start: Entry[] = [{ id: 0, who: 'caio', lines: demo.chat }]
  const [entries, setEntries] = useState<Entry[]>(start)
  const [draft, setDraft] = useState('')
  const [phase, setPhase] = useState<'idle' | 'typing' | 'up'>('idle')
  const [cheered, setCheered] = useState(false)
  const counter = useRef(1)
  const log = useRef<HTMLDivElement>(null)
  const reactions = useRef<HTMLDivElement>(null)
  const { after, cancel } = useLater()
  const steps = useSteps('levels')
  const lines = entries.reduce((total, entry) => total + entry.lines.length, 0)
  useFollow(log, `${lines}-${phase}`)

  const send = () => {
    const text = draft.trim()
    steps.did('send')
    setDraft('')
    setEntries((current) => {
      const last = current[current.length - 1]
      if (last.who === 'bia')
        return [
          ...current.slice(0, -1),
          { ...last, lines: [...last.lines, text] },
        ]
      return [...current, { id: counter.current++, who: 'bia', lines: [text] }]
    })
    if (phase !== 'idle') return
    setPhase('typing')
    after(() => {
      setEntries((current) => [
        ...current,
        { id: counter.current++, who: 'keiko', lines: [] },
      ])
      setPhase('up')
    }, WAIT.reply)
  }
  const type = (value: string) => {
    setDraft(value)
    if (value.trim()) steps.did('type')
  }
  const guide: Hint =
    phase === 'idle'
      ? draft.trim()
        ? later(steps.hint('send', demo.guides.send), WAIT.typed, draft)
        : steps.hint('type', demo.guides.type)
      : phase === 'up' && !cheered
        ? later(steps.hint('cheer', demo.guides.cheer), WAIT.read)
        : null

  return (
    <Frame
      hint={
        phase !== 'up'
          ? demo.hints.idle
          : cheered
            ? demo.notes.up
            : demo.hints.up
      }
      note={phase === 'up' ? demo.notes.up : demo.notes.idle}
      guide={guide}
    >
      <Channel
        name={copy.channel}
        logRef={log}
        className={LOG_HEIGHT}
        action={{
          label: copy.reset,
          onClick: () => {
            cancel()
            setEntries(start)
            setPhase('idle')
            setCheered(false)
            setDraft('')
          },
          disabled: entries.length === 1,
        }}
        composer={
          <Composer
            value={draft}
            placeholder={copy.placeholder}
            onChange={type}
            onSend={send}
            sendLabel={copy.send}
            disabled={phase === 'typing'}
          />
        }
      >
        {entries.map((entry, index) =>
          entry.who === 'keiko' ? (
            <Message
              key={entry.id}
              who={people.keiko}
              time={demo.times[1]}
              after={
                <div ref={reactions} className="relative flex gap-1">
                  <Reaction
                    emoji="🔥"
                    count={cheered ? 2 : 1}
                    mine={cheered}
                    label={demo.cheer}
                    guide="cheer"
                    onClick={() => {
                      steps.finish()
                      if (!cheered) pop(reactions.current)
                      setCheered(!cheered)
                    }}
                  />
                </div>
              }
            >
              <Card>
                <Markdown text={`## ${demo.title}\n${demo.text}`} />
                <Image
                  src={`/release-v1/demos/level-up.${lang}.jpg`}
                  alt={demo.alt}
                  width={720}
                  height={470}
                  sizes="(max-width: 640px) 90vw, 528px"
                  className="h-auto w-full rounded-lg"
                />
                <Separator />
                <Markdown text={`-# ${demo.footer}`} />
              </Card>
            </Message>
          ) : (
            <Said
              key={entry.id}
              who={people[entry.who]}
              time={demo.times[index === 0 ? 0 : 1]}
              lines={entry.lines}
            />
          ),
        )}
        {phase === 'typing' && <Typing text={copy.typing} />}
      </Channel>
    </Frame>
  )
}

function Live({
  copy,
  lang,
  platform,
}: {
  copy: Dictionary
  lang: string
  platform: 'youtube_live' | 'kick'
}) {
  const demo = platform === 'kick' ? copy.kick : copy.youtube
  const look = PLATFORMS[platform]
  const { people } = cast(copy)
  const [status, setStatus] = useState<
    'idle' | 'starting' | 'live' | 'ending' | 'ended'
  >('idle')
  const [started, setStarted] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [run, setRun] = useState(0)
  const [nudge, setNudge] = useState(false)
  const log = useRef<HTMLDivElement>(null)
  const { after, cancel } = useLater()
  const steps = useSteps(platform)
  useFollow(log, `${status}-${run}`)

  useEffect(() => {
    if (status !== 'live' && status !== 'ending') return
    const timer = window.setInterval(
      () => setSeconds(Math.floor((Date.now() - started) / 1000)),
      1000,
    )
    return () => window.clearInterval(timer)
  }, [status, started])

  const begin = () => {
    steps.did('start')
    setStarted(Date.now())
    setSeconds(0)
    setRun((current) => current + 1)
    setNudge(false)
    setStatus('starting')
    after(() => setStatus('live'), WAIT.reply)
    after(() => setNudge(true), WAIT.reply + WAIT.endHint)
  }
  const end = () => {
    steps.finish()
    setSeconds(Math.floor((Date.now() - started) / 1000))
    setStatus('ending')
    after(() => setStatus('ended'), WAIT.edit)
  }
  const shown = status === 'live' || status === 'ending' || status === 'ended'
  const stamp = demo.stamp ? ` • ${demo.stamp}` : ''
  const footer =
    status === 'ended'
      ? fill(demo.offline, { duration: lasted(seconds) }) + stamp
      : demo.online + stamp
  const onAir = status === 'live' || status === 'ending'
  const said =
    status === 'starting' ? 'idle' : status === 'ending' ? 'live' : status
  const guide: Hint =
    status === 'idle'
      ? steps.hint('start', demo.guides.start)
      : status === 'live' && nudge
        ? steps.hint('end', demo.guides.end, 'start')
        : null

  return (
    <Frame
      hint={demo.hints[said]}
      note={demo.notes[said]}
      guide={guide}
      controls={
        <>
          <button
            type="button"
            data-guide="start"
            onClick={onAir ? end : begin}
            disabled={status === 'starting' || status === 'ending'}
            className={cn(
              'inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue focus-visible:ring-offset-2 disabled:opacity-60',
              onAir ? 'bg-foreground text-background' : look.ink,
            )}
            style={onAir ? undefined : { backgroundColor: look.color }}
          >
            {onAir ? demo.end : status === 'ended' ? demo.again : demo.start}
          </button>
          {onAir && (
            <span className="text-sm tabular-nums text-muted-foreground">
              {fill(demo.liveFor, { time: lasted(seconds) })}
            </span>
          )}
        </>
      }
    >
      <Channel
        name={copy.channel}
        logRef={log}
        className={LOG_HEIGHT}
        action={{
          label: copy.reset,
          onClick: () => {
            cancel()
            setNudge(false)
            setStatus('idle')
          },
          disabled: status === 'idle',
        }}
      >
        <Said who={people.caio} time={demo.times[0]} lines={[demo.chat]} />
        {status === 'starting' && <Typing text={copy.typing} />}
        {shown && (
          <Message
            key={run}
            who={people.keiko}
            time={demo.times[1]}
            after={
              onAir && (
                <Row>
                  <Button look="link" label={demo.watch} />
                </Row>
              )
            }
          >
            <Markdown text={demo.content} />
            <Swap id={status === 'ended' ? 'ended' : 'live'}>
              <Embed
                color={look.color}
                author={{ name: demo.author, icon: picture(look.icon) }}
                title={demo.title}
                thumbnail={picture(
                  platform === 'kick' ? 'luna-thumb' : 'duda-thumb',
                )}
                fields={demo.fields}
                image={{
                  src:
                    platform === 'kick'
                      ? `/release-v1/demos/kick-live.${lang}.jpg`
                      : dudaLive.src,
                  alt: demo.alt,
                }}
                footer={footer}
              />
            </Swap>
          </Message>
        )}
      </Channel>
    </Frame>
  )
}

function ReactionRoles({ copy }: { copy: Dictionary }) {
  const demo = copy.reactionRoles
  const { people, ephemeral } = cast(copy)
  const roles: Role[] = demo.roles
  const [kind, setKind] = useState<'select' | 'reactions'>('select')
  const [held, setHeld] = useState<string[]>([])
  const [worn, setWorn] = useState<string[]>([])
  const [fresh, setFresh] = useState<string | null>(null)
  const [reply, setReply] = useState<string | null>(null)
  const [thinking, setThinking] = useState(false)
  const [round, setRound] = useState(0)
  const log = useRef<HTMLDivElement>(null)
  const { after, cancel } = useLater()
  const steps = useSteps('reaction_roles')
  useFollow(log, `${kind}-${reply === null}-${thinking}`)

  const restart = (next: typeof kind) => {
    cancel()
    setKind(next)
    setHeld([])
    setWorn([])
    setFresh(null)
    setReply(null)
    setThinking(false)
  }
  const ordered = (names: string[]) =>
    roles.map((role) => role.name).filter((name) => names.includes(name))
  const mentions = (names: string[]) =>
    names.map((name) => `<@&${name}>`).join(', ')
  const open = () => {
    if (reply !== null || thinking) return
    steps.did('pick')
    setThinking(true)
    after(() => {
      setThinking(false)
      setReply(demo.open)
    }, WAIT.reply)
  }
  const pick = (name: string) => {
    steps.did('choose')
    const next = held.includes(name)
      ? held.filter((role) => role !== name)
      : [...held, name]
    const given = ordered(next.filter((role) => !held.includes(role)))
    const holds = ordered(next)
    const lines = given.length
      ? [fill(demo.given, { roles: mentions(given) })]
      : []
    lines.push(
      holds.length ? fill(demo.holds, { roles: mentions(holds) }) : demo.none,
    )
    setHeld(next)
    after(() => {
      setReply(lines.join('\n'))
      setRound((current) => current + 1)
    }, WAIT.edit)
  }
  const toggle = (name: string) => {
    steps.did('react')
    const adding = !held.includes(name)
    setHeld((current) =>
      adding ? [...current, name] : current.filter((role) => role !== name),
    )
    after(() => {
      setWorn((current) =>
        adding ? [...current, name] : current.filter((role) => role !== name),
      )
      setFresh(adding ? name : null)
    }, WAIT.edit)
  }
  const legend = roles
    .map((role) => `${role.emoji} <@&${role.name}>`)
    .join('\n')
  const profileRoles: ServerRole[] = [
    demo.profile.base,
    ...roles
      .filter((role) => worn.includes(role.name))
      .map((role) => ({ name: role.name, color: role.color })),
  ]
  const hint =
    kind === 'reactions'
      ? worn.length
        ? demo.hints.landed
        : demo.hints.reactions
      : held.length
        ? fill(demo.yours, {
            roles: ordered(held)
              .map((name) => `@${name}`)
              .join(', '),
          })
        : demo.hints.select
  const guide: Hint =
    kind === 'reactions'
      ? held.length
        ? null
        : steps.hint('react', demo.guides.react, 'reaction')
      : reply === null
        ? thinking
          ? null
          : steps.hint('pick', demo.guides.pick)
        : held.length
          ? null
          : steps.hint('choose', demo.guides.choose, 'option|picker')

  return (
    <Frame
      hint={hint}
      note={
        kind === 'reactions'
          ? worn.length
            ? undefined
            : demo.notes.reactions
          : held.length
            ? undefined
            : demo.notes.select
      }
      guide={guide}
      controls={
        <label className="flex items-center gap-3 text-sm font-medium">
          {demo.kindLabel}
          <select
            value={kind}
            onChange={(event) => restart(event.target.value as typeof kind)}
            className="h-10 rounded-full border bg-background px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue"
          >
            <option value="select">{demo.kinds.select}</option>
            <option value="reactions">{demo.kinds.reactions}</option>
          </select>
        </label>
      }
    >
      <Channel
        name={copy.channel}
        logRef={log}
        className={TALL_LOG}
        top={kind === 'reactions'}
        action={{
          label: copy.reset,
          onClick: () => restart(kind),
          disabled: !held.length && reply === null,
        }}
      >
        <Message
          key={kind}
          who={people.keiko}
          time={demo.times[0]}
          after={
            kind === 'select' ? (
              <Row>
                <Button label={demo.pick} guide="pick" onClick={open} />
              </Row>
            ) : (
              <div className="flex flex-wrap gap-1">
                {roles.map((role, index) => {
                  const mine = held.includes(role.name)
                  return (
                    <Reaction
                      key={role.name}
                      emoji={role.emoji}
                      count={mine ? 2 : 1}
                      mine={mine}
                      label={role.name}
                      guide={index === 0 ? 'reaction' : undefined}
                      onClick={() => toggle(role.name)}
                    />
                  )
                })}
              </div>
            )
          }
        >
          <Card>
            <Section thumbnail={picture('server')}>
              <Markdown
                text={`## ${demo.title}\n${kind === 'select' ? demo.selectText : demo.reactionsText}`}
              />
            </Section>
            {kind === 'reactions' && (
              <Markdown text={`${legend}\n-# ${demo.reactionsHow}`} />
            )}
          </Card>
        </Message>
        {thinking && <Typing text={copy.typing} />}
        {kind === 'select' && reply !== null && (
          <Message
            who={people.keiko}
            time={demo.times[1]}
            ephemeral={{ ...ephemeral, onDismiss: () => setReply(null) }}
          >
            <Swap id={String(round)}>
              <Markdown text={reply} />
            </Swap>
            <RolePicker
              placeholder={demo.placeholder}
              options={roles.map((role) => ({
                value: role.name,
                label: role.name,
              }))}
              chosen={held}
              onPick={pick}
            />
          </Message>
        )}
        {kind === 'reactions' && (
          <div className="flex flex-col items-start gap-2 pl-11 sm:pl-14">
            <p className="text-xs text-[#949ba4]">{demo.profile.caption}</p>
            <Profile
              person={people.bia}
              handle={demo.profile.handle}
              banner="#f4a3c0"
              rows={[{ label: demo.profile.since, value: demo.profile.date }]}
              rolesLabel={demo.profile.roles}
              roles={profileRoles}
              fresh={fresh}
            />
          </div>
        )}
      </Channel>
    </Frame>
  )
}

function TenureRoles({ copy }: { copy: Dictionary }) {
  const demo = copy.tenure
  const { people } = cast(copy)
  const steps: string[] = demo.steps
  const rungs: Rung[] = demo.rungs
  const [time, setTime] = useState(0)
  const [stack, setStack] = useState(false)
  const [moved, setMoved] = useState(false)
  const guides = useSteps('tenure_roles')
  const reached = rungs.filter((rung) => rung.at <= time)
  const top = reached[reached.length - 1]
  const kept = stack ? reached : top ? [top] : []
  const taken = stack ? [] : reached.slice(0, -1)
  const roles: ServerRole[] = [
    demo.base,
    ...kept.map((rung) => ({ name: rung.role, color: rung.color })),
  ]
  const night = top
    ? fill(taken.length ? demo.night.swap : demo.night.give, {
        role: `<@&${top.role}>`,
        old: `<@&${taken[taken.length - 1]?.role}>`,
      })
    : demo.night.none

  return (
    <Frame
      hint={moved ? demo.hints.moved : demo.hints.idle}
      note={moved ? undefined : demo.notes.idle}
      guide={guides.hint('slider', demo.guide)}
      controls={
        <div className="flex w-full flex-col gap-2">
          <label
            htmlFor="tenure-time"
            className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-medium"
          >
            {demo.timeLabel}
            <span className="text-base font-semibold tabular-nums text-keiko-blue">
              {steps[time]}
            </span>
          </label>
          <div className="relative pb-6">
            <span
              data-guide="slider"
              aria-hidden="true"
              className="pointer-events-none absolute top-5 h-6 w-6 -translate-y-1/2 rounded-full"
              style={{
                left: `calc(${(time / (steps.length - 1)) * 100}% - ${(time / (steps.length - 1)) * 16 + 4}px)`,
              }}
            />
            <input
              id="tenure-time"
              type="range"
              min={0}
              max={steps.length - 1}
              step={1}
              value={time}
              aria-valuetext={steps[time]}
              onChange={(event) => {
                guides.finish()
                setTime(Number(event.target.value))
                setMoved(true)
              }}
              className="h-10 w-full cursor-pointer accent-keiko-blue"
            />
            <div
              className="absolute inset-x-[10px] bottom-0 h-5"
              aria-hidden="true"
            >
              {rungs.map((rung) => (
                <span
                  key={rung.role}
                  className="absolute flex -translate-x-1/2 items-center gap-1 whitespace-nowrap text-xs text-muted-foreground"
                  style={{ left: `${(rung.at / (steps.length - 1)) * 100}%` }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: rung.color }}
                  />
                  {steps[rung.at]}
                </span>
              ))}
            </div>
          </div>
        </div>
      }
    >
      <div
        data-stage
        className={cn(
          'overflow-hidden rounded-2xl bg-[#2e2e33] text-[15px] leading-[1.375] text-[#dbdee1] antialiased shadow-xl sm:text-base',
          DISCORD_FONT,
        )}
      >
        <div className="flex min-h-12 items-center justify-between gap-3 border-b border-black/30 px-4 py-2 sm:py-0">
          <span className="flex items-center gap-2 font-semibold text-white">
            <Image
              src={picture('server')}
              alt=""
              width={24}
              height={24}
              className="rounded-md"
            />
            {demo.server}
          </span>
          <div
            role="group"
            aria-labelledby="tenure-stack"
            className="flex flex-col items-end gap-1.5 text-xs text-[#b5bac1] sm:flex-row sm:items-center sm:gap-2"
          >
            <span id="tenure-stack" className="text-right">
              {demo.stackLabel}
            </span>
            <span className="flex gap-2">
              {[false, true].map((value) => (
                <button
                  key={String(value)}
                  type="button"
                  aria-pressed={stack === value}
                  onClick={() => setStack(value)}
                  className={cn(
                    'h-7 rounded-md px-2 font-medium transition-colors duration-150 before:inset-x-0 before:-inset-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a8fc]',
                    TOUCH,
                    stack === value
                      ? 'bg-[#5865f2] text-white'
                      : 'bg-[#3a3c42] text-[#dbdee1] hover:bg-[#45474e]',
                  )}
                >
                  {value ? demo.stack.yes : demo.stack.no}
                </button>
              ))}
            </span>
          </div>
        </div>
        <div className="grid gap-5 p-4 sm:grid-cols-[minmax(0,300px)_minmax(0,1fr)] sm:p-5">
          <Profile
            person={people.rafa}
            handle={demo.handle}
            banner="#6b8f71"
            rows={[{ label: demo.since, value: steps[time] }]}
            rolesLabel={demo.roles}
            roles={roles}
            fresh={top && kept.includes(top) ? top.role : null}
          />
          <div className="flex min-w-0 flex-col gap-3">
            <p className="font-bold text-[#f2f3f5]">{demo.ladderTitle}</p>
            <ul className="flex flex-col gap-2">
              {rungs.map((rung) => {
                const done = rung.at <= time
                return (
                  <li
                    key={rung.role}
                    className={cn(
                      'flex items-center gap-3 rounded-lg border px-3 py-2 transition-colors duration-200',
                      done
                        ? 'border-[#3f4147] bg-[#37373d]'
                        : 'border-dashed border-[#4e5058] text-[#949ba4]',
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-6 w-6 flex-none items-center justify-center rounded-full',
                        done ? 'text-white' : 'border-2 border-[#6d6f78]',
                      )}
                      style={done ? { backgroundColor: rung.color } : undefined}
                    >
                      {done && (
                        <Check size={14} strokeWidth={3} aria-hidden="true" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <Inline
                        text={fill(demo.rung, {
                          time: steps[rung.at],
                          role: `<@&${rung.role}>`,
                        })}
                      />
                    </span>
                  </li>
                )
              })}
            </ul>
            <Swap id={`${top?.role}-${stack}`}>
              <p className="flex gap-2 rounded-lg bg-[#232428] p-3 text-sm">
                <MoonStar
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 flex-none text-[#949ba4]"
                />
                <span>
                  <Inline text={night} />
                </span>
              </p>
            </Swap>
          </div>
        </div>
      </div>
    </Frame>
  )
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const blockedBy = (text: string, words: string[]) =>
  words.some((word) =>
    new RegExp(
      `(^|[^\\p{L}\\p{N}])${escape(word)}($|[^\\p{L}\\p{N}])`,
      'iu',
    ).test(text),
  )

function BlockWords({ copy }: { copy: Dictionary }) {
  const demo = copy.blockWords
  const { people, ephemeral, used } = cast(copy)
  const [stage, setStage] = useState<
    'card' | 'reviewing' | 'review' | 'enabling' | 'test'
  >('card')
  const [modal, setModal] = useState(false)
  const [field, setField] = useState('')
  const [words, setWords] = useState<string[]>([])
  const [sent, setSent] = useState<Sent[]>([])
  const [draft, setDraft] = useState('')
  const [note, setNote] = useState('')
  const counter = useRef(0)
  const log = useRef<HTMLDivElement>(null)
  const { after, cancel } = useLater()
  const steps = useSteps('block_words')
  useFollow(
    log,
    `${stage}-${sent.map((message) => `${message.id}${message.state}`).join()}`,
    false,
  )

  const shown = words.map((word) => `\`${word}\``).join(', ')
  const first = words[0] || ''
  const save = () => {
    const list = Array.from(
      new Set(
        field
          .split(/[\n,]+/)
          .map((word) => word.trim().toLowerCase())
          .filter(Boolean),
      ),
    ).slice(0, 5)
    steps.did('submit')
    setWords(list)
    setModal(false)
    setNote('')
  }
  const next = () => {
    steps.did('next')
    setStage('reviewing')
    after(() => setStage('review'), WAIT.reply)
  }
  const confirm = () => {
    steps.did('confirm')
    setStage('enabling')
    after(() => setStage('test'), WAIT.reply)
  }
  const send = () => {
    const id = ++counter.current
    const text = draft.trim()
    const state = blockedBy(text, words) ? 'blocked' : 'sent'
    steps.did('send')
    if (state === 'blocked') steps.finish()
    setDraft('')
    setSent((current) => [...current, { id, text, state: 'sending' }])
    after(
      () =>
        setSent((current) =>
          current.map((message) =>
            message.id === id ? { ...message, state } : message,
          ),
        ),
      WAIT.sending,
    )
  }
  const reset = () => {
    cancel()
    log.current?.scrollTo({ top: 0 })
    setStage('card')
    setModal(false)
    setField('')
    setWords([])
    setSent([])
    setDraft('')
    setNote('')
  }
  const elsewhere = () => setNote(copy.screenShare.elsewhere)
  const last = sent[sent.length - 1]
  const caught = sent.some((message) => message.state === 'blocked')
  const reviewing = stage !== 'card'
  const hint =
    note ||
    (stage === 'test'
      ? caught
        ? fill(demo.hints.blocked, { word: first })
        : last?.state === 'sent'
          ? fill(demo.hints.passed, { word: first })
          : fill(demo.hints.test, { word: first })
      : modal
        ? demo.hints.modal
        : stage === 'card'
          ? words.length
            ? demo.hints.next
            : demo.hints.card
          : demo.hints.review)
  const notes = demo.notes
  const aside = note
    ? undefined
    : stage === 'test'
      ? caught
        ? undefined
        : last?.state === 'sent'
          ? fill(notes.passed, { word: first })
          : notes.test
      : modal
        ? notes.modal
        : stage === 'card'
          ? words.length
            ? notes.next
            : notes.card
          : notes.review
  const write = (value: string) => {
    setField(value)
    if (value.trim()) steps.did('word')
  }
  const type = (value: string) => {
    setDraft(value)
    if (value.trim()) steps.did('type')
  }
  const guide: Hint = modal
    ? field.trim()
      ? later(steps.hint('submit', demo.guides.submit), WAIT.typed, field)
      : steps.hint('word', demo.guides.word)
    : stage === 'card'
      ? words.length
        ? steps.hint('next', demo.guides.next)
        : steps.hint('edit', demo.guides.edit)
      : stage === 'review'
        ? steps.hint('confirm', demo.guides.confirm)
        : stage === 'test' && !caught
          ? draft.trim()
            ? later(steps.hint('send', demo.guides.send), WAIT.typed, draft)
            : steps.hint('type', fill(demo.guides.type, { word: first }))
          : null
  const setup = demo.setup

  return (
    <Frame hint={hint} note={aside} guide={guide}>
      <Channel
        name={copy.channel}
        logRef={log}
        className={TALL_LOG}
        top
        action={{
          label: copy.reset,
          onClick: reset,
          disabled: stage === 'card' && !words.length && !modal,
        }}
        overlay={
          modal && (
            <Modal
              title={demo.modal.title}
              label={demo.modal.label}
              description={demo.modal.description}
              placeholder={demo.modal.placeholder}
              value={field}
              onChange={write}
              onSubmit={save}
              onCancel={() => setModal(false)}
              submitLabel={demo.modal.submit}
              cancelLabel={demo.modal.cancel}
            />
          )
        }
        composer={
          stage === 'test' && (
            <Composer
              value={draft}
              placeholder={copy.placeholder}
              onChange={type}
              onSend={send}
              sendLabel={copy.send}
            />
          )
        }
      >
        <Message
          who={people.keiko}
          time={demo.times[0]}
          used={used(demo.command)}
          ephemeral={ephemeral}
          after={
            <Swap id={reviewing ? 'review' : 'card'}>
              <Row>
                {reviewing ? (
                  <>
                    <Button
                      look="success"
                      label={demo.review.confirm}
                      guide="confirm"
                      disabled={stage !== 'review'}
                      onClick={confirm}
                    />
                    <Button
                      label={demo.review.back}
                      disabled={stage !== 'review'}
                      onClick={() => setStage('card')}
                    />
                  </>
                ) : (
                  <>
                    <Button
                      look="primary"
                      label={setup.next}
                      guide="next"
                      disabled={!words.length}
                      onClick={next}
                    />
                    <Button label={setup.back} onClick={elsewhere} />
                  </>
                )}
              </Row>
            </Swap>
          }
        >
          <Swap id={reviewing ? 'review' : 'card'}>
            {reviewing ? (
              <Card>
                <Section thumbnail={picture('keiko-card')}>
                  <Markdown
                    text={`## ${demo.review.title}\n${demo.review.text}`}
                  />
                </Section>
                <StepStrip step={3} count={3} />
                <Section
                  accessory={
                    <Button label={demo.review.edit} onClick={elsewhere} />
                  }
                >
                  <Markdown text={fill(demo.review.lines, { words: shown })} />
                </Section>
                <Markdown text={`-# ${demo.review.step}`} />
              </Card>
            ) : (
              <Card>
                <Section thumbnail={picture('keiko-card')}>
                  <Markdown text={`## ${setup.title}\n${setup.text}`} />
                </Section>
                <StepStrip step={2} count={3} />
                <Section
                  accessory={
                    <Button
                      label={setup.words.button}
                      guide="edit"
                      onClick={() => {
                        steps.did('edit')
                        setField(words.join('\n'))
                        setModal(true)
                      }}
                    />
                  }
                >
                  <Swap id={shown}>
                    <Markdown
                      text={`${setup.words.label}\n${setup.words.description}\n> ${words.length ? shown : setup.empty}`}
                    />
                  </Swap>
                </Section>
                <Markdown
                  text={`${setup.match.label}\n> ${setup.match.value}`}
                />
                <Select onClick={elsewhere}>{setup.match.value}</Select>
                <Section
                  accessory={
                    <Button label={setup.answer.button} onClick={elsewhere} />
                  }
                >
                  <Markdown
                    text={`${setup.answer.label}\n> ${setup.answer.value}`}
                  />
                </Section>
                <Markdown
                  text={`${setup.channels.label}\n> ${setup.channels.value}`}
                />
                <Select onClick={elsewhere}>
                  <Inline text={setup.channels.value} />
                </Select>
                <Markdown
                  text={`${setup.roles.label}\n> ${setup.roles.value}`}
                />
                <Select onClick={elsewhere}>
                  <Inline text={setup.roles.value} />
                </Select>
                <Markdown text={`-# ${setup.step}`} />
              </Card>
            )}
          </Swap>
        </Message>
        {(stage === 'reviewing' || stage === 'enabling') && (
          <Typing text={copy.typing} />
        )}
        {stage === 'test' && (
          <Message
            who={people.keiko}
            time={demo.times[0]}
            ephemeral={ephemeral}
            after={
              <Row>
                <Button label={demo.enabled.panel} onClick={elsewhere} />
              </Row>
            }
          >
            <Card>
              <Markdown
                text={`### ${demo.enabled.title}\n${demo.enabled.text}\n-# ${copy.footer}`}
              />
            </Card>
          </Message>
        )}
        {sent.map((message) => {
          const stopped = message.state === 'blocked'
          return (
            <div
              key={message.id}
              className={cn(
                '-mx-3 border-l-2 px-3 py-1.5 transition-colors duration-200 sm:-mx-4 sm:px-4',
                stopped
                  ? 'border-[#f23f43] bg-[#f23f43]/10'
                  : 'border-transparent',
              )}
            >
              <Message who={people.caio} time={demo.times[1]}>
                <p
                  className={cn(
                    'break-words transition-opacity duration-200',
                    message.state === 'sending' && 'opacity-50',
                  )}
                >
                  <Inline text={message.text} />
                </p>
                {stopped && (
                  <Swap id="blocked">
                    <div className="flex flex-col gap-1 text-sm">
                      <p className="flex gap-2">
                        <ShieldAlert
                          size={18}
                          aria-hidden="true"
                          className="mt-0.5 flex-none fill-[#f23f43] text-[#2e2e33]"
                        />
                        {demo.automod}
                      </p>
                      <p className="pl-[26px]">{demo.setup.answer.value}</p>
                      <p className="flex flex-wrap items-center gap-1.5 text-xs text-[#949ba4]">
                        <Eye size={14} aria-hidden="true" />
                        {copy.ephemeral} •
                        <span className="text-[#00a8fc]">{copy.dismiss}</span>•
                        <span className="text-[#00a8fc]">{demo.learnMore}</span>
                      </p>
                    </div>
                  </Swap>
                )}
              </Message>
            </div>
          )
        })}
        {caught && (
          <Swap id="caught">
            <p className="mx-auto flex items-center gap-2 rounded-full bg-[#23a55a]/15 px-3 py-1.5 text-sm font-medium text-[#7ee2a8]">
              <ShieldCheck size={16} aria-hidden="true" />
              {fill(demo.caught, { word: first })}
            </p>
          </Swap>
        )}
      </Channel>
    </Frame>
  )
}

function More({ copy, lang }: { copy: Dictionary; lang: string }) {
  const demo = copy.more
  const [open, setOpen] = useState<number | null>(null)
  const log = useRef<HTMLDivElement>(null)
  const steps = useSteps('more')
  const shown = open === null ? null : demo.screens[open]

  useEffect(() => {
    if (log.current) log.current.scrollTop = 0
  }, [open])

  return (
    <Frame
      hint={shown ? shown.text : demo.hint}
      note={shown ? undefined : demo.note}
      guide={steps.hint('screen', demo.guide)}
    >
      <Channel
        name={copy.channel}
        logRef={log}
        className={shown ? 'h-[560px] sm:h-[860px]' : LOG_HEIGHT}
        top
        action={
          shown
            ? { label: demo.back, onClick: () => setOpen(null), back: true }
            : undefined
        }
      >
        {shown ? (
          <Swap id={shown.image}>
            <div className="flex h-[520px] items-start justify-center sm:h-[820px]">
              <Image
                src={`/release-v1/${shown.image}.${lang}.png`}
                alt={shown.alt}
                width={720}
                height={shown.height}
                sizes="(max-width: 640px) 90vw, 720px"
                className="h-auto max-h-full w-auto max-w-full"
              />
            </div>
          </Swap>
        ) : (
          <div className="mb-auto grid gap-3 sm:grid-cols-2">
            {demo.screens.map((screen: Dictionary, index: number) => (
              <button
                key={screen.image}
                type="button"
                data-guide={index === 0 ? 'screen' : undefined}
                onClick={() => {
                  steps.finish()
                  setOpen(index)
                }}
                className="flex flex-col gap-2 rounded-lg border border-[#434349] bg-[#37373d] p-3 text-left transition-colors duration-150 hover:bg-[#3f3f46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a8fc]"
              >
                <span className="block h-40 overflow-hidden rounded-md sm:h-56">
                  <Image
                    src={`/release-v1/${screen.image}.${lang}.png`}
                    alt=""
                    width={720}
                    height={screen.height}
                    sizes="(max-width: 640px) 90vw, 300px"
                    className="h-auto w-full"
                  />
                </span>
                <span className="font-semibold text-[#f2f3f5]">
                  <RichText text={screen.name} tone="dark" />
                </span>
                <span className="text-sm text-[#00a8fc]">{demo.open}</span>
              </button>
            ))}
            {demo.items.map((item: Dictionary, index: number) => {
              const Icon = MORE_ICONS[index % MORE_ICONS.length]
              return (
                <div
                  key={item.name}
                  className="flex gap-3 rounded-lg border border-[#434349] bg-[#37373d] p-3"
                >
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="mt-0.5 flex-none text-[#949ba4]"
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="font-semibold text-[#f2f3f5]">
                      <RichText text={item.name} tone="dark" />
                    </span>
                    <span className="text-sm text-[#b5bac1]">{item.text}</span>
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </Channel>
    </Frame>
  )
}

export type DemoProps = { id: DemoId; copy: Dictionary; lang: string }

function Demo({ id, copy, lang }: DemoProps) {
  if (id === 'screen_share') return <ScreenShare copy={copy} />
  if (id === 'levels') return <Levels copy={copy} lang={lang} />
  if (id === 'youtube_live' || id === 'kick')
    return <Live copy={copy} lang={lang} platform={id} />
  if (id === 'reaction_roles') return <ReactionRoles copy={copy} />
  if (id === 'tenure_roles') return <TenureRoles copy={copy} />
  if (id === 'block_words') return <BlockWords copy={copy} />
  return <More copy={copy} lang={lang} />
}

export default function DemoPanel(props: DemoProps) {
  return <Demo key={`${props.id}-${props.lang}`} {...props} />
}
