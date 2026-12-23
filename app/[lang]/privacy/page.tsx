import { LegalPage, legalMetadata } from '@/components/legal'
import type { Locale } from '@/dictionaries'

type Props = { params: { lang: Locale } }

export const generateMetadata = ({ params: { lang } }: Props) =>
  legalMetadata('privacy', lang)

export default function Page({ params: { lang } }: Props) {
  return <LegalPage text="privacy" lang={lang} />
}
