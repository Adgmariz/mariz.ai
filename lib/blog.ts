import fs from 'node:fs'
import path from 'node:path'
import { Marked } from 'marked'

// Artigos do blog: um .md por artigo em content/blog/, com um cabeçalho simples (chave: valor) entre linhas "---".
// Título, título SEO, descrição e datas ficam nesse cabeçalho, fáceis de trocar.

export const SITE = 'https://mariz.ai'
const PASTA = path.join(process.cwd(), 'content', 'blog')

export type Artigo = {
  slug: string
  titulo: string
  tituloSeo: string
  descricao: string
  autor: string
  publicado: string // AAAA-MM-DD
  atualizado: string // AAAA-MM-DD
  atualizadoTexto: string // ex.: "8 de dezembro de 2026"
  precosConferidos: string
  markdown: string
}

export type Pergunta = { pergunta: string; resposta: string }

function lerArquivo(arquivo: string): Artigo {
  const bruto = fs.readFileSync(path.join(PASTA, arquivo), 'utf8')
  const m = bruto.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!m) throw new Error(`Cabeçalho ausente em ${arquivo}`)
  const dados: Record<string, string> = {}
  for (const linha of m[1].split('\n')) {
    const i = linha.indexOf(':')
    if (i > 0) dados[linha.slice(0, i).trim()] = linha.slice(i + 1).trim()
  }
  return { ...(dados as Omit<Artigo, 'markdown'>), markdown: m[2] }
}

export function listarArtigos(): Artigo[] {
  return fs
    .readdirSync(PASTA)
    .filter((f) => f.endsWith('.md'))
    .map(lerArquivo)
    .sort((a, b) => b.publicado.localeCompare(a.publicado))
}

export function lerArtigo(slug: string): Artigo | undefined {
  return listarArtigos().find((a) => a.slug === slug)
}

