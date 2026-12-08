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

export function htmlDoArtigo(a: Artigo): string {
  let html = marked.parse(a.markdown, { async: false }) as string
  // Data de atualização logo depois da linha do autor (primeiro parágrafo depois do título).
  const fimH1 = html.indexOf('</h1>')
  const fimP = html.indexOf('</p>', fimH1)
  if (fimH1 >= 0 && fimP >= 0) {
    const data = `<p class="data">Atualizado em <time datetime="${a.atualizado}">${a.atualizadoTexto}</time></p>`
    html = html.slice(0, fimP + 4) + data + html.slice(fimP + 4)
  }
  return html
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
