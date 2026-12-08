import type { MetadataRoute } from 'next'

const site = 'https://mariz.ai'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${site}/vibeflow`, changeFrequency: 'monthly', priority: 0.5 },
  ]
}
