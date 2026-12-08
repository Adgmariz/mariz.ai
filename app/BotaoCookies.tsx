'use client'

import { abrirConfiguracoes } from '@/lib/consentimento'

// Link discreto "Cookies" do rodapé: reabre a janela de configurações do aviso.
export function BotaoCookies({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={abrirConfiguracoes}
      style={{ background: 'none', border: 0, padding: 0, font: 'inherit', color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 2, cursor: 'pointer' }}
    >
      Cookies
    </button>
  )
}
