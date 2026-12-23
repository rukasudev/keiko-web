/* eslint-disable @typescript-eslint/no-explicit-any */
import 'server-only'
import { notFound } from 'next/navigation'

export interface Dictionary {
  [key: string]: any
}

const dictionaries = {
  en: () => import('./en.json').then((module) => module.default),
  pt: () => import('./pt.json').then((module) => module.default),
}

const homes = {
  en: () => import('./home.en.json').then((module) => module.default),
  pt: () => import('./home.pt.json').then((module) => module.default),
}

export type Locale = keyof typeof dictionaries

export const isLocale = (locale: string) => locale in dictionaries

export const getDictionary = async (locale: Locale) =>
  isLocale(locale) ? dictionaries[locale]() : notFound()

export type HomeCopy = Awaited<ReturnType<(typeof homes)['pt']>>

export const getHomeCopy = async (locale: Locale): Promise<HomeCopy> =>
  locale in homes ? homes[locale]() : notFound()
