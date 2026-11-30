// The only route that touches the API key. The browser gets a short-lived JWT.
//
// PRODUCTION: anyone who can call this endpoint can draw your map. Protect it
// like the rest of your app (session check, origin allow-list, rate limit).
export default defineEventHandler(async (event) => {
  const token = await getSimVectorToken(event)
  setResponseHeader(event, 'Cache-Control', 'no-store')
  return { token }
})
