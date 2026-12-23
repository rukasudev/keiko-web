import { notFound } from 'next/navigation'
import { missingMetadata } from '@/lib/missing'

export const dynamic = 'force-dynamic'

export function generateMetadata({
  params: { lang },
}: {
  params: { lang: string }
}) {
  return missingMetadata(lang)
}

export default function Missing() {
  notFound()
}
