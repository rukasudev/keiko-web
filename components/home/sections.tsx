import {
  ArrowRight,
  Bell,
  Bone,
  ChevronDown,
  Plug,
  Shield,
  Users,
} from 'lucide-react'
import Image from 'next/image'
import { ReactNode } from 'react'
import { ReleaseVideo } from '@/components/home/release-video'
import { Reveal } from '@/components/motion/reveal'
import { RichText } from '@/components/rich-text'
import type { HomeCopy, Locale } from '@/dictionaries'
import { SUPPORT_URL, inviteUrl, localePath } from '@/lib/site'
import { cn } from '@/lib/utils'
import type { PageCopy } from './copy'
import { Greeter, Pet } from './keiko'
import { Live, Panel, Roles, Setup, Welcome } from './lazy'
import styles from './home.module.css'
import { Wave } from './wave'

type SectionProps = { lang: Locale; copy: HomeCopy; page: PageCopy }

const BUTTON =
  'inline-flex h-12 items-center justify-center rounded-lg px-6 text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-4'
const ORANGE =
  'bg-keiko-orange text-white hover:bg-[#ee8527] focus-visible:ring-slate-900'
const ICONS: Record<string, typeof Shield> = {
  moderation: Shield,
  notifications: Bell,
  community: Users,
  integrations: Plug,
  extras: Bone,
}

function Heading({
  title,
  line,
  className,
}: {
  title: string
  line?: string
  className?: string
}) {
  return (
    <Reveal className={cn('max-w-2xl', className)}>
      <h2 className="text-balance text-4xl font-black leading-[1.05] text-slate-900 md:text-6xl">
        {title}
      </h2>
      {line && (
        <p className="mt-4 text-pretty text-lg text-slate-600 md:text-xl">
          {line}
        </p>
      )}
    </Reveal>
  )
}

export function Opening({ lang, copy, page }: SectionProps) {
  const { opening } = page
  return (
    <section className="flex flex-col overflow-hidden bg-keiko-bg-primary">
      <div className="container flex max-w-6xl flex-col items-center gap-5 pt-1 md:pt-6 lg:flex-row lg:justify-between lg:gap-12 lg:pt-4">
        <div className="flex flex-col items-center text-center lg:max-w-[600px] lg:items-start lg:text-left">
          <a
            href={localePath(lang, '/release/v1')}
            className="group inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-white py-2 pl-4 pr-3 text-[13px] font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900 min-[380px]:text-sm"
          >
            <span className="inline-flex items-center gap-1.5">
              {copy.release.line}
              <span aria-hidden="true" className="max-[359px]:hidden">
                🎉
              </span>
            </span>
            <span className="inline-flex items-center gap-1 text-[#4752c4]">
              {copy.release.action}
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
          <h1 className="mt-5 text-balance text-[2.1rem] font-black leading-[1.02] text-white min-[360px]:text-[2.4rem] min-[400px]:text-[2.75rem] md:mt-6 md:text-7xl lg:text-6xl xl:text-7xl">
            {opening.title}
          </h1>
          <p className="mt-5 text-balance text-xl font-extrabold leading-tight text-[#ffe27a] md:text-[1.75rem]">
            {opening.lead}
          </p>
          <p className="mt-2 max-w-lg text-balance text-lg leading-relaxed text-white md:text-xl md:leading-relaxed">
            {opening.line}
          </p>
          <a
            href={inviteUrl('site-hero')}
            className={cn(BUTTON, ORANGE, 'mt-6')}
          >
            {copy.nav.add}
          </a>
        </div>
        <Greeter
          lines={opening.lines}
          bark={opening.bark}
          label={opening.pet}
          alt={copy.keiko.sitting}
          priority
          className="-mb-[24px] -mt-5 w-[236px] md:-mb-[33px] md:w-[320px] lg:-mb-[55px] lg:-mt-10 lg:w-[540px]"
        />
      </div>
      <Wave className="mt-4 text-white lg:mt-0" />
    </section>
  )
}

