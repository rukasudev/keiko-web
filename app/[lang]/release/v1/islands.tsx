'use client'

import { prefersReduced } from '@/components/motion/count'
import { nearby } from '@/components/nearby'
import '@/components/discord/discord.module.css'
import type { DemoProps } from './release-demos'
import type { TourProps } from './tour'
import type { TryChatProps } from './try-chat'

export const Demo = nearby<DemoProps>(() => import('./release-demos'))
export const Tour = nearby<TourProps>(() => import('./tour'), {
  atOnce: prefersReduced,
})
export const TryChat = nearby<TryChatProps>(() => import('./try-chat'))
