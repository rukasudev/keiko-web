import type { Locale } from '@/dictionaries'
import { Day } from '../lazy'
import { COPY } from './copy'
import { momentsFor } from './moments'

export function KeikoDay({ lang }: { lang: Locale }) {
  return <Day copy={COPY[lang].day} moments={momentsFor(lang)} />
}
