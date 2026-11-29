import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from 'prism'
import { links } from '../data/site'
import { useLang } from '../lib/i18n'

// Convite fixo no pé da tela, só no celular (o CSS esconde no desktop, onde a navbar já mostra o botão).
// Aparece depois do hero e some onde já existe outro convite à vista: seção Discord e rodapé.
export function StickyJoin() {
  const { c } = useLang()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const targets = ['.hero', '#discord', '#rodape']
      .map((s) => document.querySelector(s))
      .filter((el): el is Element => el !== null)
    const inView = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target)
        else inView.delete(e.target)
      }
      setShow(inView.size === 0)
    }, { rootMargin: '-100px 0px 0px 0px' }) // o que está atrás da navbar fixa não conta como visível
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  // o axolote que anda no rodapé sobe junto pra não ficar escondido atrás da barra
  useEffect(() => {
    document.documentElement.classList.toggle('sticky-join-on', show)
  }, [show])

  return (
    <div className="sticky-join" data-show={show || undefined}>
      <Button href={links.discord} external size="lg" fullWidth label={c.hero.join} icon={ArrowUpRight} iconPosition="end" />
    </div>
  )
}
