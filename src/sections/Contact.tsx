import { ArrowUpRight } from 'lucide-react'
import { Button } from 'prism'
import { Reveal } from '../components/Reveal'
import { links } from '../data/site'
import { useLang } from '../lib/i18n'

export function Contact() {
  const { c } = useLang()
  const t = c.contact
  return (
    <section id="contato" className="section contact">
      <div className="container">
        <Reveal>
          <div className="contact-box">
            <p className="eyebrow mono">{t.eyebrow}</p>
            <h2 className="h2 contact-title">{t.title}</h2>
            <p className="lead contact-lead">{t.lead}</p>
            <Button href={links.discord} external size="lg" label={t.cta} icon={ArrowUpRight} iconPosition="end" />
            <p className="mono contact-hint">{t.hint}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
