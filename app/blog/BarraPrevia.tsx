'use client'

import { useEffect, useState } from 'react'

// Barra fixa no rodapé (telas estreitas): aparece depois de ~30% do artigo e some perto dos botões finais.
export default function BarraPrevia({ href }: { href: string }) {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    let agendado = false
    const medir = () => {
      agendado = false
      const artigo = document.querySelector<HTMLElement>('.artigo')
      if (!artigo) return
      const topo = artigo.getBoundingClientRect().top + window.scrollY
      const passou = window.scrollY > topo + artigo.offsetHeight * 0.3
      const grupos = artigo.querySelectorAll<HTMLElement>('.botoes')
      const final = grupos[grupos.length - 1]
      const pertoDoFim = final ? final.getBoundingClientRect().top < window.innerHeight + 120 : false
      setVisivel(passou && !pertoDoFim)
    }
    const aoRolar = () => {
      if (!agendado) {
        agendado = true
        requestAnimationFrame(medir)
      }
    }
    medir()
    window.addEventListener('scroll', aoRolar, { passive: true })
    window.addEventListener('resize', aoRolar)
    return () => {
      window.removeEventListener('scroll', aoRolar)
      window.removeEventListener('resize', aoRolar)
    }
  }, [])

  return (
    <div className={`barraPrevia${visivel ? ' barraVisivel' : ''}`} aria-hidden={!visivel}>
      <a href={href} tabIndex={visivel ? 0 : -1}>
        Ver prévia grátis do meu site
      </a>
    </div>
  )
}
