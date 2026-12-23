'use client'

import dudaLive from '@/components/discord/duda-live.svg'
import { useState } from 'react'
import {
  Button,
  Embed,
  Markdown,
  Message,
  Row,
  Said,
  Swap,
  Typing,
} from '@/components/discord/discord'
import { useBeats } from './beats'
import { CAIO, KEIKO, picture } from './cast'
import type { PageCopy } from './copy'
import { Stage } from './stage'

const WAITS = [900, 1500]
const TYPING = 1

type LiveCopy = PageCopy['stages']['live']

function Notice({ live, ended }: { live: LiveCopy; ended?: boolean }) {
  return (
    <Message
      who={KEIKO}
      time={live.times[1]}
      after={
        !ended && (
          <Row>
            <Button look="link" label={live.watch} />
          </Row>
        )
      }
    >
      <Markdown text={live.content} />
      <Swap id={ended ? 'ended' : 'live'}>
        <Embed
          color="#FF0033"
          author={{ name: live.author, icon: picture('youtube') }}
          title={live.name}
          thumbnail={picture('duda-thumb')}
          image={{
            src: dudaLive.src,
            alt: live.cover,
          }}
          footer={ended ? live.offline : live.online}
        />
      </Swap>
    </Message>
  )
}

export default function Live({ copy }: { copy: PageCopy['stages'] }) {
  const live = copy.live
  const { ref, beat, done, play } = useBeats(WAITS)
  const [ended, setEnded] = useState(false)
  const question = <Said who={CAIO} time={live.times[0]} lines={[live.chat]} />

  const press = () => {
    setEnded(!ended)
    if (ended) play()
  }

  return (
    <div ref={ref}>
      <Stage
        channel={live.channel}
        hint={ended ? undefined : live.hints[done ? 'live' : 'waiting']}
        action={{
          label: ended ? live.again : live.end,
          onClick: press,
          busy: !done,
        }}
        fullest={
          <>
            {question}
            <Notice live={live} />
          </>
        }
      >
        {question}
        {beat === TYPING && <Typing text={copy.typing} />}
        {done && <Notice live={live} ended={ended} />}
      </Stage>
    </div>
  )
}
