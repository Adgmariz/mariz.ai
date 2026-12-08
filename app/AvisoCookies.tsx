'use client'

import { useEffect, useRef, useState } from 'react'
import { EVENTO_ABRIR, POLITICA, gravarEscolha, lerEscolha, type Escolha } from '@/lib/consentimento'
import s from './aviso-cookies.module.css'

// Aviso de cookies: barra embaixo (Aceitar, Avançado, X = recusar) e a janela "Avançado"
// com o interruptor. A escolha vale para o mariz.ai e o seusite.mariz.ai (cookie em .mariz.ai).
// O link "Cookies" do rodapé reabre a janela (abrirConfiguracoes em lib/consentimento.ts).
export function AvisoCookies({ ferramentas, aoEscolher }: { ferramentas: string; aoEscolher: () => void }) {
  const [escolha, setEscolha] = useState<Escolha | null | undefined>(undefined)
  const [janela, setJanela] = useState(false)
  const [ligado, setLigado] = useState(false)
  const salvar = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setEscolha(lerEscolha())
    const abrir = () => {
      setLigado(lerEscolha() === 'sim')
      setJanela(true)
    }
    window.addEventListener(EVENTO_ABRIR, abrir)
    return () => window.removeEventListener(EVENTO_ABRIR, abrir)
  }, [])

  useEffect(() => {
    if (!janela) return
    salvar.current?.focus({ preventScroll: true })
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setJanela(false)
    }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  }, [janela])

  function escolher(e: Escolha) {
    gravarEscolha(e)
    setEscolha(e)
    setJanela(false)
    aoEscolher()
  }

  const politica = (
    <a href={POLITICA} className={s.link}>
      Política de Cookies
    </a>
  )

  return (
    <>
      {escolha === null && (
        <div className={s.barra} role="region" aria-label="Aviso de cookies">
          <p className={s.texto}>
            Usamos cookies para medir as visitas e melhorar o site e os nossos anúncios. Você escolhe se aceita. {politica}.
          </p>
          <div className={s.acoes}>
            <button
              type="button"
              className={s.avancado}
              onClick={() => {
                setLigado(false)
                setJanela(true)
              }}
            >
              Avançado <span aria-hidden>›</span>
            </button>
            <button type="button" className={s.aceitar} onClick={() => escolher('sim')}>
              Aceitar
            </button>
          </div>
          <button type="button" className={s.x} aria-label="Fechar e recusar cookies" onClick={() => escolher('nao')}>
            ×
          </button>
        </div>
      )}

      {janela && (
        <div className={s.fundo} onClick={(e) => e.target === e.currentTarget && setJanela(false)}>
          <div className={s.janela} role="dialog" aria-modal="true" aria-labelledby="cookies-titulo">
            <button type="button" className={s.fecharJanela} aria-label="Fechar" onClick={() => setJanela(false)}>
              ×
            </button>
            <h2 id="cookies-titulo" className={s.titulo}>
              Configurações avançadas de privacidade
            </h2>

            <section className={s.grupo}>
              <h3>Cookies essenciais</h3>
              <p>Fazem o site funcionar e guardam a sua escolha sobre cookies. Ficam sempre ligados.</p>
            </section>

            <section className={`${s.grupo} ${s.comChave}`}>
              <div>
                <h3 id="cookies-medicao">Desempenho, marketing e outros cookies</h3>
                <p>
                  Medem as visitas e mostram o que funciona, com {ferramentas}. Assim melhoramos o site e os anúncios. Detalhes na{' '}
                  {politica}.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={ligado}
                aria-labelledby="cookies-medicao"
                className={`${s.chave} ${ligado ? s.chaveLigada : ''}`}
                onClick={() => setLigado((v) => !v)}
              >
                <span />
              </button>
            </section>

            <div className={s.rodapeJanela}>
              <button ref={salvar} type="button" className={s.aceitar} onClick={() => escolher(ligado ? 'sim' : 'nao')}>
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
