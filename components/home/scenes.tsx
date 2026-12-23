import { ReactNode } from 'react'
import {
  Button,
  Card,
  Markdown,
  Section,
  Select,
  Separator,
  StepStrip,
} from '@/components/discord/discord'
import { Banner } from './banner'
import { BIA, picture } from './cast'
import type { PageCopy } from './copy'

type Scene = { card: ReactNode; buttons?: ReactNode }

function Top({ text }: { text: string }) {
  return (
    <Section thumbnail={picture('keiko-card')}>
      <Markdown text={text} />
    </Section>
  )
}

function List({
  heading,
  rows,
  label,
  guide,
}: {
  heading: string
  rows: string[]
  label: string
  guide: string
}) {
  return (
    <Card>
      <Top text={heading} />
      {rows.map((row, index) => (
        <div key={row} className="flex flex-col gap-2">
          <Separator />
          <Section
            accessory={
              <Button label={label} guide={index === 0 ? guide : undefined} />
            }
          >
            <Markdown text={row} />
          </Section>
        </div>
      ))}
    </Card>
  )
}

/** The cards Keiko answers /setup with, in the order the visitor meets them. */
export function scenesFor({ start, stages }: PageCopy): Scene[] {
  const { dashboard, category, card, review, enabled } = start
  return [
    {
      card: (
        <List
          heading={dashboard.heading}
          rows={dashboard.rows}
          label={dashboard.open}
          guide="open"
        />
      ),
    },
    {
      card: (
        <List
          heading={category.heading}
          rows={category.rows}
          label={category.open}
          guide="pick"
        />
      ),
    },
    {
      card: (
        <Card>
          <Top text={card.heading} />
          <StepStrip step={2} count={3} />
          <Separator />
          <Markdown text={card.channel} />
          <Select>{card.picked}</Select>
          <Separator />
          <Markdown text={card.message} />
          <Select>{card.preset}</Select>
          <Separator />
          <Markdown text={card.design} />
          <Banner
            person={BIA}
            server={stages.server}
            title={stages.welcome.heading}
            alt=""
          />
          <Separator />
          <Markdown text={card.step} />
        </Card>
      ),
      buttons: (
        <>
          <Button emoji="👁️" label={card.preview} />
          <Button look="primary" label={card.next} guide="next" />
          <Button label={card.back} />
        </>
      ),
    },
    {
      card: (
        <Card>
          <Top text={review.heading} />
          <StepStrip step={3} count={3} />
          <Separator />
          <Markdown text={review.lines} />
          <Separator />
          <Markdown text={review.step} />
        </Card>
      ),
      buttons: (
        <>
          <Button look="success" label={review.confirm} guide="confirm" />
          <Button label={review.back} />
        </>
      ),
    },
    {
      card: (
        <Card>
          <Markdown text={enabled} />
          <Markdown text={stages.footer} />
        </Card>
      ),
    },
  ]
}
