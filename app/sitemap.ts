import { MetadataRoute } from 'next'
import { languagesFor, pageUrl } from '@/lib/site'

const PAGES = [
  { path: '', changeFrequency: 'weekly', priority: 1 },
  { path: '/release/v1', changeFrequency: 'monthly', priority: 0.8 },
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, changeFrequency, priority }) =>
    (['en', 'pt'] as const).map((lang) => ({
      url: pageUrl(lang, path),
      changeFrequency,
      priority,
      alternates: { languages: languagesFor(path) },
    })),
  )
}
