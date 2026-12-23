import Home from '@/components/home'
import { HomeShell } from '@/components/home/home-shell'
import { videoSchema } from '@/components/home/video-schema'
import { JsonLd } from '@/components/json-ld'
import { Locale, getHomeCopy } from '@/dictionaries'
import { V1_RELEASED_ON } from '@/lib/site'

export default async function HomePage({
  params: { lang },
}: {
  params: { lang: Locale }
}) {
  const copy = await getHomeCopy(lang)

  return (
    <HomeShell lang={lang}>
      {V1_RELEASED_ON && (
        <JsonLd data={videoSchema(lang, copy.release, V1_RELEASED_ON)} />
      )}
      <Home lang={lang} copy={copy} />
    </HomeShell>
  )
}
