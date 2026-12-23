import dudaLive from '@/components/discord/duda-live.svg'
import type { StaticImageData } from 'next/image'
import type { Locale } from '@/dictionaries'
import ana from './art/ana.png'
import caioThumb from './art/caio-thumb.png'
import roomEn from './art/room.en.jpg'
import roomPt from './art/room.pt.jpg'
import welcomeEn from './art/welcome.en.jpg'
import welcomePt from './art/welcome.pt.jpg'
import { COPY, type DayCopy } from './copy'

const DEMOS = '/release-v1/demos'

export type Who = 'ana' | 'bia' | 'caio' | 'rafa'

export type ChannelId = keyof DayCopy['day']['channels']

export type Picture = {
  src: string | StaticImageData
  alt: string
  width: number
  height: number
}

export type Cheer = { emoji: string; count: number; label: string }

export type Post =
  | { kind: 'said'; who: Who; time: string; text: string }
  | {
      kind: 'card'
      time: string
      text: string
      thumb?: string
      picture?: Picture
      facts?: string
      footer?: string
      cheer?: Cheer
      buttons?: { label: string; emoji: string; link?: boolean }[]
    }
  | {
      kind: 'stream'
      time: string
      text: string
      name: string
      cover: Picture
      status: string
      watch: string
      over: boolean
    }
  | {
      kind: 'stopped'
      who: Who
      time: string
      text: string
      notice: string
      answer: string
      only: string
    }

export type Moment = {
  id: string
  feature: string
  time: string
  title: string
  line: string
  channel: ChannelId
  sky: string
  night: boolean
  posts: Post[]
  screen?: Picture
  settled?: boolean
  begins?: boolean
}

export const PEOPLE: Record<Who, { name: string; avatar: string }> = {
  ana: { name: 'Ana', avatar: ana.src },
  bia: { name: 'Bia', avatar: `${DEMOS}/bia.png` },
  caio: { name: 'Caio', avatar: `${DEMOS}/caio.png` },
  rafa: { name: 'Rafa', avatar: `${DEMOS}/rafa.png` },
}

export function momentsFor(lang: Locale): Moment[] {
  const copy = COPY[lang]
  const { welcome, birthday, word, live, ended, room: party, level } = copy
  const text = ({ title, line }: { title: string; line: string }) => ({
    title,
    line,
  })
  const stream = {
    kind: 'stream' as const,
    time: '18:00',
    text: live.text,
    name: live.name,
    cover: {
      src: dudaLive.src,
      alt: live.cover,
      width: 640,
      height: 360,
    },
    watch: live.watch,
  }
  const asked: Post = {
    kind: 'said',
    who: 'caio',
    time: '17:55',
    text: live.before,
  }

  return [
    {
      ...text(welcome),
      id: 'welcome',
      feature: 'welcome',
      time: '08:12',
      channel: 'welcome',
      begins: true,
      sky: '#589DFF',
      night: false,
      posts: [
        {
          kind: 'card',
          time: '08:12',
          text: welcome.card,
          picture: {
            src: lang === 'pt' ? welcomePt : welcomeEn,
            alt: welcome.banner,
            width: 800,
            height: 400,
          },
          footer: welcome.footer,
        },
        { kind: 'said', who: 'bia', time: '08:14', text: welcome.reply },
      ],
    },
    {
      ...text(birthday),
      id: 'birthday',
      feature: 'birthdays',
      time: '12:00',
      channel: 'birthdays',
      begins: true,
      sky: '#4C93FA',
      night: false,
      posts: [
        {
          kind: 'card',
          time: '12:00',
          text: birthday.card,
          thumb: caioThumb.src,
          cheer: { emoji: '🎉', count: 3, label: birthday.cheer },
        },
        { kind: 'said', who: 'ana', time: '12:01', text: birthday.wish },
        { kind: 'said', who: 'caio', time: '12:03', text: birthday.thanks },
      ],
    },
    {
      ...text(word),
      id: 'word',
      feature: 'block_words',
      time: '16:20',
      channel: 'general',
      begins: true,
      sky: '#3F82E8',
      night: false,
      posts: [
        { kind: 'said', who: 'bia', time: '16:18', text: word.before },
        {
          kind: 'stopped',
          who: 'rafa',
          time: '16:20',
          text: word.text,
          notice: word.notice,
          answer: word.answer,
          only: word.only,
        },
      ],
    },
    {
      ...text(live),
      id: 'live',
      feature: 'youtube_live',
      time: '18:00',
      channel: 'streams',
      sky: '#2F62C9',
      night: true,
      posts: [asked, { ...stream, status: live.status, over: false }],
    },
    {
      ...text(ended),
      id: 'ended',
      feature: 'youtube_live',
      time: '20:12',
      channel: 'streams',
      sky: '#234A9E',
      night: true,
      settled: true,
      posts: [asked, { ...stream, status: ended.status, over: true }],
    },
    {
      ...text(party),
      id: 'room',
      feature: 'screen_share',
      time: '20:45',
      channel: 'general',
      sky: '#1B3A80',
      night: true,
      posts: [
        { kind: 'said', who: 'caio', time: '20:44', text: party.before },
        {
          kind: 'card',
          time: '20:45',
          text: party.card,
          thumb: `${DEMOS}/bia-thumb.png`,
          facts: party.people,
          footer: party.footer,
          buttons: [
            { label: party.enter, emoji: '👀', link: true },
            { label: party.copy, emoji: '🔗' },
          ],
        },
      ],
      screen: {
        src: lang === 'pt' ? roomPt : roomEn,
        alt: party.screen,
        width: 960,
        height: 496,
      },
    },
    {
      ...text(level),
      id: 'level',
      feature: 'levels',
      time: '22:47',
      channel: 'general',
      sky: '#101F4A',
      night: true,
      posts: [
        { kind: 'said', who: 'bia', time: '22:46', text: level.before },
        {
          kind: 'card',
          time: '22:47',
          text: level.card,
          picture: {
            src: `${DEMOS}/level-up.${lang}.jpg`,
            alt: level.picture,
            width: 720,
            height: 470,
          },
          footer: level.footer,
          cheer: { emoji: '🔥', count: 2, label: level.cheer },
        },
      ],
    },
  ]
}
