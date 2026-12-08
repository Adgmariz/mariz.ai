// GA4 + PostHog com o aviso de cookies (lib/consentimento.ts). Mesmo arquivo no mariz.ai e no seusite.
// Modos:
//   normal: segue a escolha do aviso (sem escolha ou recusa = sem cookie; aceite = com cookie);
//   previa: prévia do site de um cliente: sempre sem cookie, URL e título trocados por "/previa";
//   fora:   páginas internas (CRM, curadoria): não mede nada.
import posthog from 'posthog-js'
import { GA_ID, POSTHOG_HOST, POSTHOG_KEY, lerEscolha } from './consentimento'

export type Modo = 'normal' | 'previa' | 'fora'

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
    __carregarPixel?: () => void
  }
}

const NEGADO = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }
const LIBERADO = { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' }

let iniciado = false
let modo: Modo = 'fora'
let nomeSite = ''
let fila: [string, Record<string, unknown>][] = []

const comCookie = () => modo === 'normal' && lerEscolha() === 'sim'

// Tira dos eventos o que pode identificar alguém: o texto pronto dos links do WhatsApp
// (leva o nome do negócio) e, na prévia, o endereço e o título (levam o nome do cliente).
function limpar<T>(dados: T): T {
  let s = JSON.stringify(dados).replace(/([?&])text=[^&"\\\s]*/g, '$1text=_')
  if (modo === 'previa') {
    const caminho = location.pathname
    if (caminho.length > 1) s = s.split(caminho).join('/previa')
    if (document.title) s = s.split(JSON.stringify(document.title).slice(1, -1)).join('Prévia do site')
  }
  return JSON.parse(s)
}

function iniciar() {
  iniciado = true
  const cookie = comCookie()

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }
  window.gtag('consent', 'default', cookie ? LIBERADO : NEGADO)
  // Na prévia, o endereço e o título levam o nome do cliente: vão trocados por "/previa".
  const previa = { page_location: `${location.origin}/previa`, page_title: 'Prévia do site', page_referrer: '' }
  if (modo === 'previa') window.gtag('set', previa)
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, modo === 'previa' ? previa : {})
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)

  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    persistence: cookie ? 'localStorage+cookie' : 'memory',
    cross_subdomain_cookie: true,
    capture_pageview: 'history_change',
    capture_pageleave: true,
    autocapture: modo !== 'previa',
    disable_session_recording: modo === 'previa',
    before_send: (ev) =>
      modo === 'fora' || !ev
        ? null
        : { ...ev, properties: limpar(ev.properties), ...(ev.$set ? { $set: limpar(ev.$set) } : {}), ...(ev.$set_once ? { $set_once: limpar(ev.$set_once) } : {}) },
    loaded: (ph) => ph.register({ site: nomeSite }),
  })

  if (cookie) window.__carregarPixel?.()
  const pendentes = fila
  fila = []
  for (const [n, p] of pendentes) rastrear(n, p)
}

// Chamado pelo componente de medição a cada troca de página.
export function definirModo(m: Modo, site: string) {
  modo = m
  nomeSite = site
  ;(window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = m === 'fora'
  if (m === 'fora') return
  if (!iniciado) iniciar()
}

// Chamado quando a pessoa aceita ou recusa no aviso.
export function aplicarEscolha() {
  if (!iniciado || modo !== 'normal') return
  const cookie = comCookie()
  window.gtag?.('consent', 'update', cookie ? LIBERADO : NEGADO)
  posthog.set_config({ persistence: cookie ? 'localStorage+cookie' : 'memory' })
  if (cookie) window.__carregarPixel?.()
}

// Evento de funil para o GA4 e o PostHog. Nunca mande nome, e-mail ou telefone aqui.
export function rastrear(nome: string, props: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  if (!iniciado) {
    fila.push([nome, props])
    return
  }
  if (modo === 'fora') return
  window.gtag?.('event', nome, props)
  posthog.capture(nome, props)
}
