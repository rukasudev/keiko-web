import { Reveal } from '@/components/motion/reveal'
import { Dictionary } from '@/dictionaries'
import { ChangelogList } from './changelog-list'
import type { ChangelogGroup } from './meta'

export default function ReleaseChangelog({
  page,
  groups,
}: {
  page: Dictionary
  groups: ChangelogGroup[]
}) {
  return (
    <section
      id="changelog"
      className="scroll-mt-4 bg-background pb-16 md:pb-24"
    >
      <Reveal className="container max-w-4xl pt-10" delay={80}>
        <ChangelogList groups={groups} copy={page.changelog} />
      </Reveal>
    </section>
  )
}
