import { Badge, Button } from 'prism'
import { Section } from '../components/Section'
import { Reveal } from '../components/Reveal'
import { links } from '../data/site'
import { useLang } from '../lib/i18n'
import smp260 from '../assets/images/smp-260.webp'
import smp520 from '../assets/images/smp-520.webp'
import smpLogo520 from '../assets/images/smp-logo-520.webp'
import smpLogo700 from '../assets/images/smp-logo-700.webp'
import smpLogo1013 from '../assets/images/smp-logo-1013.webp'
import { StarBurstSticker } from 'stick-it-up'

export function Smp() {
  const { c } = useLang()
  const s = c.smp
  return (
    <Section id="smp" title={<img className="smp-logo" src={smpLogo1013} srcSet={`${smpLogo520} 520w, ${smpLogo700} 700w, ${smpLogo1013} 1013w`} sizes="(max-width: 560px) calc(100vw - 40px), 520px" alt={s.title} width={1013} height={128} />} lead={s.desc} className="smp">
      <div className="smp-spot">
        <Reveal className="smp-copy">
          <div className="smp-status">
            <Badge label={s.state} tone="warning" dot />
          </div>
          <ul className="smp-feats">
            {s.features.map((feat) => (
              <li key={feat}>
                <Badge label={feat} size="sm" />
              </li>
            ))}
          </ul>
          <div className="smp-actions">
            <Button href="/wiki/" label={s.wiki} />
            <Button href={links.discord} external variant="secondary" label={s.follow} />
          </div>
          <p className="mono smp-note">{s.note}</p>
        </Reveal>
        <Reveal delay={120} className="smp-art">
          <img src={smp520} srcSet={`${smp260} 260w, ${smp520} 520w`} sizes="260px" alt={s.alt} width={260} height={260} loading="lazy" decoding="async" />
          <StarBurstSticker className="smp-sticker" size={64} peel aria-hidden="true" />
        </Reveal>
      </div>
    </Section>
  )
}
