<!-- App.vue — kiosk shell for INSIGHTS CANNES 2026.
     Supports two panel orientations:
       • portrait  1080 x 1920
       • landscape 1920 x 1080
     Orientation is derived from the viewport (see useOrientation).
     Navigation is internal state, so the kiosk stays on one URL.
     After IDLE_TIMEOUT_MS without a touch it returns to the menu. -->
<template>
  <div class="kiosk" :class="`kiosk--${orientation}`" :style="{ '--accent': ACCENT }">

    <!-- ============ MENU ============ -->
    <KioskMenu
      v-if="view === 'menu'"
      :accent-color="ACCENT"
      :orientation="orientation"
      @navigate="go" />

    <!-- ============ SUB PAGES ============ -->
    <template v-else>
      <header class="kiosk__bar">
        <button class="kiosk__home" type="button" aria-label="Back to menu" @click="go('menu')">
          <span class="kiosk__home-icon">&#8962;</span>
          <span>Menu</span>
        </button>
        <h1 class="kiosk__bar-title">{{ viewTitle }}</h1>
        <span class="kiosk__bar-brand">
          CANNES&nbsp;2026
        </span>
        <span class="kiosk__bar-logo">
          <img src="@/assets/img/logo.svg"/>
        </span>
      </header>

      <main class="kiosk__content">
        <KioskAgenda   v-if="view === 'agenda'"   :sections="sections"    :accent-color="ACCENT" :show-speakers="true" />
        <KioskSpeakers v-if="view === 'speakers'" :speakers="speakers"    :accent-color="ACCENT" :orientation="orientation" />
        <KioskSponsors v-if="view === 'sponsors'" :partners="allPartners" :partner-types="partnerTypes" :accent-color="ACCENT" :orientation="orientation" />

        <div v-if="view === 'floorplan'" class="kiosk__floorplan" :class="`kiosk__floorplan--${orientation}`">
          <!-- Floor plan image will be provided later. Drop it into
               src/assets/kiosk/floor-plan.png and uncomment: -->
          <!-- <img src="@/assets/kiosk/floor-plan.png" alt="Floor plan" /> -->
          <p>Floor plan coming soon</p>
        </div>
      </main>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import KioskMenu from '@/components/KioskMenu.vue'
import KioskAgenda from '@/components/KioskAgenda.vue'
import KioskSpeakers from '@/components/KioskSpeakers.vue'
import KioskSponsors from '@/components/KioskSponsors.vue'
import { speakers, sections, allPartners, partnerTypes } from '@/data/Cannes'
import { useOrientation } from '@/composables/useOrientation'

type KioskView = 'menu' | 'agenda' | 'speakers' | 'sponsors' | 'floorplan'

const ACCENT = '#FFD60A'          // event.accentColour of Cannes 2026
const IDLE_TIMEOUT_MS = 120_000   // return to menu after 2 min of inactivity

const { orientation } = useOrientation()

const view = ref<KioskView>('menu')

const viewTitle = computed(() => ({
  menu: '',
  agenda: 'Agenda',
  speakers: 'Speakers',
  sponsors: 'Sponsors',
  floorplan: 'Plan'
}[view.value]))

const go = (target: KioskView) => {
  view.value = target
  window.scrollTo({ top: 0 })
}

// ---- Idle timer: any touch resets it; on expiry, return to menu ----
let idleTimer = 0
const resetIdle = () => {
  window.clearTimeout(idleTimer)
  idleTimer = window.setTimeout(() => go('menu'), IDLE_TIMEOUT_MS)
}
const idleEvents = ['pointerdown', 'touchstart', 'wheel', 'keydown'] as const

onMounted(() => {
  idleEvents.forEach(e => window.addEventListener(e, resetIdle, { passive: true }))
  resetIdle()
})

onBeforeUnmount(() => {
  idleEvents.forEach(e => window.removeEventListener(e, resetIdle))
  window.clearTimeout(idleTimer)
})
</script>

<style scoped>
/* Two fixed panel sizes: portrait 1080x1920, landscape 1920x1080. */
.kiosk {
  margin: 0 auto;
  background: #0b0b0e;
  color: #f5f5f5;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.kiosk--portrait {
  width: 1080px;
  min-height: 1920px;
}
.kiosk--landscape {
  width: 1920px;
  min-height: 1080px;
}

/* ---- top bar on sub pages ---- */
.kiosk__bar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 32px;
  height: 140px;
  padding: 0 48px;
  background: #0b0b0e;
  border-bottom: 2px solid rgba(255, 255, 255, 0.12);
}

.kiosk__home {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 220px;
  min-height: 96px;
  padding: 0 36px;
  border: none;
  border-radius: 20px;
  background: var(--accent);
  color: #0b0b0e;
  font: inherit;
  font-size: 34px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  cursor: pointer;
}
.kiosk__home:active { transform: scale(0.97); }
.kiosk__home-icon { font-size: 44px; line-height: 1; }

.kiosk__bar-title {
  flex: 1;
  font-size: 44px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: -0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.kiosk__bar-logo {
  display: flex;
  align-items: stretch;
  height: 100%;
  padding: 12px 0;        /* optional: add a little breathing room */
}

.kiosk__bar-logo img {
  height: 100%;
  width: auto;
  display: block;
}

.kiosk__bar-brand {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--accent);
}

.kiosk__content { padding-bottom: 80px; }

.kiosk__floorplan {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  color: #d0d0d0;
}
.kiosk__floorplan--portrait  { min-height: 1500px; }
.kiosk__floorplan--landscape { min-height: 780px; }
.kiosk__floorplan img { width: 100%; height: auto; }
</style>
