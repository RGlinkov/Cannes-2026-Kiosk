<!-- src/components/KioskSponsors.vue
     Partners & sponsors for the kiosk, grouped by tier with logo size
     decreasing per tier.
     Every sponsor is tappable: a card opens with the logo, name, tier
     and a QR code of the company website — the kiosk has no browser,
     so visitors scan the QR with their phone instead.
-->
<template>
  <div class="ksponsors" :class="`ksponsors--${orientation}`">
    <!-- ---- landscape: one tier at a time, auto-advancing carousel ---- -->
    <template v-if="orientation === 'landscape'">
      <div class="ksponsors__carousel">
        <transition name="ksponsors-fade" mode="out-in">
          <section :key="activeTier" class="ksponsors__tier ksponsors__tier--active">
            <h3 class="ksponsors__heading">{{ activeTier }}</h3>
            <div class="ksponsors__logos">
              <button
                v-for="partner in partnersOf(activeTier)"
                :key="partner.name"
                type="button"
                class="ksponsors__logo"
                :aria-label="`Open ${partner.name} card`"
                @click="openPartner(partner, activeTier)"
                density="compact">
                <img v-if="partner.logoUrl" :src="partner.logoUrl" :alt="partner.name" :style="{ height: logoHeight(activeIndex) }" />
                <span v-else class="ksponsors__fallback" :style="{ fontSize: logoHeight(activeIndex, 0.35) }">{{ partner.name }}</span>
              </button>
            </div>
          </section>
        </transition>
      </div>

      <!-- tier progress indicator: tap a dot to jump to that tier -->
      <div class="ksponsors__dots">
        <button
          v-for="(partnerType, ti) in partnerTypes"
          :key="partnerType"
          type="button"
          class="ksponsors__dot"
          :class="{ 'ksponsors__dot--active': ti === activeIndex }"
          :aria-label="`Show ${partnerType}`"
          @click="goToTier(ti)"></button>
      </div>
    </template>

    <!-- ---- portrait: every tier stacked ---- -->
    <section v-else v-for="(partnerType, ti) in partnerTypes" :key="partnerType" class="ksponsors__tier">
      <h3 class="ksponsors__heading">{{ partnerType }}</h3>
      <div class="ksponsors__logos">
        <button
          v-for="partner in partnersOf(partnerType)"
          :key="partner.name"
          type="button"
          class="ksponsors__logo"
          :aria-label="`Open ${partner.name} card`"
          @click="openPartner(partner, partnerType)">
          <img v-if="partner.logoUrl" :src="partner.logoUrl" :alt="partner.name" :style="{ height: logoHeight(ti) }" />
          <span v-else class="ksponsors__fallback" :style="{ fontSize: logoHeight(ti, 0.35) }">{{ partner.name }}</span>
        </button>
      </div>
    </section>

    <!-- ---- sponsor card ---- -->
    <div v-if="selected" class="kcard" @click.self="close">
      <div class="kcard__panel" :class="`kcard__panel--${orientation}`">
        <div class="kcard__bar" :class="`kcard__bar--${orientation}`"></div>

        <button type="button" class="kcard__close" aria-label="Close" @click="close">✕</button>

        <div class="kcard__logo-wrap" :class="`kcard__logo-wrap--${orientation}`">
          <img v-if="selected.partner.logoUrl" :src="selected.partner.logoUrl" :alt="selected.partner.name"
            class="kcard__logo" :class="`kcard__logo--${orientation}`" />
          <span v-else class="kcard__logo-fallback" :class="`kcard__logo-fallback--${orientation}`">{{ selected.partner.name }}</span>
        </div>

        <h2 class="kcard__name" :class="`kcard__name--${orientation}`">{{ selected.partner.name }}</h2>
        <p class="kcard__tier" :class="`kcard__tier--${orientation}`">{{ selected.tier }}</p>

        <template v-if="selected.partner.companyUrl">
          <div class="kcard__qr" :class="`kcard__qr--${orientation}`">
            <img v-if="qrDataUrl" :src="qrDataUrl" alt="QR code to website" />
            <span v-else class="kcard__qr-loading">…</span>
          </div>
          <p class="kcard__hint" :class="`kcard__hint--${orientation}`">Scan with your phone to visit the website</p>
          <p class="kcard__url" :class="`kcard__url--${orientation}`">{{ prettyUrl(selected.partner.companyUrl) }}</p>
        </template>

        <button type="button" class="kcard__back" :class="`kcard__back--${orientation}`" @click="close">Back to sponsors</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount, PropType } from 'vue'
