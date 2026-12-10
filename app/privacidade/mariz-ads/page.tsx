import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import Link from 'next/link'
import s from '../privacidade.module.css'

// Política de privacidade dos apps internos da Mariz AI nas APIs da Meta (app "Mariz Ads").
// É a URL pedida pela Meta em Configurações do app > Básico. Fora do sitemap e com noindex.

export const metadata: Metadata = {
  title: 'Política de Privacidade dos aplicativos · Mariz AI',
  description: 'Quais dados o aplicativo Mariz Ads acessa nas APIs da Meta, para quê e como pedir a exclusão.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/privacidade/mariz-ads' },
}

const texto = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--fonte-texto' })

export default function PrivacidadeApps() {
  return (
    <main className={`${s.pagina} ${texto.variable}`}>
      <header className={s.topo}>
        <Link href="/" className={s.marca}>
          <img src="/icone-claro.svg" alt="" width={30} height={30} />
          Mariz AI
        </Link>
      </header>

      <article className={s.texto}>
        <h1>Política de Privacidade do aplicativo Mariz Ads</h1>
        <p className={s.data}>Atualizada em 10 de dezembro de 2026.</p>

        <p>
          O <strong>Mariz Ads</strong> é um aplicativo interno da MARIZ TECNOLOGIA E INTELIGENCIA ARTIFICIAL LTDA
          (CNPJ 65.123.113/0001-20), a Mariz AI. Ele usa as APIs da Meta (Marketing API) só para criar, acompanhar e
          ajustar os anúncios da própria Mariz AI. Não é oferecido ao público, não tem login para terceiros e não
          acessa contas de outras pessoas ou empresas.
        </p>

        <h2>1. Quais dados o aplicativo acessa</h2>
        <ul>
          <li>
            Dados da conta de anúncios da Mariz AI: campanhas, conjuntos, anúncios, orçamentos, gastos e resultados
            (impressões, cliques e conversões).
          </li>
          <li>
            Dados da Página do Facebook e da conta do Instagram da Mariz AI, só o necessário para publicar os
            anúncios em nome delas.
          </li>
          <li>
            Números agregados do Pixel (conjunto de dados) da Mariz AI, como a quantidade de compras atribuídas aos
            anúncios.
          </li>
        </ul>
        <p>
          O aplicativo <strong>não</strong> recebe nome, e-mail, telefone ou qualquer dado pessoal de quem vê ou
          clica nos anúncios. Os relatórios da Meta chegam agregados.
        </p>

        <h2>2. Para que usamos</h2>
        <p>
          Somente para gerenciar e medir os anúncios da Mariz AI: criar anúncios, pausar o que não funciona, ajustar
          orçamentos dentro de limites definidos pela empresa e acompanhar o custo por venda.
        </p>

        <h2>3. Compartilhamento</h2>
        <p>
          Não vendemos, alugamos nem compartilhamos esses dados com terceiros. Eles ficam entre a Meta, que os
          fornece, e a Mariz AI.
        </p>

        <h2>4. Armazenamento e segurança</h2>
        <p>
          Os dados ficam em servidor próprio da Mariz AI, com acesso restrito. A chave de acesso às APIs da Meta é
          guardada de forma protegida e não é publicada.
        </p>

        <h2>5. Por quanto tempo guardamos</h2>
        <p>
          Os relatórios de desempenho dos anúncios são guardados enquanto forem úteis para a gestão das campanhas,
          por até 5 anos, e depois apagados.
        </p>

        <h2>6. Exclusão de dados e seus direitos</h2>
        <p>
          Se você acredita que algum dado seu foi tratado por este aplicativo, ou quer pedir acesso, correção ou
          exclusão, escreva para <a href="mailto:alexis@mariz.ai">alexis@mariz.ai</a>. Respondemos em até 15 dias,
          conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).
        </p>

        <h2>7. Contato</h2>
        <p>
          MARIZ TECNOLOGIA E INTELIGENCIA ARTIFICIAL LTDA, CNPJ 65.123.113/0001-20. E-mail:{' '}
          <a href="mailto:alexis@mariz.ai">alexis@mariz.ai</a>.
        </p>
        <p>
          Os dados de quem visita os nossos sites (cookies e Pixel) estão na nossa{' '}
          <Link href="/privacidade">Política de Cookies</Link>.
        </p>
      </article>
    </main>
  )
}
