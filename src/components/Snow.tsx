import { useEffect, useRef } from 'react'

// Neve ASCII de Natal caindo na frente de tudo (pointer-events: none, não bloqueia clique).
// Flocos presos à tela (não à página): caem, balançam com o vento e voltam pelo topo.

const FLAKES = '·*+*❄'
const FPS = 30
// branco-lavanda no escuro, roxo Prism no claro (neve branca some no fundo claro)
const COLOR = { dark: '236,224,255', light: '122,0,219' }

type Flake = { x: number; y: number; vy: number; sway: number; phase: number; ch: string; size: number; a: number }

export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return

    const root = document.documentElement
    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let flakes: Flake[] = []

    const spawn = (y: number): Flake => {
      const depth = Math.random() // perto = maior, mais rápido, mais forte
      return {
        x: Math.random() * w,
        y,
        vy: 18 + depth * 42,
        sway: 6 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        ch: FLAKES[Math.floor(Math.random() * FLAKES.length)],
        size: 10 + depth * 12,
        a: 0.35 + depth * 0.55,
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      cv.width = w * dpr
      cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(220, (w * h) / 6000))
      flakes = Array.from({ length: n }, () => spawn(Math.random() * h))
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min((now - (last || now)) / 1000, 0.1)
      if (now - last < 1000 / FPS) return
      last = now
      const t = now / 1000
      const light = root.getAttribute('data-theme') === 'light'
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = `rgb(${light ? COLOR.light : COLOR.dark})`
      ctx.textBaseline = 'top'
      for (const f of flakes) {
        f.y += f.vy * dt
        if (f.y > h) Object.assign(f, spawn(-20))
        ctx.globalAlpha = light ? f.a * 0.6 : f.a
        ctx.font = `600 ${f.size}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
        ctx.fillText(f.ch, f.x + Math.sin(t * 0.8 + f.phase) * f.sway, f.y)
      }
      ctx.globalAlpha = 1
    }

    const onVis = () => {
      cancelAnimationFrame(raf)
      last = 0
      if (!document.hidden) raf = requestAnimationFrame(frame)
    }

    resize()
    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} className="fx fx-snow" aria-hidden="true" />
}
