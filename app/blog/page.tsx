import type { Metadata } from 'next'
import Link from 'next/link'
import { listarArtigos } from '@/lib/blog'

const titulo = 'Blog da Mariz AI'
const descricao =
  'Artigos da Mariz AI sobre agentes de IA, aplicativos, software, SaaS, automações e sites para empresas, do pequeno negócio ao sistema completo.'

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    url: 'https://mariz.ai/blog',
    siteName: 'Mariz AI',
    title: titulo,
    description: descricao,
    locale: 'pt_BR',
    images: [{ url: '/alexis_formatura.jpeg', alt: 'Alexis Mariz na formatura em Ciência da Computação, UFMG' }],
  },
}

export default function Blog() {
  const artigos = listarArtigos()
  return (
    <main className="blogColuna">
      <h1 className="blogTitulo">Blog</h1>
      <p className="blogSub">{descricao}</p>
      <ul className="blogLista">
        {artigos.map((a) => (
          <li key={a.slug}>
            <Link href={`/blog/${a.slug}`}>
              <strong>{a.titulo}</strong>
              <span>{a.descricao}</span>
              <small>Atualizado em {a.atualizadoTexto}</small>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
