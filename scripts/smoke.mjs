// End-to-end check against the real SimVector API. Run after `pnpm build`:
//   NUXT_SIMVECTOR_API_KEY=... pnpm smoke
// 1. starts the built server, 2. fetches a token from our route,
// 3. uses that token to fetch a tile from SimVector.
import { spawn } from 'node:child_process'

const PORT = 3999
const base = `http://127.0.0.1:${PORT}`
const TILE_URL = process.env.SMOKE_TILE_URL ?? 'https://tiles.simvector.net/globe/0/0/0.pbf'

if (!process.env.NUXT_SIMVECTOR_API_KEY) {
  console.error('NUXT_SIMVECTOR_API_KEY is required')
  process.exit(1)
}

const server = spawn('node', ['.output/server/index.mjs'], {
  env: { ...process.env, PORT: String(PORT) },
  stdio: 'inherit'
})

async function waitForServer() {
  for (let i = 0; i < 30; i++) {
    try {
      await fetch(base)
      return
    } catch {
      await new Promise(r => setTimeout(r, 500))
    }
  }
  throw new Error('server did not start')
}

try {
  await waitForServer()

  const res = await fetch(`${base}/api/simvector/token`)
  if (!res.ok) throw new Error(`token route returned ${res.status}`)
  const { token } = await res.json()
  if (typeof token !== 'string' || token.split('.').length !== 3) throw new Error('token is not a JWT')
  console.log('ok: token route returned a JWT')

  const tile = await fetch(TILE_URL, { headers: { Authorization: `Bearer ${token}` } })
  if (!tile.ok) throw new Error(`tile request returned ${tile.status}`)
  console.log(`ok: tile fetched (${tile.status}, ${(await tile.arrayBuffer()).byteLength} bytes)`)
} catch (err) {
  console.error('smoke test failed:', err.message)
  process.exitCode = 1
} finally {
  server.kill()
}
