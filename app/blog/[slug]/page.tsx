import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SITE, htmlDoArtigo, jsonLd, lerArtigo, listarArtigos, perguntasDoArtigo } from '@/lib/blog'

export const dynamicParams = false

export function generateStaticParams() {
  return listarArtigos().map((a) => ({ slug: a.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = lerArtigo(params.slug)
  if (!a) return {}
  const url = `${SITE}/blog/${a.slug}`
  return {
    title: { absolute: a.tituloSeo },
    description: a.descricao,
    alternates: { canonical: `/blog/${a.slug}` },
    authors: [{ name: a.autor, url: SITE }],
    openGraph: {
      type: 'article',
      url,
      siteName: 'Mariz AI',
      title: a.tituloSeo,
      description: a.descricao,
      locale: 'pt_BR',
      publishedTime: a.publicado,
      modifiedTime: a.atualizado,
      authors: [SITE],
      images: [{ url: '/alexis_formatura.jpeg', alt: 'Alexis Mariz na formatura em Ciência da Computação, UFMG' }],
    },
  }
}

export default function PaginaArtigo({ params }: { params: { slug: string } }) {
  const a = lerArtigo(params.slug)
  if (!a) notFound()
  const url = `${SITE}/blog/${a.slug}`
  const perguntas = perguntasDoArtigo(a)
  const dados = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#artigo`,
        headline: a.titulo,
        description: a.descricao,
        inLanguage: 'pt-BR',
        url,
        mainEntityOfPage: url,
        image: `${SITE}/alexis_formatura.jpeg`,
        datePublished: a.publicado,
        dateModified: a.atualizado,
        author: { '@type': 'Person', name: a.autor, url: SITE },
        publisher: { '@type': 'Organization', name: 'Mariz AI', url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}/logo.svg` } },
      },
      ...(perguntas.length
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${url}#perguntas`,
              mainEntity: perguntas.map((p) => ({
                '@type': 'Question',
                name: p.pergunta,
                acceptedAnswer: { '@type': 'Answer', text: p.resposta },
              })),
            },
          ]
        : []),
    ],
  }
  return (
    <main className="blogColuna">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(dados) }} />
      <nav className="voltar">
        <Link href="/">← Mariz AI</Link> <span>/</span> <Link href="/blog">Blog</Link>
      </nav>
      <article className="artigo" dangerouslySetInnerHTML={{ __html: htmlDoArtigo(a) }} />
    </main>
  )
}
