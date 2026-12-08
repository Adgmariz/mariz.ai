import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import Link from 'next/link'
import { BotaoCookies } from '../BotaoCookies'
import s from './privacidade.module.css'

// Política de Cookies dos dois sites (mariz.ai e seusite.mariz.ai). Fora do sitemap e com noindex:
// é uma página de consulta, aberta pelo aviso de cookies e pelos rodapés.

export const metadata: Metadata = {
  title: 'Política de Cookies · Mariz AI',
  description: 'Quais cookies a Mariz AI usa, para quê e como mudar a sua escolha.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/privacidade' },
}

const texto = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--fonte-texto' })

export default function Privacidade() {
  return (
    <main className={`${s.pagina} ${texto.variable}`}>
      <header className={s.topo}>
        <Link href="/" className={s.marca}>
          <img src="/icone-claro.svg" alt="" width={30} height={30} />
          Mariz AI
        </Link>
      </header>

      <article className={s.texto}>
        <h1>Política de Cookies</h1>
        <p className={s.data}>Atualizada em 8 de dezembro de 2026. Vale para mariz.ai e seusite.mariz.ai.</p>

        <p>
          Cookies são pequenos arquivos que o site guarda no seu navegador. A gente usa poucos, e os de medição só
          com a sua permissão. A sua escolha vale para os dois sites e fica guardada por 1 ano.
        </p>

        <h2>Essenciais (sempre ligados)</h2>
        <p>
          <strong>mariz_cookies</strong>: guarda se você aceitou ou recusou os cookies de medição, para o aviso não
          aparecer de novo a cada página. Sem ele, não dá para respeitar a sua escolha.
        </p>

        <h2>Desempenho, marketing e outros (só com o seu aceite)</h2>
        <ul>
          <li>
            <strong>Google Analytics</strong> (Google): conta as visitas, as páginas vistas e de onde as pessoas
            chegaram. Cookies <code>_ga</code> e <code>_ga_*</code>, por até 2 anos.
          </li>
          <li>
            <strong>PostHog</strong>: mostra como o site é usado, como cliques e páginas, para a gente entender o
            que funciona. Cookie <code>ph_*</code> e o armazenamento do navegador, por até 1 ano.
          </li>
          <li>
            <strong>Pixel da Meta</strong> (Facebook e Instagram), só nas páginas de venda do seusite.mariz.ai:
            mede o resultado dos nossos anúncios. Cookie <code>_fbp</code>, por até 3 meses.
          </li>
        </ul>
        <p>
          Sem o seu aceite, nenhum desses cookies é gravado. O Google Analytics e o PostHog ainda recebem uma
          contagem sem cookie, que não identifica o seu navegador de uma visita para outra. O Pixel da Meta nem
          carrega.
        </p>
        <p>
          Não vendemos os seus dados e não mandamos para essas ferramentas o seu nome, e-mail ou telefone.
        </p>

        <h2>Como mudar a sua escolha</h2>
        <p>
          A qualquer momento, pelo link “Cookies” no rodapé dos sites ou aqui: <BotaoCookies />. Você também pode
          apagar os cookies nas configurações do seu navegador.
        </p>

        <h2>Contato</h2>
        <p>
          MARIZ TECNOLOGIA E INTELIGENCIA ARTIFICIAL LTDA, CNPJ 65.123.113/0001-20. Dúvidas sobre os seus dados:
          mande uma mensagem para{' '}
          <a href="https://www.instagram.com/oficialmariz.ai/" target="_blank" rel="noopener noreferrer">
            @oficialmariz.ai
          </a>{' '}
          no Instagram.
        </p>
      </article>
    </main>
  )
}