export function About({ copy, page }: SectionProps) {
  const { about } = page
  return (
    <section className="bg-white pb-20 pt-8 md:pb-32 md:pt-10">
      <div className="container grid max-w-6xl items-center gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <Reveal className="mx-auto w-[260px] lg:w-[440px]">
          <Pet
            src="/KEIKO_02.png"
            alt={copy.keiko.waving}
            label={page.opening.pet}
            size={440}
            sizes="(max-width: 1023px) 260px, 440px"
            className="-my-6 lg:-my-10 lg:-ml-6"
          />
        </Reveal>
        <div>
          <Heading title={about.title} line={about.line} />
          <dl className="mt-10 border-t border-slate-900/10">
            {about.proofs.map(({ value, label }, index) => (
              <Reveal
                key={label}
                delay={index * 90}
                className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-4 border-b border-slate-900/10 py-4"
              >
                <dt className="order-2 text-slate-700 md:text-lg">{label}</dt>
                <dd className="order-1 text-5xl font-black leading-none text-keiko-blue md:text-6xl">
                  {value}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Tile({
  id,
  title,
  line,
  className,
  children,
}: {
  id: string
  title: string
  line: string
  className?: string
  children: ReactNode
}) {
  return (
    <Reveal
      as="article"
      className={cn('sm:rounded-3xl sm:bg-white sm:p-6 sm:pt-8', className)}
    >
      <h3 className="text-2xl font-bold leading-tight text-slate-900">
        {title}
      </h3>
      <p className="mt-2 text-pretty text-slate-600">{line}</p>
      <div id={id} className="mt-6">
        {children}
      </div>
    </Reveal>
  )
}

export function Stages({ page }: SectionProps) {
  const { stages } = page
  return (
    <section className="bg-keiko-bg-secondary py-20 md:py-32">
      <div className="container max-w-6xl">
        <Heading title={stages.title} line={stages.line} />
        <div className="mt-10 flex flex-col gap-14 sm:gap-6 md:mt-16 lg:grid lg:grid-cols-2 lg:grid-rows-[max-content_1fr_auto]">
          <Tile {...stages.live} id="stage-live" className="lg:row-span-2">
            <Live copy={stages} />
          </Tile>
          <Tile {...stages.welcome} id="stage-welcome">
            <Welcome copy={stages} />
          </Tile>
          <Tile
            {...stages.roles}
            id="stage-roles"
            className="lg:col-start-2 lg:row-span-2"
          >
            <Roles copy={stages} />
          </Tile>
          <Tile
            {...stages.panel}
            id="stage-panel"
            className="lg:col-start-1 lg:row-start-3"
          >
            <Panel copy={stages} />
          </Tile>
        </div>
      </div>
    </section>
  )
}

export function Start({ copy, page }: SectionProps) {
  return (
    <section id="start" className="scroll-mt-4 bg-white pt-20 md:pt-32">
      <div className="container max-w-6xl">
        <Heading title={page.start.title} line={page.start.line} />
        <div className="mt-10 md:mt-16">
          <Setup copy={page} steps={copy.steps} />
        </div>
      </div>
      <Wave className="text-keiko-bg-primary" />
    </section>
  )
}

type Feature = HomeCopy['catalog']['extras'][number]
type Group = { id: string; name: string; features: Feature[] }

function Category({ group, badge }: { group: Group; badge: string }) {
  const Icon = ICONS[group.id]
  return (
    <div>
      <h3 className="flex items-center gap-3 border-b-2 border-slate-900 pb-3 text-xl font-bold text-slate-900">
        <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
        {group.name}
      </h3>
      <ul>
        {group.features.map(({ id, name, line, new: fresh }) => (
          <li key={id} className="border-b border-slate-900/10 py-4">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold text-slate-900">
              {name}
              {fresh && (
                <span className="rounded bg-[#ffe3c9] px-1.5 text-xs font-semibold leading-5 text-[#6e3500]">
                  {badge}
                </span>
              )}
            </p>
            <p className="mt-1 text-pretty text-sm leading-relaxed text-slate-600">
              {line}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Catalog({ copy, page }: SectionProps) {
  const [moderation, notifications, ...others] = copy.catalog.categories
  const extras = {
    id: 'extras',
    name: page.catalog.extras,
    features: copy.catalog.extras,
  }
  const listed = (group: Group) => (
    <Category key={group.id} group={group} badge={copy.catalog.new} />
  )
  return (
    <section
      id="features"
      className="relative scroll-mt-4 bg-keiko-bg-secondary pb-16 pt-10 md:pb-24 md:pt-16"
    >
      <Wave className="absolute inset-x-0 bottom-full h-20 text-keiko-bg-secondary lg:h-36" />
      <div className="container max-w-6xl">
        <Heading title={page.catalog.title} line={page.catalog.line} />
        <div className="mt-10 grid gap-10 md:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[auto_1fr]">
          <Reveal>{listed(moderation)}</Reveal>
          <Reveal delay={90}>{listed(notifications)}</Reveal>
          <Reveal
            delay={180}
            className="grid content-start gap-10 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:row-span-2 lg:grid-cols-1"
          >
            <div className="flex flex-col gap-10">{others.map(listed)}</div>
            {listed(extras)}
          </Reveal>
          <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-4 md:col-span-2 lg:row-start-2 lg:self-center">
            <p className="flex items-center gap-4 text-2xl font-bold text-slate-900">
              <Image
                src="/KEIKO_FACE_02.png"
                alt=""
                width={64}
                height={64}
                className="size-16 rounded-full bg-[#cfe2ff]"
              />
              {page.catalog.free}
            </p>
            <a
              href={inviteUrl('site-features')}
              className={cn(BUTTON, ORANGE, 'max-sm:w-full')}
            >
              {copy.nav.add}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Release({ lang, copy, page }: SectionProps) {
  return (
    <section id="news" className="scroll-mt-4 bg-keiko-bg-secondary">
      <Wave className="text-keiko-bg-primary" />
      <div className="bg-keiko-bg-primary">
        <div className="container grid max-w-6xl items-center gap-8 pt-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <Reveal className="text-center lg:text-left">
            <h2 className="text-balance text-4xl font-black leading-[1.05] text-white md:text-6xl">
              {page.release.title}
            </h2>
            <p className="mt-4 text-pretty text-lg font-medium text-white md:text-xl">
              {page.release.line}
            </p>
            <a
              href={localePath(lang, '/release/v1')}
              className={cn(
                BUTTON,
                'mt-7 gap-2 bg-white text-slate-900 hover:bg-slate-100 focus-visible:ring-slate-900',
              )}
            >
              {copy.release.action}
              <ArrowRight className="size-5" aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal delay={90}>
            <ReleaseVideo
              lang={lang}
              copy={copy.release}
              className="border-8 border-white shadow-xl"
            />
          </Reveal>
        </div>
        <Wave className="text-white" />
      </div>
    </section>
  )
}

export function Questions({ copy, page }: SectionProps) {
  return (
    <section id="faq" className="scroll-mt-4 bg-white pb-16 pt-12 md:pb-24">
      <div className="container grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <div>
          <Heading title={copy.nav.faq} line={page.questions.line} />
          <a
            href={SUPPORT_URL}
            className="mt-1 inline-flex min-h-11 items-center rounded text-lg font-semibold text-[#4752c4] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue md:text-xl"
          >
            {page.questions.link}
          </a>
        </div>
        <Reveal className="border-t border-slate-900/10">
          {copy.faq.map(({ question, answer }) => (
            <details
              key={question}
              className="group border-b border-slate-900/10"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded py-4 text-lg font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  className="size-5 flex-none text-slate-500 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p
                className={cn(
                  'max-w-xl pb-6 leading-relaxed text-slate-600',
                  styles.answer,
                )}
              >
                <RichText text={answer} />
              </p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export function Closing({ copy, page }: SectionProps) {
  return (
    <section className="overflow-hidden bg-white">
      <Wave className="text-keiko-orange" />
      <div className="bg-keiko-orange">
        <div className="container flex max-w-6xl flex-col items-center justify-between gap-6 pt-8 md:flex-row md:items-end md:gap-8">
          <Reveal className="flex flex-col items-center text-center text-white md:items-start md:self-center md:pb-24 md:text-left">
            <h2 className="max-w-xl text-balance text-4xl font-black leading-[1.05] md:text-6xl">
              {copy.closing.title}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-lg font-medium md:text-xl">
              {copy.closing.line}
            </p>
            <a
              href={inviteUrl('site-cta')}
              className={cn(
                BUTTON,
                'mt-7 bg-keiko-blue text-white hover:bg-[#4752c4] focus-visible:ring-slate-900',
              )}
            >
              {copy.nav.add}
            </a>
          </Reveal>
          <Pet
            src="/KEIKO_03.png"
            alt={copy.keiko.cake}
            label={page.opening.pet}
            size={520}
            sizes="(max-width: 767px) 320px, (max-width: 1023px) 350px, 520px"
            className="-mb-[35px] -mt-6 w-[320px] flex-none md:-mb-[37px] md:w-[350px] lg:-mb-[56px] lg:-mt-12 lg:w-[520px]"
          />
        </div>
      </div>
    </section>
  )
}
