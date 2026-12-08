import fs from 'node:fs'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { lerArtigo, listarArtigos } from '@/lib/blog'

// Capa de compartilhamento (1200x630). O título vem do mesmo .md do artigo (content/blog/), então trocar o ano lá troca aqui.
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Capa do artigo do blog da Mariz AI'

export function generateStaticParams() {
  return listarArtigos().map((a) => ({ slug: a.slug }))
}

async function fonte(peso: number): Promise<ArrayBuffer | null> {
  // Sem user-agent, o Google Fonts devolve TTF (o gerador de imagem não lê WOFF2).
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@${peso}`)).text()
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1]
    return url ? await (await fetch(url)).arrayBuffer() : null
  } catch {
    return null
  }
}

export default async function Imagem({ params }: { params: { slug: string } }) {
  const a = lerArtigo(params.slug)
  const titulo = a?.titulo ?? 'Blog da Mariz AI'
  const icone = fs.readFileSync(path.join(process.cwd(), 'public', 'icone-claro.svg'))
  const iconeSrc = `data:image/svg+xml;base64,${icone.toString('base64')}`
  const [f800, f500] = await Promise.all([fonte(800), fonte(500)])
  const fonts = [
    ...(f800 ? [{ name: 'Jakarta', data: f800, weight: 800 as const, style: 'normal' as const }] : []),
    ...(f500 ? [{ name: 'Jakarta', data: f500, weight: 500 as const, style: 'normal' as const }] : []),
  ]
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0033a0',
          color: '#fff',
          padding: '64px 72px',
          fontFamily: 'Jakarta',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <img src={iconeSrc} width={64} height={64} style={{ borderRadius: 14 }} />
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.01em' }}>Mariz AI</div>
          <div
            style={{
              marginLeft: 12,
              fontSize: 22,
              fontWeight: 500,
              padding: '6px 16px',
              borderRadius: 10,
              background: 'rgba(255,255,255,0.14)',
            }}
          >
            Blog
          </div>
        </div>
        <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.045em', maxWidth: 1000 }}>
          {titulo}
        </div>
        <div style={{ display: 'flex', fontSize: 28, fontWeight: 500, color: 'rgba(255,255,255,0.82)' }}>
          Por {a?.autor ?? 'Alexis Mariz'} · mariz.ai/blog
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
