'use client'

import { useState } from 'react'
import {
  Button,
  Card,
  Markdown,
  Message,
  Row,
  Section,
  Separator,
} from '@/components/discord/discord'
import { CAIO, KEIKO, picture } from './cast'
import type { PageCopy } from './copy'
import { Stage } from './stage'

type Hint = keyof PageCopy['stages']['panel']['hints']

function Manager({
  copy,
  paused,
  onToggle,
  onAsk,
}: {
  copy: PageCopy['stages']
  paused: boolean
  onToggle?: () => void
  onAsk?: (hint: Hint) => void
}) {
  const panel = copy.panel
  const edit = (
    <Button emoji="✏️" label={panel.edit} onClick={() => onAsk?.('edit')} />
  )
  return (
    <Message
      who={KEIKO}
      time={panel.time}
      used={{ who: CAIO, verb: copy.used, command: panel.command }}
      ephemeral={{ text: copy.ephemeral, dismiss: copy.dismiss }}
      after={
        <Row>
          <Button
            emoji={paused ? '▶️' : '⏸️'}
            label={paused ? panel.unpause : panel.pause}
            onClick={onToggle}
          />
          <Button
            emoji="⏹️"
            label={panel.disable}
            onClick={() => onAsk?.('disable')}
          />
          <Button
            emoji="📜"
            label={panel.history}
            onClick={() => onAsk?.('history')}
          />
        </Row>
      }
    >
      <Card>
        <Section thumbnail={picture('keiko-card')}>
          <Markdown
            text={`## ${panel.heading}${paused ? ` (${panel.paused})` : ''}\n${panel.text}`}
          />
        </Section>
        <Separator />
        <Section accessory={edit}>
          <Markdown text={panel.settings} />
        </Section>
        <Separator />
        <Section accessory={edit}>
          <Markdown text={panel.exceptions} />
        </Section>
        <Separator />
        <Markdown text={copy.footer} />
      </Card>
    </Message>
  )
}

export default function Panel({ copy }: { copy: PageCopy['stages'] }) {
  const { channel, hints } = copy.panel
  const [paused, setPaused] = useState(false)
  const [asked, setAsked] = useState<Hint>()

  const toggle = () => {
    setPaused(!paused)
    setAsked(undefined)
  }

  return (
    <Stage
      channel={channel}
      hint={hints[asked ?? (paused ? 'off' : 'on')]}
      fullest={<Manager copy={copy} paused />}
    >
      <Manager copy={copy} paused={paused} onToggle={toggle} onAsk={setAsked} />
    </Stage>
  )
}
