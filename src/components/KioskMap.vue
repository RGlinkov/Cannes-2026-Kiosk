<!-- src/components/KioskMap.vue
     Dark Leaflet map of every Cannes 2026 event. Events that share the same
     coordinates (e.g. the many events in Cannes) are grouped into a single pin
     showing the country flag and a count badge; groups with an upcoming event get a green dot.
     Tapping a pin opens a card: a single event shows its detail directly, a
     group shows a selectable list that drills into each event's detail. -->
<template>
  <div class="kmap">
    <div ref="mapEl" class="kmap__canvas"></div>

    <!-- ---- filters ---- -->
    <div class="kmap__filters">
      <div class="kmap__count">
        <span class="kmap__count-num">{{ filteredEvents.length }}</span>
        {{ filteredEvents.length === 1 ? 'event' : 'events' }}
      </div>

      <div class="kmap__filter-group">
        <span class="kmap__filter-label">Status</span>
        <div class="kmap__chips">
          <button
            v-for="s in statuses" :key="s.value"
            type="button"
            class="kmap__chip"
            :class="{ 'kmap__chip--on': statusFilter === s.value }"
            @click="statusFilter = s.value">
            {{ s.label }}
          </button>
        </div>
      </div>

      <div class="kmap__filter-group">
        <span class="kmap__filter-label">Type</span>
        <div class="kmap__chips">
          <button
            type="button"
            class="kmap__chip"
            :class="{ 'kmap__chip--on': selectedTypes.length === 0 }"
            @click="selectedTypes = []">
            All
          </button>
          <button
            v-for="t in eventTypes" :key="t"
            type="button"
            class="kmap__chip"
            :class="{ 'kmap__chip--on': selectedTypes.includes(t) }"
            @click="toggleType(t)">
            {{ t }}
          </button>
        </div>
      </div>
    </div>

    <!-- ---- card (shown on pin click) ---- -->
    <div v-if="group" class="kmap__card">
      <button class="kmap__close" type="button" aria-label="Close" @click="closeCard">&times;</button>

      <!-- detail view: a single selected event -->
      <template v-if="selected">
        <header class="kmap__card-head">
          <button v-if="group.length > 1" class="kmap__back" type="button" aria-label="Back" @click="selected = null">&#8592;</button>
          <span class="kmap__flag">{{ flagOf(selected) }}</span>
          <h2 class="kmap__card-title">{{ selected.name }}</h2>
        </header>

        <div class="kmap__card-body">
          <p class="kmap__row">
            <span class="kmap__label">Date</span>
            <span>{{ formatDate(selected.startDate) }}</span>
          </p>
          <p class="kmap__row">
            <span class="kmap__label">Status</span>
            <span class="kmap__badge" :class="isUpcoming(selected) ? 'kmap__badge--active' : 'kmap__badge--passed'">
              {{ isUpcoming(selected) ? 'Upcoming' : 'Passed' }}
            </span>
          </p>
        </div>
      </template>

      <!-- list view: several events at one location -->
      <template v-else>
        <header class="kmap__card-head">
          <span class="kmap__flag">{{ flagOf(group[0]) }}</span>
          <h2 class="kmap__card-title">{{ group.length }} events here</h2>
        </header>

        <ul class="kmap__list">
          <li v-for="e in group" :key="e.id">
            <button type="button" class="kmap__list-item" @click="selected = e">
              <span class="kmap__list-dot" :class="isUpcoming(e) ? 'kmap__list-dot--active' : ''"></span>
              <span class="kmap__list-text">
                <span class="kmap__list-name">{{ e.name }}</span>
                <span class="kmap__list-date">{{ formatDate(e.startDate) }} · {{ isUpcoming(e) ? 'Upcoming' : 'Passed' }}</span>
              </span>
              <span class="kmap__list-chevron">&#8250;</span>
            </button>
          </li>
        </ul>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { events } from '@/data/Cannes'
import type { Event } from '@/services/types'

type Status = 'all' | 'upcoming' | 'passed'

const mapEl = ref<HTMLElement | null>(null)
const group = ref<Event[] | null>(null)     // events at the clicked location
const selected = ref<Event | null>(null)     // the event shown in detail
let map: L.Map | null = null
let markersLayer: L.LayerGroup | null = null

// ---- filters ----
const selectedTypes = ref<string[]>([])      // empty = all types
const statusFilter = ref<Status>('upcoming')

