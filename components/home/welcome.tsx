'use client'

import { useState } from 'react'
import {
  Card,
  Markdown,
  Message,
  Said,
  Typing,
} from '@/components/discord/discord'
import { Banner } from './banner'
import { useBeats } from './beats'
import { BIA, CAIO, KEIKO, RAFA } from './cast'
import type { PageCopy } from './copy'
import { Stage } from './stage'

const WAITS = [1400, 1300]
const GREETED = 1
const NEWCOMERS = [BIA, CAIO, RAFA]

function Greeting({ copy, turn }: { copy: PageCopy['stages']; turn: number }) {
  const { welcome, server } = copy
  const person = NEWCOMERS[turn % NEWCOMERS.length]
  return (
    <Message who={KEIKO} time={welcome.time}>
      <Card>
        <Markdown
          text={`### ${welcome.heading}\n${welcome.messages[turn % welcome.messages.length]}`}
        />
        <Banner
          person={person}
          server={server}
          title={welcome.heading}
          alt={welcome.banner.replace('$name', person.name)}
        />
        <Markdown text={`-# ${welcome.footer}`} />
      </Card>
    </Message>
  )
}

function Reply({ copy, turn }: { copy: PageCopy['stages']; turn: number }) {
  const { time, reply } = copy.welcome
  const friend = NEWCOMERS[(turn + 1) % NEWCOMERS.length]
  return <Said who={friend} time={time} lines={[reply]} />
}

export default function Welcome({ copy }: { copy: PageCopy['stages'] }) {
  const welcome = copy.welcome
  const { ref, beat, done, play } = useBeats(WAITS)
  const [turn, setTurn] = useState(0)

  const greetNext = () => {
    setTurn(turn + 1)
    play()
  }

  return (
    <div ref={ref}>
      <Stage
        channel={welcome.channel}
        hint={done ? welcome.hint : undefined}
        action={{ label: welcome.next, onClick: greetNext, busy: !done }}
        fullest={
          <>
            <Greeting copy={copy} turn={0} />
            <Reply copy={copy} turn={0} />
          </>
        }
      >
        {beat >= GREETED ? (
          <Greeting key={turn} copy={copy} turn={turn} />
        ) : (
          <Typing text={copy.typing} className="pl-1" />
        )}
        {done && <Reply copy={copy} turn={turn} />}
      </Stage>
    </div>
  )
}