import QRCode from 'qrcode'
import { Partner } from '@/services/types'
import type { Orientation } from '@/composables/useOrientation'

const props = defineProps({
  partners: { type: Object as PropType<Partner[]>, required: true },
  partnerTypes: { type: Object as PropType<string[]>, required: true },
  accentColor: { type: String, required: true },
  orientation: { type: String as PropType<Orientation>, default: 'portrait' }
})

const selected = ref<{ partner: Partner; tier: string } | null>(null)
const qrDataUrl = ref('')

const partnersOf = (type: string): Partner[] =>
  props.partners.filter(p => p.type === type)

/* ---- landscape carousel: cycle one tier at a time, 20s each ---- */
const TIER_INTERVAL_MS = 20_000

const activeIndex = ref(0)
const activeTier = computed(() => props.partnerTypes[activeIndex.value] ?? '')

let tierTimer = 0
const advanceTier = () => {
  if (props.partnerTypes.length === 0) return
  activeIndex.value = (activeIndex.value + 1) % props.partnerTypes.length
}
const startCarousel = () => {
  stopCarousel()
  if (props.orientation !== 'landscape' || props.partnerTypes.length < 2) return
  tierTimer = window.setInterval(advanceTier, TIER_INTERVAL_MS)
}
const stopCarousel = () => {
  window.clearInterval(tierTimer)
  tierTimer = 0
}
/* Tapping a dot jumps to a tier and restarts the timer so the freshly
   chosen tier gets its full dwell time before advancing. */
const goToTier = (index: number) => {
  activeIndex.value = index
  startCarousel()
}

onMounted(startCarousel)
onBeforeUnmount(stopCarousel)
watch(() => props.orientation, startCarousel)
/* Pause auto-advance while a sponsor card is open so it can't swap the
   tier out from under the visitor; resume on close. */
watch(selected, isOpen => (isOpen ? stopCarousel() : startCarousel()))

/* Tier 0 biggest, each next tier 20% smaller (mirrors partners.vue). */
const BASE_REM = 4.5
const logoHeight = (tierIndex: number, factor = 1): string =>
  `${BASE_REM * factor * (1 - 0.15  * tierIndex)}rem`

const openPartner = async (partner: Partner, tier: string) => {
  selected.value = { partner, tier }
  qrDataUrl.value = ''
  if (!partner.companyUrl) return
  try {
    // black-on-white with a quiet zone: maximum scan reliability on a screen
    qrDataUrl.value = await QRCode.toDataURL(partner.companyUrl, {
      width: 640,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: { dark: '#0b0b0e', light: '#ffffff' }
    })
  } catch {
    qrDataUrl.value = ''
  }
}

const close = () => {
  selected.value = null
  qrDataUrl.value = ''
}

const prettyUrl = (url: string): string =>
  url.replace(/^https?:\/\//, '').replace(/\/$/, '')
</script>

<style scoped>
.ksponsors { padding: 40px 48px 0; }

.ksponsors__tier { margin-bottom: 50px; }

/* ---- landscape carousel: one tier centred in the panel ---- */
.ksponsors--landscape { padding: 56px 64px 0; }
.ksponsors__carousel {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 640px;
}
.ksponsors__tier--active {
  width: 100%;
  margin-bottom: 0;
  text-align: center;
}
.ksponsors__tier--active .ksponsors__heading { margin-bottom: 56px; }
.ksponsors__tier--active .ksponsors__logos {
  justify-content: center;
  gap: 40px;
}

/* crossfade between tiers */
.ksponsors-fade-enter-active,
.ksponsors-fade-leave-active { transition: opacity 0.5s ease; }
.ksponsors-fade-enter-from,
.ksponsors-fade-leave-to { opacity: 0; }

/* tier progress dots */
.ksponsors__dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
  margin-top: 48px;
}
.ksponsors__dot {
  width: 26px;
  height: 26px;
  padding: 0;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}
