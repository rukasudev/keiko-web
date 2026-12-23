import { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Locale, getDictionary, isLocale } from '@/dictionaries'
import { missingMetadata } from '@/lib/missing'
import { pageMetadata } from '@/lib/site'
import '../../styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

type Props = {
  params: { lang: Locale }
  children: React.ReactNode
}

export async function generateMetadata({
  params: { lang },
}: Pick<Props, 'params'>): Promise<Metadata> {
  if (!isLocale(lang)) return missingMetadata(lang)

  const { title, description, releaseV1 } = await getDictionary(lang)

  return {
    ...pageMetadata({
      lang,
      title,
      description,
      imageAlt: releaseV1.hero.imageAlt,
    }),
    creator: 'rukasudev',
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: [{ url: '/apple-icon.png', sizes: '180x180' }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 },
    },
  }
}

export function generateStaticParams() {
  return [{ lang: 'pt' }, { lang: 'en' }]
}

export default function LangLayout({ children, params: { lang } }: Props) {
  return (
    <html
      lang={lang === 'pt' ? 'pt-BR' : 'en'}
      className={`${inter.variable} motion-safe:scroll-smooth`}
    >
      <body className="font-inter tracking-tight antialiased">
        <div className="flex min-h-screen flex-col overflow-hidden supports-[overflow:clip]:overflow-clip">
          {children}
        </div>
      </body>
    </html>
  )
}