const marked = new Marked({
  gfm: true,
  breaks: true, // no FAQ, a resposta vem na linha de baixo da pergunta
  renderer: {
    link({ href, title, tokens }) {
      const texto = this.parser.parseInline(tokens)
      const t = title ? ` title="${title}"` : ''
      // e-mails de exemplo (contato@seunegocio.com.br) ficam como texto, sem link
      if (href.startsWith('mailto:')) return texto
      if (/^https:\/\/seusite\.mariz\.ai\//.test(href)) {
        const classe = /utm_content=previa/.test(href) ? 'botao' : 'botao botaoSecundario'
        return `<a class="${classe}" href="${href}"${t}>${texto}</a>`
      }
      if (/^https?:\/\//.test(href) && !/^https:\/\/mariz\.ai(\/|$)/.test(href)) {
        return `<a href="${href}"${t} target="_blank" rel="noopener">${texto}</a>`
      }
      return `<a href="${href}"${t}>${texto}</a>`
    },
  },
  hooks: {
    postprocess(html) {
      return (
        html
          // tabelas com rolagem horizontal no celular
          .replace(/<table>/g, '<div class="tabela"><table>')
          .replace(/<\/table>/g, '</table></div>')
          // parágrafo só com botões vira um grupo de botões
          .replace(/<p>((?:\s*<a class="botao[^"]*"[^>]*>[^<]*<\/a>\s*·?)+)\s*<\/p>/g, (_, links: string) =>
            `<div class="botoes">${links.replace(/<\/a>\s*·\s*/g, '</a>')}</div>`,
          )
      )
    },
  },
})

// Quadro do autor: entra no lugar da linha "*Por Alexis Mariz, da Mariz AI. Preços ...*" (primeiro parágrafo depois do
// título). A frase dos preços continua vindo do .md; a data vem do cabeçalho (atualizado / atualizadoTexto).
function quadroDoAutor(a: Artigo, linhaAutor: string): string {
  const texto = linhaAutor.replace(/<[^>]+>/g, '').trim()
  const precos = texto.replace(/^Por [^.]*\.\s*/, '') // "Preços de mercado conferidos em ..."
  return `<div class="autor">
<span class="autorFoto"><img src="/alexis_formatura.jpeg" alt="Alexis Mariz" width="254" height="452" /></span>
<div class="autorTexto">
<strong>Por ${a.autor}</strong>
<span>Cientista da computação pela UFMG · Mariz AI</span>
<span class="autorData">Atualizado em <time datetime="${a.atualizado}">${a.atualizadoTexto}</time></span>${precos ? `\n<span class="autorPrecos">${precos}</span>` : ''}
</div>
</div>`
}

// Infográfico "O trabalho invisível de pôr um site no ar": entra logo depois da lista com esse trabalho, na seção de IA.
const TRABALHO_INVISIVEL = [
  'Comprar o domínio e deixar no seu nome',
  'Configurar o DNS (apontar o domínio para o site)',
  'Ativar o HTTPS, o cadeado de site seguro',
  'Escolher e pagar a hospedagem',
  'Ajustar a versão do celular',
  'Deixar o site rápido no 4G',
  'Cadastrar o site no Google e no Bing',
  'Escrever textos que fazem a pessoa chamar',
  'Botão do WhatsApp no lugar certo',
  'Ajustes e manutenção',
  'Renovar o domínio todo ano',
]

function infograficoTrabalhoInvisivel(): string {
  const linhas = TRABALHO_INVISIVEL.map(
    (t) =>
      `<li><span class="infoTarefa">${t}</span><span class="infoVoce">você faz</span><span class="infoEquipe">a equipe faz</span></li>`,
  ).join('')
  return `<figure class="infografico" aria-labelledby="info-titulo">
<figcaption id="info-titulo"><strong>O trabalho invisível de pôr um site no ar</strong><span>Quem faz cada tarefa: se você fizer sozinho, com uma ferramenta ou com IA, ou com a Mariz AI.</span></figcaption>
<div class="infoCabecalho" aria-hidden="true"><span></span><span>Se você fizer sozinho</span><span>Com a Mariz AI</span></div>
<ul>${linhas}</ul>
<p class="infoRodape">Sozinho: ${TRABALHO_INVISIVEL.length} tarefas suas. Com a Mariz AI: você conta o básico e aprova.</p>
</figure>`
}

export function htmlDoArtigo(a: Artigo): string {
  let html = marked.parse(a.markdown, { async: false }) as string
  const fimH1 = html.indexOf('</h1>')
  if (fimH1 >= 0) {
    const ini = html.indexOf('<p>', fimH1)
    const fim = html.indexOf('</p>', ini)
    const linha = ini >= 0 && fim >= 0 ? html.slice(ini + 3, fim) : ''
    if (/^<em>Por /.test(linha)) html = html.slice(0, ini) + quadroDoAutor(a, linha) + html.slice(fim + 4)
    else html = html.slice(0, fimH1 + 5) + quadroDoAutor(a, '') + html.slice(fimH1 + 5)
  }
  const ancora = html.indexOf('trabalho invisível de pôr um site no ar')
  if (ancora >= 0) {
    const fimLista = html.indexOf('</ul>', ancora)
    if (fimLista >= 0) html = html.slice(0, fimLista + 5) + infograficoTrabalhoInvisivel() + html.slice(fimLista + 5)
  }
  return html
}

export function utm(slug: string, conteudo: string): string {
  return `https://seusite.mariz.ai/?utm_source=blog&utm_medium=organico&utm_campaign=${slug}&utm_content=${conteudo}`
}

// Perguntas do FAQ: parágrafos "**Pergunta**\nResposta" depois de "## Perguntas frequentes".
export function perguntasDoArtigo(a: Artigo): Pergunta[] {
  const i = a.markdown.indexOf('## Perguntas frequentes')
  if (i < 0) return []
  const resto = a.markdown.slice(i + 2)
  const fim = resto.search(/\n## /)
  const secao = fim >= 0 ? resto.slice(0, fim) : resto
  const perguntas: Pergunta[] = []
  const re = /^\*\*(.+?)\*\*\n(.+)$/gm
  let m: RegExpExecArray | null
  while ((m = re.exec(secao))) perguntas.push({ pergunta: m[1].trim(), resposta: m[2].trim() })
  return perguntas
}

export function jsonLd(dados: unknown): string {
  return JSON.stringify(dados).replace(/</g, '\\u003c')
}
