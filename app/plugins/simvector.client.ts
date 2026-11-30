import maplibregl from 'maplibre-gl'
import { registerSimVectorProtocol } from '@simvector/maplibre-protocol'

// Runs once per page load, in the browser only, before any map is created.
// Plugins finish before components mount, which is the ordering MapLibre needs.
export default defineNuxtPlugin(() => {
  registerSimVectorProtocol(maplibregl, {
    getToken: async () => {
      const { token } = await $fetch<{ token: string }>('/api/simvector/token')
      // Throw rather than return '': an empty token causes a confusing 401 retry loop.
      if (!token) throw new Error('Empty SimVector session token')
      return token
    }
  })
})
