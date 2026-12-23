import { NextRequest, NextResponse } from 'next/server'
import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'
import { SUPPORT_URL, inviteUrl } from '@/lib/site'

const defaultLocale = 'en'
const locales = ['pt', 'en']
const SAVED = 'userLang'
const YEAR = 60 * 60 * 24 * 365

function getLocale(request: NextRequest): string {
  try {
    const acceptedLanguage = request.headers.get('accept-language')
    if (!acceptedLanguage) return defaultLocale

    const headers = { 'accept-language': acceptedLanguage }
    const languages = new Negotiator({ headers }).languages()
    const filteredLanguages = languages.filter((lang) => lang !== '*')

    if (filteredLanguages.length === 0) return defaultLocale

    return match(filteredLanguages, locales, defaultLocale)
  } catch {
    return defaultLocale
  }
}

function varied(response: NextResponse) {
  response.headers.append('Vary', 'Accept-Language, Cookie')
  return response
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.includes('.')) {
    return NextResponse.next()
  }

  if (pathname.startsWith('/api')) {
    return NextResponse.next()
  }

  if (pathname.includes('/invite')) {
    const source = request.nextUrl.searchParams.get('source')
    return NextResponse.redirect(inviteUrl(source || 'short-link'))
  }

  if (pathname.includes('/support')) {
    return NextResponse.redirect(SUPPORT_URL)
  }

  // /en → redirect 301 to / (eliminated as a standalone route); English becomes the saved choice
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.replace(/^\/en/, '') || '/'
    const response = NextResponse.redirect(url, 301)
    response.cookies.set(SAVED, 'en', {
      path: '/',
      maxAge: YEAR,
      sameSite: 'lax',
    })
    return response
  }

  // /pt → serve PT content
  if (pathname === '/pt' || pathname.startsWith('/pt/')) {
    return NextResponse.next()
  }

  // Any path without locale → the saved choice or the browser's, EN served in place
  const saved = request.cookies.get(SAVED)?.value
  const locale = saved && locales.includes(saved) ? saved : getLocale(request)
  const page = pathname === '/' ? '' : pathname
  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${page}`
  if (locale !== defaultLocale) {
    return varied(NextResponse.redirect(url, 307))
  }
  return varied(NextResponse.rewrite(url))
}

export const config = {
  matcher: ['/((?!_next).*)'],
}
