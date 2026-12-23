import { Missing } from '@/components/missing'
import { missingMetadata } from '@/lib/missing'

export function generateMetadata({
  params: { lang },
}: {
  params: { lang: string }
}) {
  return missingMetadata(lang)
}

export default function NotFound() {
  return <Missing />
}
