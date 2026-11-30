# SimVector map starter (Nuxt)

An **opinionated** starting point for a SimVector map: Nuxt 4 + MapLibre GL JS.
It draws land, water and runways from the Globe tileset and shows where
everything else belongs. Copy it, then build your app on top.

## Run it

```bash
pnpm install
cp .env.example .env      # add your API key (Console > Settings > General)
pnpm dev
```

Open http://localhost:3000 and zoom to an airport (zoom 10+).

> Using an AI assistant? Point it at this repo. `AGENTS.md` has the rules it must follow.

## Structure

```
server/
  api/simvector/token.get.ts   The only route that sees your API key. Returns a short-lived JWT.
  utils/simvector-token.ts     Exchanges the key for a JWT and caches it server-side (5 min).
app/
  plugins/simvector.client.ts  Registers the protocol handler once, in the browser, before any map.
  components/SimVectorMap.client.vue   Creates the map and removes it on unmount.
  utils/map-style.ts           The style. Add sources and layers here.
nuxt.config.ts                 runtimeConfig holds the key (server-only).
```

## The opinions (and why)

| Opinion | Why |
|---|---|
| **The API key lives in `runtimeConfig` (server-only), the browser gets a JWT.** | Nuxt never ships non-`public` config to the client, so the key can't leak by accident. |
| **Token endpoint and map in one project.** | One dev command, one deploy. A separate server is only worth it if you already have one. |
| **Cache the token on the server.** | One token serves every visitor; don't call SimVector per page load. |
| **Protocol registered in a plugin, not a component.** | Runs exactly once, before any map exists. |
| **Throw in `getToken`, never return `''`.** | An empty bearer token causes a 401 and a retry with the same empty token. |
| **Key in the `x-api-key` header, not `?api_key=`.** | Keeps it out of access logs. |
| **Request tiles directly from SimVector.** | Don't proxy or cache them: slower, stale, and unnecessary. |
| **`map.remove()` on unmount.** | Prevents leaked WebGL contexts during HMR and navigation. |
| **No UI library, router or state store.** | Everything here is about the map. Add your own stack. |

## Before production

- [ ] **Protect `/api/simvector/token`.** Anyone who can call it can draw your map. Add a session check, origin allow-list or rate limit.
- [ ] Set `NUXT_SIMVECTOR_API_KEY` as a secret on your host. Never commit `.env`.
- [ ] Keep the attribution in `map-style.ts` and publish the [terrain credit and disclaimer](https://docs.simvector.net/anav/tiles/attributions).
- [ ] Run `pnpm smoke` with your key before you ship (it checks the token route and a real tile request).
- [ ] Know how to [rotate your key](https://docs.simvector.net/anav/tiles/authentication#rotating-your-api-key).

## Extending

- **More layers, sprites, glyphs, terrain:** [Building a Map Style](https://docs.simvector.net/anav/tiles/styling-guide)
- **Airport surfaces (AMDB):** [Using AMDB with the Globe](https://docs.simvector.net/anav/tiles/using-amdb-with-globe)
- **Globe projection:** `map.on('style.load', () => map.setProjection({ type: 'globe' }))`
- **Deploying to Cloudflare Workers:** set `nitro: { preset: 'cloudflare_module' }`. The token cache then lives per isolate, which is fine.

## Using plain Vue or another framework?

The pattern is framework-independent: a server route exchanges the key for a JWT,
the browser registers `@simvector/maplibre-protocol` with a `getToken` that calls that route,
and the style uses `simvector://` tile URLs. See the [Quick Start](https://docs.simvector.net/anav/tiles/quick-start).

## License

[MIT](./LICENSE). The SimVector API and tile data are governed by your SimVector subscription terms, not this license.
