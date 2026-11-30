import type { H3Event } from 'h3'

// Module-level cache: lives for the life of the server process, so all
// visitors share one token instead of each page load calling SimVector.
let cached: { token: string, fetchedAt: number } | null = null

// Tokens last 48 h. Refreshing every 5 min keeps us far from expiry.
const CACHE_MS = 5 * 60 * 1000

export async function getSimVectorToken(event: H3Event): Promise<string> {
  if (cached && Date.now() - cached.fetchedAt < CACHE_MS) return cached.token

  const { simvectorApiKey, simvectorApiBase } = useRuntimeConfig(event)
  if (!simvectorApiKey) {
    throw createError({ statusCode: 500, statusMessage: 'NUXT_SIMVECTOR_API_KEY is not set' })
  }

  // Key goes in a header, not the query string, so it stays out of access logs.
  const upstream = await fetch(`${simvectorApiBase}/auth/jwt`, {
    headers: { 'x-api-key': simvectorApiKey, 'Accept': 'application/json' }
  }).catch((err) => {
    console.error('[simvector] auth/jwt request failed', err)
    return null
  })
  if (!upstream?.ok) {
    if (upstream) console.error(`[simvector] auth/jwt returned ${upstream.status}`)
    throw createError({ statusCode: 502, statusMessage: 'tiles_unavailable' })
  }

  const { token } = await upstream.json() as { token: string }
  cached = { token, fetchedAt: Date.now() }
  return token
}
