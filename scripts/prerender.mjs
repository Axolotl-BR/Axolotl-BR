// Injeta o HTML renderizado do React em dist/index.html (crawlers sem JS veem o conteúdo real).
// Falha de prerender não derruba o deploy: o site continua funcionando como SPA.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const page = resolve('dist/index.html')

// CSS dentro do HTML (não bloqueia a pintura esperando outro arquivo) e preload do que aparece
// primeiro: fundo do hero e fontes. Os nomes têm hash, então saem do próprio build.
function inlineHead(html) {
  const link = html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/)
  if (!link) throw new Error('css do build não encontrado')
  const css = readFileSync(resolve(`dist${link[1]}`), 'utf8')
  const asset = (name) => {
    const m = css.match(new RegExp(`/assets/${name}-[\\w-]+\\.\\w+`))
    if (!m) throw new Error(`${name} não encontrado no css`)
    return m[0]
  }
  const head = [
    `<link rel="preload" as="image" href="${asset('wallpaper')}" fetchpriority="high" />`,
    ...['InterVariable', 'JetBrainsMonoVariable'].map(
      (f) => `<link rel="preload" as="font" type="font/woff2" href="${asset(f)}" crossorigin />`,
    ),
    `<style>${css.replaceAll('</style', '<\\/style')}</style>`,
  ].join('\n    ')
  return html.replace(link[0], () => head)
}

try {
  writeFileSync(page, inlineHead(readFileSync(page, 'utf8')))
  console.log('css inline ok')
} catch (err) {
  console.warn('css inline falhou, seguindo com o arquivo externo:', err.message)
}

const ssr = resolve('dist-ssr/entry-server.js')
try {
  const { render } = await import(pathToFileURL(ssr).href)
  const html = readFileSync(page, 'utf8')
  const out = html.replace(/<div id="root">[\s\S]*?<\/div>\s*(?=<script|<\/body>)/, () => `<div id="root">${render()}</div>\n    `)
  if (out === html) throw new Error('#root não encontrado no dist/index.html')
  writeFileSync(page, out)
  console.log('prerender ok:', out.length, 'bytes')
} catch (err) {
  console.warn('prerender falhou, seguindo como SPA:', err.message)
} finally {
  rmSync(resolve('dist-ssr'), { recursive: true, force: true })
}
