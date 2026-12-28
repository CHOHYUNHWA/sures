import type { MetadataRoute } from 'next'
import { SITE_PATHS, SITE_URL } from '@/lib/seo'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PATHS.map((path) => ({ url: new URL(path, SITE_URL).toString() }))
}
