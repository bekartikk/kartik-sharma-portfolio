import { MetadataRoute } from 'next'
import { getSiteUrl } from '@/data/metadata'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  if (!baseUrl) {
    return [];
  }

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    }
  ]
}