.ksponsors__dot--active {
  background: var(--accent);
  border-color: var(--accent);
  transform: scale(1.15);
}

.ksponsors__heading {
  margin-bottom: 36px;
  font-size: 38px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  color: var(--accent);
}

.ksponsors__logos {
  display: flex;
  flex-wrap: wrap;
  gap: 15px 15px;
  align-items: center;
}

/* tappable sponsor tile */
.ksponsors__logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  min-width: 200px;
  min-height: 130px;
  padding: 24px 28px;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  background: #131318;
  font: inherit;
  color: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ksponsors__logo:active {
  background: #1d1d24;
  border-color: var(--accent);
  transform: scale(0.97);
}
.ksponsors__logo img {
  width: auto;
  max-width: 420px;
  object-fit: contain;
}
.ksponsors__name {
  font-size: 22px;
  color: #d0d0d0;
  letter-spacing: 0.04em;
}
.ksponsors__fallback {
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #f5f5f5;
}

/* ---- sponsor card overlay ---- */
.kcard {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.78);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ---- card panel: shared, then per-orientation sizing ---- */
.kcard__panel {
  position: relative;
  max-width: calc(100vw - 48px);
  max-height: 95vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #15151a;
  border-radius: 28px;
  overflow: hidden auto;
  text-align: center;
}
.kcard__panel--portrait  { width: 1000px; padding: 0 72px 64px; }
.kcard__panel--landscape { width: 860px;  padding: 0 64px 48px; }

.kcard__bar {
  height: 14px;
  background: var(--accent);
}
/* the bar bleeds past the panel padding on both sides */
.kcard__bar--portrait  { width: calc(100% + 144px); margin-bottom: 56px; }
.kcard__bar--landscape { width: calc(100% + 128px); margin-bottom: 36px; }

.kcard__close {
  position: absolute;
  top: 36px;
  right: 36px;
  width: 96px;
  height: 96px;
  border: 2px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  background: transparent;
  color: #f5f5f5;
  font-size: 40px;
  cursor: pointer;
}

.kcard__logo-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
}
.kcard__logo-wrap--portrait  { min-height: 220px; margin-bottom: 32px; }
.kcard__logo-wrap--landscape { min-height: 150px; margin-bottom: 20px; }

.kcard__logo { object-fit: contain; }
.kcard__logo--portrait  { max-width: 700px; max-height: 220px; }
.kcard__logo--landscape { max-width: 480px; max-height: 150px; }

.kcard__logo-fallback {
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}
.kcard__logo-fallback--portrait  { font-size: 68px; }
.kcard__logo-fallback--landscape { font-size: 52px; }

.kcard__name {
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--accent);
}
.kcard__name--portrait  { font-size: 60px; }
.kcard__name--landscape { font-size: 42px; }

.kcard__tier {
  margin-top: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #d0d0d0;
}
.kcard__tier--portrait  { font-size: 32px; }
.kcard__tier--landscape { font-size: 26px; }

/* QR on a white panel — dark modules on light is what scanners expect */
.kcard__qr {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
}
.kcard__qr--portrait  { width: 680px; height: 680px; margin-top: 48px; border-radius: 28px; }
.kcard__qr--landscape { width: 380px; height: 380px; margin-top: 28px; border-radius: 20px; }
.kcard__qr--portrait img  { width: 632px; height: 632px; }
.kcard__qr--landscape img { width: 348px; height: 348px; }
.kcard__qr-loading { font-size: 72px; color: #0b0b0e; }

.kcard__hint { font-weight: 600; }
.kcard__hint--portrait  { margin-top: 34px; font-size: 34px; }
.kcard__hint--landscape { margin-top: 24px; font-size: 28px; }

.kcard__url {
  margin-top: 10px;
  color: var(--accent);
  word-break: break-all;
}
.kcard__url--portrait  { font-size: 28px; }
.kcard__url--landscape { font-size: 24px; }

.kcard__back {
  width: 100%;
  border: none;
  border-radius: 22px;
  background: var(--accent);
  color: #0b0b0e;
  font: inherit;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
}
.kcard__back--portrait  { min-height: 130px; margin-top: 48px; font-size: 38px; }
.kcard__back--landscape { min-height: 100px; margin-top: 28px; font-size: 32px; }
</style>