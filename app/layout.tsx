import type { Metadata } from 'next'
import './globals.css'
import { PostHogProvider } from './providers'

const site = 'https://mariz.ai'
const titulo = 'Mariz AI · Agentes e produtos com inteligência artificial'
const descricao =
  'A Mariz AI é uma empresa de tecnologia que cria agentes de inteligência artificial, automações e sites para empresas, de pequenos negócios a sistemas sob medida.'

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: titulo,
  description: descricao,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: site,
    siteName: 'Mariz AI',
    title: titulo,
    description: descricao,
    locale: 'pt_BR',
    images: [{ url: '/alexis_formatura.jpeg', alt: 'Alexis Mariz na formatura em Ciência da Computação, UFMG' }],
  },
  robots: { index: true, follow: true },
}

const dadosEstruturados = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${site}/#organizacao`,
      name: 'Mariz AI',
      legalName: 'MARIZ TECNOLOGIA E INTELIGENCIA ARTIFICIAL LTDA',
      taxID: '65.123.113/0001-20',
      url: site,
      logo: `${site}/logo.svg`,
      founder: { '@id': `${site}/#alexis` },
      sameAs: ['https://www.instagram.com/oficialmariz.ai/'],
    },
    {
      '@type': 'Person',
      '@id': `${site}/#alexis`,
      name: 'Alexis Mariz',
      url: site,
      image: `${site}/alexis_formatura.jpeg`,
      jobTitle: 'Cientista da computação',
      description:
        'Cientista da computação pela UFMG. Constrói produtos e agentes com inteligência artificial.',
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidade Federal de Minas Gerais' },
      worksFor: { '@id': `${site}/#organizacao` },
      knowsAbout: ['Inteligência artificial', 'Agentes de IA', 'Programação com IA'],
    },
    {
      '@type': 'WebSite',
      '@id': `${site}/#site`,
      url: site,
      name: 'Mariz AI',
      inLanguage: 'pt-BR',
      publisher: { '@id': `${site}/#organizacao` },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados).replace(/</g, '\\u003c') }}
        />
        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  )
}
