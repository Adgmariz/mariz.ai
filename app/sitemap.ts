import type { MetadataRoute } from 'next'
import { listarArtigos } from '@/lib/blog'

const site = 'https://mariz.ai'

export default function sitemap(): MetadataRoute.Sitemap {
  const artigos = listarArtigos()
  const maisRecente = artigos.map((a) => a.atualizado).sort().pop()
  return [
    { url: `${site}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${site}/blog`, lastModified: maisRecente, changeFrequency: 'monthly', priority: 0.6 },
    ...artigos.map((a) => ({
      url: `${site}/blog/${a.slug}`,
      lastModified: a.atualizado,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
