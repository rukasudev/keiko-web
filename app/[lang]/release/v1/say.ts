'use client'

import { I18nContext } from '@/providers/i18nProvider'
import { useContext, useEffect, useState } from 'react'

export function useSay() {
  const { verbs } = useContext(I18nContext).i18n
  const [touch, setTouch] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(pointer: coarse)')
    const update = () => setTouch(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  const verb: string = touch ? verbs.tap : verbs.click
  return (text: string) =>
    text.replace(/\$Tap/g, verb).replace(/\$tap/g, verb.toLowerCase())
}
