# Working in this starter (for AI assistants and humans)

This is an opinionated SimVector map starter: Nuxt 4 + MapLibre GL JS.
Read `README.md` for the structure and the reasons behind each choice.

## Hard rules (do not break these when extending)

1. **The API key is server-only.** It lives in `runtimeConfig` (not `runtimeConfig.public`), is read only in `server/`, and is never imported into `app/`.
2. **The browser only ever gets a short-lived JWT** from `/api/simvector/token`.
3. **Send the key in the `x-api-key` header**, never as a query parameter.
4. **Register `@simvector/maplibre-protocol` once, before any map is created** (see `app/plugins/simvector.client.ts`). Do not register it in a component.
5. **`getToken` must throw on failure, never return an empty string.**
6. **Request tiles directly from SimVector.** Do not proxy, mirror or cache them.
7. **Remove the map on unmount** (`map.remove()`).
8. **Keep the attribution** in the style's `attribution` field.
9. **Do not expose `/api/simvector/token` unprotected in production** (add a session check, origin allow-list or rate limit).

## Where to change things

| To do this | Edit |
|---|---|
| Add layers, sources, terrain, sprites, glyphs | `app/utils/map-style.ts` |
| Add airport surfaces (AMDB) | `app/utils/map-style.ts` (keep the layer order from the AMDB guide) |
| Change the initial view | props on `<SimVectorMap>` in `app/app.vue` |
| Protect the token route | `server/api/simvector/token.get.ts` |

## UI libraries

The starter ships without one on purpose. If the user wants a UI library, prefer
**Nuxt UI** (`@nuxt/ui`), since it matches the rest of the SimVector stack. Add it
as a Nuxt module in `nuxt.config.ts`, keep the map component unchanged, and do not
move any API key handling into `app/`.

## Docs

- Tiles: https://docs.simvector.net/anav/tiles/
- Styling: https://docs.simvector.net/anav/tiles/styling-guide
- Authentication: https://docs.simvector.net/anav/tiles/authentication
- AMDB with the Globe: https://docs.simvector.net/anav/tiles/using-amdb-with-globe
- Machine-readable docs: https://docs.simvector.net/llms.txt

## Commands

```bash
pnpm dev        # local dev server
pnpm typecheck
pnpm build
pnpm smoke      # needs NUXT_SIMVECTOR_API_KEY; hits the real API
```
