'use client'

import { prefersReduced } from '@/components/motion/count'
import { nearby } from '@/components/nearby'
import '@/components/discord/discord.module.css'
import './day/day.module.css'

const late = { onLoad: true, atOnce: prefersReduced }

export const Live = nearby(() => import('./live'), late)
export const Welcome = nearby(() => import('./welcome'), late)
export const Roles = nearby(() => import('./roles'), late)
export const Panel = nearby(() => import('./panel'), late)
export const Day = nearby(() => import('./day/day'), late)
export const Setup = nearby(() => import('./setup'), late)
