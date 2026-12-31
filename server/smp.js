// Ranking do SMP: o plugin AxolotlJornada manda o top 10 e os jogadores (POST /api/smp) e o site devolve (GET).
// Sem SMP_TOKEN no ambiente, nada é aceito.
// shortcut: só na memória. depois de um deploy fica vazio até o próximo envio do servidor (5 min).
import { createHash, timingSafeEqual } from 'node:crypto'
import { respondJson } from './respond.js'
import { withSecurity } from './security.js'

const MAX_BODY = 65536
const RANKS = new Set(['dono', 'obsidian+', 'player'])
const NICK = /^[A-Za-z0-9_.]{1,32}$/
const digest = (s) => createHash('sha256').update(s).digest()
let atual = { quando: null, prism: [], blocos: [], jogadores: [] }

export function autorizado(header, token = process.env.SMP_TOKEN || '') {
  return token !== '' && timingSafeEqual(digest(String(header || '')), digest(`Bearer ${token}`))
}

// só passa nick de minecraft e número inteiro; o resto do corpo é descartado
export function ler(corpo, agora = new Date()) {
  const lista = (v) => {
    if (!Array.isArray(v) || v.length > 10) throw new Error('lista inválida')
    return v.map(({ nome, valor }) => {
      if (typeof nome !== 'string' || !NICK.test(nome) || !Number.isInteger(valor) || valor < 0) throw new Error('linha inválida')
      return { nome, valor }
    })
  }
  const inteiro = (n) => Number.isInteger(n) && n >= 0
  // plugin antigo não manda jogadores
  const { prism, blocos, jogadores = [] } = JSON.parse(corpo)
  if (!Array.isArray(jogadores) || jogadores.length > 200) throw new Error('lista inválida')
  return {
    quando: agora.toISOString(),
    prism: lista(prism),
    blocos: lista(blocos),
    jogadores: jogadores.map(({ nome, rank, titulo, prism, kills, minutos }) => {
      if (typeof nome !== 'string' || !NICK.test(nome) || !RANKS.has(rank) || typeof titulo !== 'string' || titulo.length > 40 || ![prism, kills, minutos].every(inteiro)) throw new Error('linha inválida')
      return { nome, rank, titulo, prism, kills, minutos }
    }),
  }
}

export function handleRanking(res, method) {
  respondJson(res, atual, method)
}

export function handleRankingPost(req, res) {
  const fim = (status) => {
    res.writeHead(status, withSecurity({ 'cache-control': 'no-store' }))
    res.end()
  }
  if (!autorizado(req.headers.authorization)) {
    req.resume()
    return fim(401)
  }
  let size = 0
  const chunks = []
  req.on('data', (c) => {
    size += c.length
    if (size > MAX_BODY) req.destroy()
    else chunks.push(c)
  })
  req.on('end', () => {
    try {
      atual = ler(Buffer.concat(chunks).toString('utf8'))
      fim(204)
    } catch {
      fim(400)
    }
  })
}
