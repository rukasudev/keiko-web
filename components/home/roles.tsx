'use client'

import { useState } from 'react'
import {
  Card,
  Markdown,
  Message,
  Profile,
  Reaction,
  Section,
} from '@/components/discord/discord'
import { BIA, KEIKO, picture } from './cast'
import type { PageCopy } from './copy'
import { Stage } from './stage'

const LANDS_MS = 500

type Menu = PageCopy['stages']['roles']

function Scene({
  menu,
  held,
  worn,
  fresh,
  onReact,
}: {
  menu: Menu
  held: string[]
  worn: string[]
  fresh?: string
  onReact?: (name: string) => void
}) {
  return (
    <>
      <Message
        who={KEIKO}
        time={menu.time}
        after={
          <div className="flex flex-wrap gap-1">
            {menu.roles.map(({ name, emoji }) => (
              <Reaction
                key={name}
                emoji={emoji}
                count={held.includes(name) ? 2 : 1}
                mine={held.includes(name)}
                label={name}
                onClick={onReact && (() => onReact(name))}
              />
            ))}
          </div>
        }
      >
        <Card>
          <Section thumbnail={picture('server')}>
            <Markdown text={`## ${menu.heading}\n${menu.text}`} />
          </Section>
          <Markdown
            text={`${menu.roles.map(({ name, emoji }) => `${emoji} <@&${name}>`).join('\n')}\n-# ${menu.how}`}
          />
        </Card>
      </Message>
      <div className="pl-11 sm:pl-14">
        <Profile
          person={BIA}
          handle={menu.profile.handle}
          banner="#f4a3c0"
          rows={[{ label: menu.profile.since, value: menu.profile.date }]}
          rolesLabel={menu.profile.roles}
          roles={[
            { name: menu.profile.base, color: '#99aab5' },
            ...menu.roles.filter(({ name }) => worn.includes(name)),
          ]}
          fresh={fresh}
        />
      </div>
    </>
  )
}

export default function Roles({ copy }: { copy: PageCopy['stages'] }) {
  const menu = copy.roles
  const every = menu.roles.map(({ name }) => name)
  const [held, setHeld] = useState<string[]>([])
  const [worn, setWorn] = useState<string[]>([])
  const [fresh, setFresh] = useState<string>()

  const react = (name: string) => {
    const next = held.includes(name)
      ? held.filter((role) => role !== name)
      : [...held, name]
    setHeld(next)
    window.setTimeout(() => {
      setWorn(next)
      setFresh(next.includes(name) ? name : undefined)
    }, LANDS_MS)
  }

  return (
    <Stage
      channel={menu.channel}
      hint={worn.length ? undefined : menu.hint}
      fullest={<Scene menu={menu} held={every} worn={every} />}
    >
      <Scene
        menu={menu}
        held={held}
        worn={worn}
        fresh={fresh}
        onReact={react}
      />
    </Stage>
  )
}
