import { Props, releaseMetadata } from './meta'
import ReleasePage from './release-page'

export async function generateMetadata({ params: { lang } }: Props) {
  return releaseMetadata(lang)
}

export default function ReleaseV1({ params: { lang } }: Props) {
  return <ReleasePage lang={lang} />
}
