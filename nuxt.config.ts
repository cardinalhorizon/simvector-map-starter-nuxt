export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },

  // Server-only values. Nuxt only exposes keys under `public` to the browser,
  // so the API key below can never leak into client code.
  // Override with NUXT_SIMVECTOR_API_KEY / NUXT_SIMVECTOR_API_BASE.
  runtimeConfig: {
    simvectorApiKey: '',
    simvectorApiBase: 'https://simvector.net/api/v1'
  }
})
