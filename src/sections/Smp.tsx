import { useRef, useState } from 'react'
import { Badge, Button } from 'prism'
import { Section } from '../components/Section'
import { Reveal } from '../components/Reveal'
import { smp } from '../data/site'
import { useLang } from '../lib/i18n'
import spawn from '../assets/images/smp-spawn.webp'
import smpLogo from '../assets/images/smp-logo.png'

function Address({ label, value }: { label: string; value: string }) {
  const { c } = useLang()
  const code = useRef<HTMLElement>(null)
  const [done, setDone] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setDone(true)
      setTimeout(() => setDone(false), 2000)
    } catch {
      // sem permissão de copiar: deixa o texto selecionado pra pessoa copiar na mão
      if (code.current) getSelection()?.selectAllChildren(code.current)
    }
  }

  return (
    <div className="smp-ip">
      <dt>{label}</dt>
      <dd>
        <code ref={code}>{value}</code>
      </dd>
      <dd className="smp-ip-copy">
        <Button
          size="sm"
          variant="secondary"
          label={done ? c.smp.copied : c.smp.copy}
          aria-label={`${done ? c.smp.copied : c.smp.copy}: ${value}`}
          onClick={copy}
        />
      </dd>
    </div>
  )
}

export function Smp() {
  const { c } = useLang()
  const s = c.smp
  return (
    <Section id="smp" title={<img className="smp-logo" src={smpLogo} alt={s.title} width={1013} height={128} />} lead={s.desc} className="smp">
      <div className="smp-spot">
        <Reveal className="smp-copy">
          <div className="smp-status">
            <Badge label={s.state} tone="success" dot />
          </div>
          <ul className="smp-feats">
            {s.features.map((feat) => (
              <li key={feat}>
                <Badge label={feat} size="sm" />
              </li>
            ))}
          </ul>
          <dl className="smp-ips">
            <Address label={s.java} value={smp.java} />
            <Address label={s.bedrock} value={smp.bedrock} />
            <Address label={`${s.bedrock} · ${s.port}`} value={smp.bedrockPort} />
          </dl>
          <div className="smp-actions">
            <Button href="/smp.html" label={s.how} />
            <Button href="/wiki/" variant="secondary" label={s.help} />
          </div>
        </Reveal>
        <Reveal delay={120} className="smp-art">
          <img src={spawn} alt={s.alt} width={1280} height={720} decoding="async" />
        </Reveal>
      </div>
    </Section>
  )
}
