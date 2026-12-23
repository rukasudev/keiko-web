import Image from 'next/image'
import type { Person } from '@/components/discord/discord'
import { picture } from './cast'

const INK =
  '[text-shadow:0_0_2px_#000,0_1px_1px_#000] font-bold leading-none text-white'

export function Banner({
  person,
  server,
  title,
  alt,
}: {
  person: Person
  server: string
  title: string
  alt: string
}) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative aspect-[2/1] w-full overflow-hidden rounded-lg [container-type:inline-size]"
    >
      <Image
        src={picture('server')}
        alt=""
        fill
        sizes="460px"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-between py-[3cqw] text-[max(11px,3.2cqw)]"
      >
        <span className={INK}>{server}</span>
        <span className={INK}>{title.toUpperCase()}</span>
        <Image
          src={person.avatar}
          alt=""
          width={200}
          height={200}
          className="h-auto w-[25cqw] rounded-full border-[0.7cqw] border-black"
        />
        <span className={INK}>{person.name}</span>
      </div>
    </div>
  )
}
