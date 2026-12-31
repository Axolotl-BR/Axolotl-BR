import { useEffect, useRef, useState } from 'react'
import { Badge, Button } from 'prism'
import { Section } from '../components/Section'
import { Reveal } from '../components/Reveal'
import { links, smp } from '../data/site'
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

type Top = Record<'prism' | 'blocos', { nome: string; valor: number }[]>

// top 10 que o servidor de minecraft manda (server/smp.js). sem dados, o bloco não aparece
function useTop(): Top | null {
  const [top, setTop] = useState<Top | null>(null)
  useEffect(() => {
    let alive = true
    fetch('/api/smp')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (alive && d?.prism?.length && d?.blocos) setTop(d)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])
  return top
}

export function Smp() {
  const { c } = useLang()
  const s = c.smp
  const top = useTop()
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
            <Button href="/smp.html#jogadores" variant="secondary" label={s.players} />
            <Button href="/wiki/" variant="secondary" label={s.help} />
          </div>
        </Reveal>
        <Reveal delay={120} className="smp-art">
          <img src={spawn} alt={s.alt} width={1280} height={720} decoding="async" />
        </Reveal>
      </div>

      <Reveal className="smp-block">
        <h3>{s.stepsTitle}</h3>
        <ol className="smp-steps">
          {s.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Reveal>

      <Reveal className="smp-block smp-shots">
        {['alto', 'rosa'].map((shot, i) => (
          <img key={shot} src={`/smp/${shot}.webp`} alt={s.shotsAlt[i]} width={1280} height={720} loading="lazy" decoding="async" />
        ))}
      </Reveal>

      <Reveal className="smp-block">
        <h3>{s.forgeTitle}</h3>
        <p className="smp-note">{s.forgeLead}</p>
        <ul className="smp-forge">
          {s.forge.map(([id, name, desc]) => (
            <li key={id}>
              <img src={`/smp/${id}.png`} alt="" width={64} height={64} loading="lazy" />
              <strong>{name}</strong>
              <span>{desc}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="smp-block">
        <h3>{s.moreTitle}</h3>
        <dl className="smp-more">
          {s.more.map(([name, desc]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{desc}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {top ? (
        <div className="smp-block">
          <h3>{s.topTitle}</h3>
          <div className="smp-tops">
            {([['prism', s.topPrism], ['blocos', s.topBlocks]] as const).map(([key, title]) => (
              <div key={key}>
                <h4>{title}</h4>
                <ol>
                  {top[key].map((p) => (
                    <li key={p.nome}>
                      <span>{p.nome}</span>
                      <b>{p.valor.toLocaleString('pt-BR')}</b>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <Reveal className="smp-block smp-plus">
        <div>
          <h3>obsidian+</h3>
          <p className="smp-note">{s.plusLead}</p>
          <p className="smp-note">{s.plusHow}</p>
        </div>
        <div>
          <ul>
            {s.plus.map((perk) => (
              <li key={perk}>{perk}</li>
            ))}
          </ul>
          <Button href={links.discord} label={s.plusCta} />
        </div>
      </Reveal>
    </Section>
  )
}
