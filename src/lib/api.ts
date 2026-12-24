// GET das rotas /api do próprio site. Seções que usam a mesma rota dividem uma requisição só.
// priority low: é dado de apoio, não disputa rede com o que aparece primeiro na tela.
const pending = new Map<string, Promise<unknown>>()

export function getApi<T>(path: string): Promise<T | null> {
  let req = pending.get(path)
  if (!req) {
    req = fetch(path, { priority: 'low' }).then((r) => (r.ok ? r.json() : null))
    pending.set(path, req)
    // falhou: a próxima chamada tenta de novo
    req.catch(() => pending.delete(path))
  }
  return req as Promise<T | null>
}
