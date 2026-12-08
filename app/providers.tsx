'use client'

import { Plus_Jakarta_Sans } from 'next/font/google'
import posthog from 'posthog-js'
import { PostHogProvider as PHProvider } from 'posthog-js/react'
import { useEffect } from 'react'
import { aplicarEscolha, definirModo } from '@/lib/medicao'
import { AvisoCookies } from './AvisoCookies'

const fonte = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--fonte-aviso' })

// GA4 + PostHog (lib/medicao.ts) e o aviso de cookies. Sem aceite, nada grava cookie de medição.
export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    definirModo('normal', 'mariz.ai')
  }, [])

  return (
    <PHProvider client={posthog}>
      {children}
      <div className={fonte.variable}>
        <AvisoCookies ferramentas="o Google Analytics e o PostHog" aoEscolher={aplicarEscolha} />
      </div>
    </PHProvider>
  )
}
