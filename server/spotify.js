// Spotify "tocando agora": token via refresh + cache curto anti-stampede.
// Sem credencial (env), responde { playing: false } e o site mostra o fallback.
import { respondJson } from './respond.js'

const credentials = {
  id: process.env.SPOTIFY_CLIENT_ID || '',
  secret: process.env.SPOTIFY_CLIENT_SECRET || '',
  refresh: process.env.SPOTIFY_REFRESH_TOKEN || '',
}

const TRACK_TTL_MS = 20_000

let tokenCache = null // { access, expiresAt }
let trackCache = null // { view, expiresAt }

export function hasCredentials() {
  return Boolean(credentials.id && credentials.secret && credentials.refresh)
}

async function refreshAccessToken() {
  if (tokenCache && tokenCache.expiresAt > Date.now() + 30_000) return tokenCache.access
  const basic = Buffer.from(`${credentials.id}:${credentials.secret}`).toString('base64')
  const body = new URLSearchParams({ grant_type: 'refresh_token', refresh_token: credentials.refresh })
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { Authorization: `Basic ${basic}`, 'content-type': 'application/x-www-form-urlencoded' },
    body,
  })
  if (!res.ok) throw new Error(`spotify token: ${res.status}`)
  const data = await res.json()
  tokenCache = { access: data.access_token, expiresAt: Date.now() + (data.expires_in || 3600) * 1000 }
  return tokenCache.access
}

async function fetchPlayerState(access) {
  return fetch('https://api.spotify.com/v1/me/player/currently-playing', {
    headers: { Authorization: `Bearer ${access}` },
  })
}

function trackFields(item) {
  const artist = item.type === 'episode'
    ? (item.show && item.show.name) || 'podcast'
    : (item.artists || []).map((a) => a.name).join(', ') || 'desconhecido'
  const covers = (item.album && item.album.images) || item.images || []
  const cover = covers[1] || null
  return {
    title: item.name || 'sem título',
    artist,
    image: cover ? cover.url : null, // 300px
    thumb: covers[2] ? covers[2].url : null, // 64px, pra tela comum
    url: (item.external_urls && item.external_urls.spotify) || null,
  }
}

function toTrackView(data) {
  const item = data && data.item
  if (!data || data.is_playing !== true || !item) return null
  return { playing: true, ...trackFields(item) }
}

// Nada tocando: mostra a última faixa ouvida em vez de um vazio.
async function loadLastPlayed(access) {
  const res = await fetch('https://api.spotify.com/v1/me/player/recently-played?limit=1', {
    headers: { Authorization: `Bearer ${access}` },
  })
  if (!res.ok) return { playing: false }
  const data = await res.json()
  const last = data && data.items && data.items[0]
  if (!last || !last.track) return { playing: false }
  return { playing: false, last: { ...trackFields(last.track), playedAt: last.played_at || null } }
}

async function loadNowPlaying() {
  if (trackCache && trackCache.expiresAt > Date.now()) return trackCache.view
  let access = await refreshAccessToken()
  let res = await fetchPlayerState(access)
  if (res.status === 401) {
    tokenCache = null
    access = await refreshAccessToken()
    res = await fetchPlayerState(access)
  }
  const playing = res.status === 200 ? toTrackView(await res.json()) : null
  const view = playing || (await loadLastPlayed(access))
  trackCache = { view, expiresAt: Date.now() + TRACK_TTL_MS }
  return view
}

export async function handleNowPlaying(res, method) {
  if (!hasCredentials()) {
    respondJson(res, { playing: false }, method)
    return
  }
  try {
    respondJson(res, await loadNowPlaying(), method)
  } catch {
    respondJson(res, { playing: false }, method)
  }
}
