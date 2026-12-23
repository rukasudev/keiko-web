import type { Person } from '@/components/discord/discord'

export const picture = (name: string) => `/release-v1/demos/${name}.png`

export const KEIKO: Person = {
  name: 'Keiko',
  avatar: picture('keiko'),
  bot: true,
}
export const BIA: Person = { name: 'Bia', avatar: picture('bia') }
export const CAIO: Person = { name: 'Caio', avatar: picture('caio') }
export const RAFA: Person = { name: 'Rafa', avatar: picture('rafa') }
