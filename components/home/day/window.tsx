'use client'

import { AnimatePresence } from 'framer-motion'
import { Eye, Hash, ShieldAlert, Volume2 } from 'lucide-react'
import Image from 'next/image'
import {
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  memo,
  useRef,
  useState,
} from 'react'
import {
  Button,
  Card,
  Channel,
  DISCORD_FONT,
  Embed,
  Markdown,
  Message,
  Reaction,
  Row,
  Said,
  Section,
} from '@/components/discord/discord'
import { pop } from '@/components/motion/confetti'
import { fill } from '@/lib/fill'
import { cn } from '@/lib/utils'
import type { DayCopy } from './copy'
import {
  PEOPLE,
  type ChannelId,
  type Cheer,
  type Moment,
  type Post,
} from './moments'
import styles from './day.module.css'

type Labels = DayCopy['day']
type Of<Kind extends Post['kind']> = Extract<Post, { kind: Kind }>

const DEMOS = '/release-v1/demos'
const KEIKO = { name: 'Keiko', avatar: `${DEMOS}/keiko.png`, bot: true }
const STILL = { inert: '' } as unknown as HTMLAttributes<HTMLDivElement>
const YOUTUBE_RED = '#FF0033'
const ROW =
  'flex h-8 items-center gap-1.5 rounded-md px-2 text-[15px] font-medium'

function Still({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div {...STILL} className={className}>
      {children}
    </div>
  )
}

function Applause({ emoji, count, label }: Cheer) {
  const host = useRef<HTMLDivElement>(null)
  const [mine, setMine] = useState(false)
  return (
    <div ref={host} className="relative flex">
      <Reaction
        emoji={emoji}
        count={count + Number(mine)}
        mine={mine}
        label={label}
        onClick={() => {
          if (!mine) pop(host.current)
          setMine(!mine)
        }}
      />
    </div>
  )
}

function CardPost({ post }: { post: Of<'card'> }) {
  return (
    <Message
      who={KEIKO}
      time={post.time}
      after={
        <>
          {post.buttons && (
            <Still>
              <Row>
                {post.buttons.map(({ label, emoji, link }) => (
                  <Button
                    key={label}
                    label={label}
                    emoji={emoji}
                    look={link ? 'link' : 'secondary'}
                  />
                ))}
              </Row>
            </Still>
          )}
          {post.cheer && <Applause {...post.cheer} />}
        </>
      }
    >
      <Card>
        <Section
          accessory={
            post.thumb && (
              <Image
                src={post.thumb}
                alt=""
                width={85}
                height={85}
                className={cn(
                  styles.thumb,
                  'size-16 flex-none rounded-lg object-cover sm:size-[85px]',
                )}
              />
            )
          }
        >
          <Markdown text={post.text} />
        </Section>
        {post.picture && (
          <Image
            {...post.picture}
            alt={post.picture.alt}
            sizes="(max-width: 1023px) 280px, 360px"
            className={cn(styles.picture, 'rounded-lg')}
          />
        )}
        {post.facts && (
          <div className={styles.facts}>
            <Markdown text={post.facts} />
          </div>
        )}
        {post.footer && (
          <div className={styles.footer}>
            <Markdown text={`-# ${post.footer}`} />
          </div>
        )}
      </Card>
    </Message>
  )
}

function StreamPost({ post }: { post: Of<'stream'> }) {
  return (
    <Message
      who={KEIKO}
      time={post.time}
      after={
        <Still>
          <div className={cn(post.over && 'invisible')}>
            <Button look="link" label={post.watch} />
          </div>
        </Still>
      }
    >
      <div className={styles.link}>
        <Markdown text={post.text} />
      </div>
      <div className={styles.stream}>
        <Embed
          color={YOUTUBE_RED}
          author={{ name: 'Duda Music', icon: `${DEMOS}/youtube.png` }}
          title={post.name}
          thumbnail={`${DEMOS}/duda-thumb.png`}
          image={{ src: String(post.cover.src), alt: post.cover.alt }}
          footer={post.status}
        />
      </div>
    </Message>
  )
}

