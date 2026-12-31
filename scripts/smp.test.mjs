import { test } from 'node:test'
import assert from 'node:assert/strict'
import { autorizado, ler } from '../server/smp.js'

test('só entra com o token certo', () => {
  assert.equal(autorizado('Bearer abc', 'abc'), true)
  assert.equal(autorizado('Bearer abd', 'abc'), false)
  assert.equal(autorizado(undefined, 'abc'), false)
  assert.equal(autorizado('Bearer ', ''), false)
})

test('aceita nick de java e de bedrock e recusa o resto', () => {
  const r = ler('{"prism":[{"nome":".fulano_1","valor":30,"x":1}],"blocos":[]}')
  assert.deepEqual(r.prism, [{ nome: '.fulano_1', valor: 30 }])
  assert.throws(() => ler('{"prism":[{"nome":"<img>","valor":1}],"blocos":[]}'))
  assert.throws(() => ler('{"prism":[{"nome":"a","valor":-1}],"blocos":[]}'))
  assert.throws(() => ler('{"prism":[]}'))
  const ficha = { nome: 'a', rank: 'player', titulo: '', prism: 1, kills: 0, minutos: 90 }
  const com = (j) => ler(JSON.stringify({ prism: [], blocos: [], jogadores: j }))
  assert.deepEqual(com([{ ...ficha, ip: 'x' }]).jogadores, [ficha])
  assert.deepEqual(r.jogadores, [])
  assert.throws(() => com([{ ...ficha, rank: 'adm' }]))
  assert.throws(() => com([{ ...ficha, kills: -1 }]))
  assert.throws(() => ler(JSON.stringify({ prism: Array(11).fill({ nome: 'a', valor: 1 }), blocos: [] })))
})
