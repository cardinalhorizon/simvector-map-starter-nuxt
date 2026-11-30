<script setup lang="ts">
// `.client.vue`: MapLibre needs the DOM, so this component never renders on the server.
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { mapStyle } from '~/utils/map-style'

const props = withDefaults(defineProps<{
  center?: [number, number]
  zoom?: number
}>(), {
  center: () => [139.6917, 35.6895], // Tokyo
  zoom: 8
})

const container = ref<HTMLDivElement>()
let map: maplibregl.Map | undefined

onMounted(() => {
  map = new maplibregl.Map({
    container: container.value!,
    style: mapStyle,
    center: props.center,
    zoom: props.zoom
  })
  map.on('error', e => console.error('Map error:', e.error))
})

// Always remove the map, or HMR and route changes leak WebGL contexts.
onBeforeUnmount(() => map?.remove())
</script>

<template>
  <div
    ref="container"
    class="map"
  />
</template>

<style scoped>
.map { width: 100%; height: 100%; }
</style>
