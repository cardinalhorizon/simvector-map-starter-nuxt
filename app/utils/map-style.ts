import type { StyleSpecification } from 'maplibre-gl'

// A deliberately small style: land, water, runways. The simvector:// scheme is
// resolved by the protocol handler, which adds the auth header.
//
// EXTEND HERE: for taxiways, markings, terrain, sprites and glyphs see
// https://docs.simvector.net/anav/tiles/styling-guide
// To add AMDB airport surfaces, add a second source and keep the layer order
// from https://docs.simvector.net/anav/tiles/using-amdb-with-globe
export const mapStyle: StyleSpecification = {
  version: 8,
  sources: {
    'vector-tiles': {
      type: 'vector',
      tiles: ['simvector://globe/{z}/{x}/{y}.pbf'],
      minzoom: 0,
      maxzoom: 14,
      attribution: '<a href="https://simvector.net/">© SimVector</a> | <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a> | <a href="https://docs.simvector.net/anav/tiles/attributions">Attributions</a>'
    }
  },
  layers: [
    { id: 'background', type: 'background', paint: { 'background-color': '#0b1220' } },
    { id: 'land', type: 'fill', source: 'vector-tiles', 'source-layer': 'land', paint: { 'fill-color': '#16233a' } },
    { id: 'water', type: 'fill', source: 'vector-tiles', 'source-layer': 'water', paint: { 'fill-color': '#0b1220' } },
    { id: 'runways', type: 'fill', source: 'vector-tiles', 'source-layer': 'runways', minzoom: 10, paint: { 'fill-color': '#94a3b8' } }
  ]
}
