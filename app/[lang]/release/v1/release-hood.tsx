import { Reveal } from '@/components/motion/reveal'
import { Dictionary } from '@/dictionaries'
import { Gauge, HeartPulse, Lightbulb, Zap } from 'lucide-react'

type Point = { id: string; title: string; line: string }

const ICONS: Record<string, typeof Gauge> = {
  faster: Zap,
  sturdier: HeartPulse,
  smarter: Lightbulb,
}

export default function ReleaseHood({ page }: { page: Dictionary }) {
  const points: Point[] = page.hood.points
  return (
    <section
      id="hood"
      className="scroll-mt-4 bg-keiko-bg-secondary pb-16 md:pb-24"
    >
      <ul className="container grid max-w-5xl gap-10 pt-12 md:grid-cols-3 md:gap-12">
        {points.map((point, index) => {
          const Icon = ICONS[point.id] || Gauge
          return (
            <Reveal
              as="li"
              key={point.id}
              delay={index * 90}
              className="flex flex-col items-start gap-3"
            >
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-background text-keiko-bg-primary">
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold">{point.title}</h3>
              <p className="text-pretty text-muted-foreground">{point.line}</p>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