function StoppedPost({ post }: { post: Of<'stopped'> }) {
  return (
    <div className="-mx-3 border-l-2 border-[#f23f43] bg-[#f23f43]/10 px-3 py-2 sm:-mx-4 sm:px-4">
      <Message who={PEOPLE[post.who]} time={post.time}>
        <p>{post.text}</p>
        <div className="flex flex-col gap-1 text-sm">
          <p className="flex gap-2">
            <ShieldAlert
              size={18}
              aria-hidden="true"
              className="mt-0.5 flex-none fill-[#f23f43] text-[#2e2e33]"
            />
            {post.notice}
          </p>
          <p className="pl-[26px]">{post.answer}</p>
          <p className="flex items-center gap-1.5 pt-1 text-xs text-[#b5bac1]">
            <Eye size={14} aria-hidden="true" />
            {post.only}
          </p>
        </div>
      </Message>
    </div>
  )
}

function PostView({ post }: { post: Post }) {
  if (post.kind === 'card') return <CardPost post={post} />
  if (post.kind === 'stream') return <StreamPost post={post} />
  if (post.kind === 'stopped') return <StoppedPost post={post} />
  return <Said who={PEOPLE[post.who]} time={post.time} lines={[post.text]} />
}

function Sidebar({ copy, open }: { copy: Labels; open: ChannelId }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'hidden w-48 flex-none flex-col px-2 text-[#949ba4] xl:flex',
        DISCORD_FONT,
      )}
    >
      <p className="flex h-12 items-center gap-2 px-2 text-[15px] font-semibold text-[#f2f3f5]">
        <Image
          src={`${DEMOS}/server.png`}
          alt=""
          width={24}
          height={24}
          className="rounded-md"
        />
        <span className="truncate">{copy.server}</span>
      </p>
      <ul className="flex flex-col gap-0.5 pt-2">
        {Object.entries(copy.channels).map(([id, name]) => (
          <li
            key={id}
            className={cn(ROW, id === open && 'bg-[#404046] text-white')}
          >
            <Hash size={16} className="flex-none" />
            <span className="truncate">{name}</span>
          </li>
        ))}
        <li className={cn(ROW, 'mt-3')}>
          <Volume2 size={16} className="flex-none" />
          <span className="truncate">{copy.call}</span>
        </li>
      </ul>
    </div>
  )
}

function Beginning({ copy, channel }: { copy: Labels; channel: string }) {
  return (
    <div aria-hidden="true" className={styles.beginning}>
      <span className="flex size-16 items-center justify-center rounded-full bg-[#404046]">
        <Hash size={36} className="text-white" />
      </span>
      <p className="mt-2 text-xl font-bold text-white sm:text-2xl">
        {fill(copy.hello, { channel })}
      </p>
      <p className="mt-1 text-[#b5bac1]">{fill(copy.begins, { channel })}</p>
    </div>
  )
}

export const DiscordWindow = memo(function DiscordWindow({
  copy,
  moment,
}: {
  copy: Labels
  moment: Moment
}) {
  const log = useRef<HTMLDivElement>(null)
  const channel = copy.channels[moment.channel]
  const main = moment.posts.findIndex(({ kind }) => kind !== 'said')
  return (
    <div
      role="group"
      aria-label={fill(copy.window, { channel })}
      className={cn(styles.fill, 'relative')}
    >
      <div
        className={cn(
          styles.fill,
          'flex overflow-hidden rounded-2xl bg-[#242428] shadow-xl',
        )}
      >
        <Sidebar copy={copy} open={moment.channel} />
        <div className="min-w-0 flex-1">
          <AnimatePresence initial={false}>
            <Channel
              key={moment.id}
              name={channel}
              logRef={log}
              top
              className={cn('overflow-hidden', styles.log)}
              composer={
                <p
                  aria-hidden="true"
                  className="mx-4 mb-4 hidden h-11 items-center rounded-lg bg-[#383a40] px-4 text-[#949ba4] lg:flex"
                >
                  {fill(copy.typeIn, { channel })}
                </p>
              }
            >
              {moment.begins && <Beginning copy={copy} channel={channel} />}
              {moment.posts.map((post, index) => (
                <div
                  key={`${post.kind}-${post.time}`}
                  className={cn(
                    styles.post,
                    index < main && styles.opener,
                    index > main && styles.reply,
                  )}
                  style={{ '--step': index } as CSSProperties}
                >
                  <PostView post={post} />
                </div>
              ))}
            </Channel>
          </AnimatePresence>
        </div>
      </div>
      {moment.screen && (
        <Image
          {...moment.screen}
          alt={moment.screen.alt}
          sizes="(max-width: 1023px) 300px, 420px"
          className={styles.screen}
        />
      )}
    </div>
  )
})
