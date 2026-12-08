import { IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import Link from 'next/link'
import type { Viewport } from 'next'
import './blog.css'
import { BotaoCookies } from '../BotaoCookies'

// viewport-fit=cover: a barra fixa do celular usa a safe-area do iPhone.
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

const texto = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--fonte-texto' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--fonte-mono' })

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`blog ${texto.variable} ${mono.variable}`}>
      <div className="blogTopo">
        <header className="blogCabecalho">
          <Link href="/" className="blogMarca">
            <img src="/icone-claro.svg" alt="" width={34} height={34} />
            Mariz AI
          </Link>
          <nav className="blogNav">
            <Link href="/blog">Blog</Link>
            <Link href="/">Início</Link>
          </nav>
        </header>
      </div>
      {children}
      <footer className="blogRodape">
        <div className="blogRodapeLargura">
          <Link href="/" className="blogMarca">
            <img src="/logo.svg" alt="" width={30} height={30} />
            Mariz AI
          </Link>
          <span>© {new Date().getFullYear()} · MARIZ TECNOLOGIA E INTELIGENCIA ARTIFICIAL LTDA · CNPJ 65.123.113/0001-20 · <BotaoCookies /></span>
        </div>
      </footer>
    </div>
  )
}
