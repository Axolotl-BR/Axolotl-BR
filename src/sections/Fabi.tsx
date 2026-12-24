import { Button, Card } from 'prism'
import { Section } from '../components/Section'
import { Reveal } from '../components/Reveal'
import { NowPlaying } from './NowPlaying'
import { FabiCommits } from './FabiCommits'
import { owner, links } from '../data/site'
import { useLang } from '../lib/i18n'
import fabi72 from '../assets/images/fabi-72.webp'
import fabi144 from '../assets/images/fabi-144.webp'
import fabi216 from '../assets/images/fabi-216.webp'

export function Fabi() {
  const { c } = useLang()
  const f = c.fabi
  return (
    <Section id="fabi" className="fabi-section" eyebrow={f.eyebrow} title={<>{f.title}</>} lead={f.lead}>
      <Reveal>
        <div className="owner-card">
          <Card as="article">
            <div className="fabi-top">
              <img
                src={fabi216}
                srcSet={`${fabi72} 72w, ${fabi144} 144w, ${fabi216} 216w`}
                sizes="72px"
                alt={f.photoAlt}
                width={72}
                height={72}
                className="fabi-photo"
                loading="lazy"
                decoding="async"
              />
              <div className="fabi-id">
                <p className="mono owner-handle">@{owner.handle}</p>
                <ul className="owner-facts">
                  {f.facts.map((fact) => (
                    <li key={fact} className="owner-fact">
                      <span className="tick" aria-hidden="true" />
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="owner-cta">
                <Button href={links.discord} external variant="secondary" label={f.cta} />
              </div>
            </div>
            <hr className="rule owner-rule" />
            <div className="fabi-grid">
              <FabiCommits />
              <NowPlaying />
            </div>
          </Card>
        </div>
      </Reveal>
    </Section>
  )
}
