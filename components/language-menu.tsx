'use client'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FLAGS, Languages, TRIGGER } from './language-select'

export default function LanguageMenu({
  lang,
  title,
  names,
  onPick,
}: Languages & { onPick: (lang: string) => void }) {
  return (
    <Select defaultOpen value={lang} onValueChange={onPick}>
      <SelectTrigger aria-label={title} className={TRIGGER}>
        {FLAGS[lang]} <SelectValue>{names[lang]}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{title}</SelectLabel>
          {Object.keys(FLAGS).map((option) => (
            <SelectItem key={option} value={option}>
              {FLAGS[option]} {names[option]}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
