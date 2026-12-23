import localFont from 'next/font/local'

const discord = localFont({
  src: './typefaces/noto-sans-latin.woff2',
  weight: '400 700',
  variable: '--font-discord',
  display: 'swap',
  preload: false,
})

const hand = localFont({
  src: './typefaces/caveat-latin.woff2',
  weight: '400 700',
  variable: '--font-hand',
  display: 'swap',
  preload: false,
})

export const pageFonts = `${discord.variable} ${hand.variable}`