const statuses: { value: Status; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'passed', label: 'Passed' }
]

// An event is "upcoming" while its start date is still in the future
// (compared against the current instant), otherwise it has "passed".
const isUpcoming = (e: Event): boolean =>
  new Date(e.startDate).getTime() >= Date.now()

// Events that can actually be placed on the map.
const located = events.filter(e => e.latitude != null && e.longitude != null)

// Distinct event-type names present in the located events (sorted).
const eventTypes = computed(() =>
  [...new Set(located.map(e => e.type?.name).filter((n): n is string => !!n))].sort()
)

const toggleType = (name: string) => {
  const i = selectedTypes.value.indexOf(name)
  if (i === -1) selectedTypes.value.push(name)
  else selectedTypes.value.splice(i, 1)
}

// ISO 3166-1 alpha-2 code -> flag emoji (regional indicator letters).
// Falls back to a generic pin when the country is unknown.
const flagOf = (e: Event): string => {
  const iso = e.country?.isoCode
  if (!iso) return '📍'
  return iso.toUpperCase().replace(/./g, c => String.fromCodePoint(127397 + c.charCodeAt(0)))
}

const formatDate = (d: Date): string =>
  d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'

const closeCard = () => { group.value = null; selected.value = null }

const openGroup = (evs: Event[]) => {
  group.value = evs
  selected.value = evs.length === 1 ? evs[0] : null
}

const matchesStatus = (e: Event): boolean => {
  switch (statusFilter.value) {
    case 'upcoming': return isUpcoming(e)
    case 'passed': return !isUpcoming(e)
    default: return true
  }
}

// Located events that pass the active type/status filters.
const filteredEvents = computed(() =>
  located.filter(e =>
    (selectedTypes.value.length === 0 || (e.type?.name != null && selectedTypes.value.includes(e.type.name))) &&
    matchesStatus(e)
  )
)

// Group events that share the same coordinates so stacked pins stay reachable.
const filteredGroups = computed(() => {
  const byCoord = new Map<string, Event[]>()
  for (const e of filteredEvents.value) {
    const key = `${e.latitude!.toFixed(4)},${e.longitude!.toFixed(4)}`
    ;(byCoord.get(key) ?? byCoord.set(key, []).get(key)!).push(e)
  }
  return [...byCoord.values()]
})

const renderMarkers = () => {
  if (!map || !markersLayer) return
  markersLayer.clearLayers()

  filteredGroups.value.forEach(evs => {
    const first = evs[0]
    const hasUpcoming = evs.some(isUpcoming)
    const count = evs.length

    const icon = L.divIcon({
      className: 'kmap-pin',
      html: `<span class="kmap-pin__flag">${flagOf(first)}</span>` +
            (hasUpcoming ? '<span class="kmap-pin__dot"></span>' : '') +
            (count > 1 ? `<span class="kmap-pin__count">${count}</span>` : ''),
      iconSize: [40, 40],
      iconAnchor: [20, 40]
    })

    L.marker([first.latitude as number, first.longitude as number], { icon })
      .addTo(markersLayer as L.LayerGroup)
      .on('click', () => openGroup(evs))
  })
}

onMounted(() => {
  if (!mapEl.value) return

  map = L.map(mapEl.value, {
    attributionControl: false,
    zoomControl: false,
    minZoom: 3,        // can't zoom out past continent
    maxZoom: 6,        // can't zoom in past country level
    // Keep the view inside a single world copy so the map can't be dragged
    // off into empty grey space.
    maxBounds: L.latLngBounds([-85, -180], [85, 180]),
    maxBoundsViscosity: 1.0
  })

  // Dark basemap. `noWrap` stops the world repeating past the bounds.
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    subdomains: 'abcd',
    maxZoom: 6,
    noWrap: true
  }).addTo(map)

  markersLayer = L.layerGroup().addTo(map)
  renderMarkers()

  // Frame all located pins on first load, capped at country zoom.
  if (located.length) {
    const bounds = L.latLngBounds(located.map(e => [e.latitude as number, e.longitude as number]))
    map.fitBounds(bounds, { padding: [60, 60], maxZoom: 6 })
  } else {
    map.setView([48, 9], 4)
  }
})

// Redraw pins when filters change; drop any open card whose pin may be gone.
watch(filteredGroups, () => {
  closeCard()
  renderMarkers()
})

onBeforeUnmount(() => {
  map?.remove()
  map = null
})
</script>

