import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { categoryOf } from '../utils/categories'

const SARAJEVO_CENTER = [43.8594, 18.4316]

// Custom HTML markers: no external icon images needed, colored by category.
function makeIcon(location) {
  const category = categoryOf(location.category)
  return L.divIcon({
    className: '',
    html: `<div class="marker-pin" style="background-color:${category.color}" aria-hidden="true">${category.emoji}</div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -14],
  })
}

export default function MapView({
  locations = [],
  center = SARAJEVO_CENTER,
  zoom = 12,
  height = 420,
  focusId = null,
}) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)

  // Create the map once; cleanup keeps React StrictMode happy.
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current).setView(center, zoom)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map)
    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
    // Intentionally run once — markers and centering are handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Render markers whenever the visible locations change.
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    const layer = L.layerGroup().addTo(map)
    locations.forEach((location) => {
      const category = categoryOf(location.category)
      const marker = L.marker([location.lat, location.lng], {
        icon: makeIcon(location),
        title: location.name,
        alt: `${category.label}: ${location.name}`,
      })
      marker.bindPopup(
        `<strong>${location.name}</strong><br/>${location.district}<br/>` +
          `<a href="${import.meta.env.BASE_URL}location/${location.id}">View details</a>`,
      )
      layer.addLayer(marker)
    })

    if (focusId) {
      const focused = locations.find((location) => location.id === focusId)
      if (focused) {
        map.setView([focused.lat, focused.lng], 16)
      }
    }

    return () => {
      layer.remove()
    }
  }, [locations, focusId])

  return (
    <div
      ref={containerRef}
      style={{ height, width: '100%' }}
      role="region"
      aria-label={`Map of ${locations.length} accessible places in Sarajevo`}
    />
  )
}