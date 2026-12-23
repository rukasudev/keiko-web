import type { HomeCopy, Locale } from '@/dictionaries'
import { SITE_URL } from '@/lib/site'

const LENGTH = 'PT52S'

export const videoSchema = (
  lang: Locale,
  { line, videoAlt }: HomeCopy['release'],
  uploadDate: string,
) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: line,
  description: videoAlt,
  thumbnailUrl: `${SITE_URL}/videos/v1.${lang}.jpg`,
  contentUrl: `${SITE_URL}/videos/v1.${lang}.mp4`,
  duration: LENGTH,
  inLanguage: lang === 'pt' ? 'pt-BR' : 'en',
  uploadDate,
})
