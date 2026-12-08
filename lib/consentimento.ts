// Aviso de cookies (LGPD), igual no mariz.ai e no seusite.mariz.ai.
// A escolha fica no cookie "mariz_cookies" em .mariz.ai, então vale nos dois sites.
// "sim" = aceitou desempenho/marketing; "nao" = recusou ou fechou no X. Sem cookie = ainda não escolheu.
// Antes do aceite (e na recusa) o GA4 roda com Consent Mode v2 negado e o PostHog só na memória: nenhum cookie de medição.

export const GA_ID = 'G-6BL6H7GLZK'
export const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? 'phc_KaN6B2UkRzQazJdl2nSLc2hBLb1ccozxRSVPuuwQn8e'
export const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com'
export const POLITICA = 'https://mariz.ai/privacidade'

const COOKIE = 'mariz_cookies'
export const EVENTO_MUDOU = 'mariz:cookies'
export const EVENTO_ABRIR = 'mariz:abrir-cookies'

export type Escolha = 'sim' | 'nao'

export function lerEscolha(): Escolha | null {
  if (typeof document === 'undefined') return null
  const m = document.cookie.match(/(?:^|;\s*)mariz_cookies=(sim|nao)/)
  return m ? (m[1] as Escolha) : null
}

function dominio() {
  const h = location.hostname
  return h === 'mariz.ai' || h.endsWith('.mariz.ai') ? '; domain=.mariz.ai' : ''
}

export function gravarEscolha(e: Escolha) {
  const seguro = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${COOKIE}=${e}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax${dominio()}${seguro}`
  if (e === 'nao') apagarCookiesDeMedicao()
  window.dispatchEvent(new CustomEvent(EVENTO_MUDOU, { detail: e }))
}

// Na recusa depois de um aceite: tira os cookies do GA, do PostHog e da Meta que já existiam.
function apagarCookiesDeMedicao() {
  const nomes = document.cookie.split(/;\s*/).map((c) => c.split('=')[0]).filter((n) => /^(_ga|_gid|_fbp|_fbc|ph_)/.test(n))
  for (const n of nomes) {
    for (const d of ['', '; domain=.mariz.ai', `; domain=${location.hostname}`]) {
      document.cookie = `${n}=; path=/; max-age=0${d}`
    }
  }
  try {
    for (const k of Object.keys(localStorage)) if (k.startsWith('ph_')) localStorage.removeItem(k)
  } catch { /* sem localStorage */ }
}

// Link "Cookies" do rodapé: reabre a janela de configurações.
export function abrirConfiguracoes() {
  window.dispatchEvent(new Event(EVENTO_ABRIR))
}