<style scoped>
.kmap {
  position: relative;
  width: 100%;
  height: 100%;
}
.kmap__canvas {
  width: 100%;
  height: 100%;
  background: #0b0b0e;
}

/* Hide the Leaflet attribution control. */
.kmap :deep(.leaflet-control-attribution.leaflet-control) {
  display: none;
}

/* ---- filters ---- */
.kmap__filters {
  position: absolute;
  bottom: 40px;
  left: 40px;
  right: 40px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px 24px;
  background: rgba(22, 22, 28, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
}
.kmap__count {
  font-size: 22px;
  font-weight: 600;
  color: #9a9aa5;
}
.kmap__count-num {
  font-size: 30px;
  font-weight: 800;
  color: #f5f5f5;
}
.kmap__filter-group {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.kmap__filter-label {
  flex: 0 0 90px;
  padding-top: 10px;
  font-size: 20px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #9a9aa5;
}
.kmap__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.kmap__chip {
  padding: 10px 20px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  color: #d7d7df;
  font: 600 22px/1 system-ui, sans-serif;
  cursor: pointer;
}
.kmap__chip:active { transform: scale(0.96); }
.kmap__chip--on {
  background: #f5f5f5;
  border-color: #f5f5f5;
  color: #0b0b0e;
}

/* ---- pins ---- */
.kmap :deep(.kmap-pin) {
  position: relative;
}
.kmap :deep(.kmap-pin__flag) {
  font-size: 32px;
  line-height: 1;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.6));
}
.kmap :deep(.kmap-pin__dot) {
  position: absolute;
  top: -4px;
  left: 24px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #2ecc40;
  border: 2px solid #0b0b0e;
  box-shadow: 0 0 8px #2ecc40;
}
.kmap :deep(.kmap-pin__count) {
  position: absolute;
  bottom: -6px;
  left: 22px;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 11px;
  background: #f5f5f5;
  color: #0b0b0e;
  font: 700 14px/22px system-ui, sans-serif;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

/* ---- card ---- */
.kmap__card {
  position: absolute;
  top: 40px;
  right: 40px;
  z-index: 1000;
  width: 460px;
  max-width: calc(100% - 80px);
  background: #16161c;
  color: #f5f5f5;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
  overflow: hidden;
}
.kmap__close {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 1;
  width: 48px;
  height: 48px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  color: #f5f5f5;
  font-size: 36px;
  line-height: 1;
  cursor: pointer;
}
.kmap__back {
  flex: 0 0 auto;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  color: #f5f5f5;
  font-size: 30px;
  line-height: 1;
  cursor: pointer;
}
.kmap__card-head {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 28px 72px 24px 28px;
  background: rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.kmap__flag { font-size: 44px; line-height: 1; }
.kmap__card-title {
  margin: 0;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.kmap__card-body { padding: 24px 28px 28px; }
.kmap__row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 0 0 16px;
  font-size: 26px;
}
.kmap__row:last-child { margin-bottom: 0; }
.kmap__label {
  flex: 0 0 110px;
  font-size: 20px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #9a9aa5;
}
.kmap__badge {
  padding: 4px 16px;
  border-radius: 999px;
  font-size: 22px;
  font-weight: 700;
}
.kmap__badge--passed {
  background: rgba(255, 255, 255, 0.1);
  color: #c7c7d1;
}
.kmap__badge--active {
  background: rgba(46, 204, 64, 0.18);
  color: #5fe27a;
}

/* ---- group list ---- */
.kmap__list {
  margin: 0;
  padding: 8px;
  list-style: none;
  max-height: 560px;
  overflow-y: auto;
}
.kmap__list-item {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 18px 16px;
  border: none;
  border-radius: 14px;
  background: none;
  color: inherit;
  text-align: left;
  cursor: pointer;
}
.kmap__list-item:active { background: rgba(255, 255, 255, 0.06); }
.kmap__list-dot {
  flex: 0 0 auto;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
}
.kmap__list-dot--active {
  background: #2ecc40;
  box-shadow: 0 0 8px #2ecc40;
}
.kmap__list-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.kmap__list-name {
  font-size: 25px;
  font-weight: 600;
}
.kmap__list-date {
  font-size: 19px;
  color: #9a9aa5;
}
.kmap__list-chevron {
  flex: 0 0 auto;
  font-size: 34px;
  color: #6a6a75;
}
</style>
