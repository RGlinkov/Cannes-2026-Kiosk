<!-- src/components/KioskSpeakers.vue
     Speaker wall for the kiosk.
     - Round avatars.
     - Shows one page of speakers (3 x 3) and rotates to the next page
       every 30 seconds, wrapping around at the end.
     - Prev / Next buttons for manual browsing; any manual action
       restarts the 30 s timer.
-->
<template>
  <div class="kspeakers" :class="`kspeakers--${orientation}`">

    <div class="kspeakers__top">
      <p class="kspeakers__count">
        {{ rangeStart }}–{{ rangeEnd }} <span class="kspeakers__count-total">of {{ speakers.length }} speakers</span>
      </p>
      <div class="kspeakers__nav">
        <button type="button" class="kspeakers__nav-btn" aria-label="Previous speakers" @click="prevPage">‹</button>
        <span class="kspeakers__page">{{ page + 1 }} / {{ pageCount }}</span>
        <button type="button" class="kspeakers__nav-btn" aria-label="Next speakers" @click="nextPage">›</button>
      </div>
    </div>

    <Transition name="kpage" mode="out-in">
      <div class="kspeakers__grid" :class="`kspeakers__grid--${orientation}`" :key="page">
        <button
          v-for="speaker in pageSpeakers"
          :key="speaker.fullName"
          type="button"
          class="kspeakers__card"
          :aria-label="`Open ${speaker.fullName} details`"
          @click="openSpeaker(speaker)">
          <img v-if="speaker.avatarUrl" :src="speaker.avatarUrl" :alt="speaker.fullName"
            class="kspeakers__img" :class="`kspeakers__img--${orientation}`" />
          <div v-else class="kspeakers__img kspeakers__img--placeholder"
            :class="`kspeakers__img--${orientation}`">
            {{ initials(speaker.fullName) }}
          </div>
          <h3 class="kspeakers__name" :class="`kspeakers__name--${orientation}`">{{ speaker.fullName }}</h3>
          <div class="kspeakers__info">
            <p class="kspeakers__company" :class="`kspeakers__company--${orientation}`">{{ speaker.company }}</p>
            <p class="kspeakers__position" :class="`kspeakers__position--${orientation}`">{{ speaker.position }}</p>
          </div>
        </button>
      </div>
    </Transition>

    <!-- progress to the next automatic rotation -->
    <div class="kspeakers__progress" aria-hidden="true">
      <div class="kspeakers__progress-fill" :key="progressKey"></div>
    </div>

    <!-- ---- speaker details card ---- -->
    <div v-if="selected" class="kcard" @click.self="close">
      <div class="kcard__panel" :class="`kcard__panel--${orientation}`">
        <div class="kcard__bar" :class="`kcard__bar--${orientation}`"></div>

        <button type="button" class="kcard__close" aria-label="Close" @click="close">✕</button>

        <img v-if="selected.avatarUrl" :src="selected.avatarUrl" :alt="selected.fullName"
          class="kcard__avatar" :class="`kcard__avatar--${orientation}`" />
        <div v-else class="kcard__avatar kcard__avatar--placeholder" :class="`kcard__avatar--${orientation}`">
          {{ initials(selected.fullName) }}
        </div>

        <h2 class="kcard__name" :class="`kcard__name--${orientation}`">{{ selected.fullName }}</h2>
        <p v-if="selected.company" class="kcard__company" :class="`kcard__company--${orientation}`">{{ selected.company }}</p>
        <p v-if="selected.position" class="kcard__position" :class="`kcard__position--${orientation}`">{{ selected.position }}</p>

        <template v-if="selected.linkedInUrl">
          <div class="kcard__qr" :class="`kcard__qr--${orientation}`">
            <img v-if="qrDataUrl" :src="qrDataUrl" alt="QR code to LinkedIn profile" />
            <span v-else class="kcard__qr-loading">…</span>
          </div>
          <p class="kcard__hint" :class="`kcard__hint--${orientation}`">Scan with your phone to view the LinkedIn profile</p>
        </template>

        <button type="button" class="kcard__back" :class="`kcard__back--${orientation}`" @click="close">Back to speakers</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount, PropType } from 'vue'
import QRCode from 'qrcode'
import { Speaker } from '@/services/types'
import type { Orientation } from '@/composables/useOrientation'

const props = defineProps({
  speakers: { type: Object as PropType<Speaker[]>, required: true },
  accentColor: { type: String, required: true },
  orientation: { type: String as PropType<Orientation>, default: 'portrait' }
})

// portrait: 3 cols x 3 rows; landscape: 5 cols x 2 rows — both fit without scrolling
const PAGE_SIZE = computed(() => props.orientation === 'landscape' ? 10 : 9)
const ROTATE_EVERY_MS = 30_000   // rotate to the next group of speakers every 30 s

const page = ref(0)
const progressKey = ref(0)       // re-mounts the progress bar to restart its CSS animation

const pageCount = computed(() => Math.max(1, Math.ceil(props.speakers.length / PAGE_SIZE.value)))
const pageSpeakers = computed(() =>
  props.speakers.slice(page.value * PAGE_SIZE.value, (page.value + 1) * PAGE_SIZE.value))
const rangeStart = computed(() => page.value * PAGE_SIZE.value + 1)
const rangeEnd = computed(() => Math.min((page.value + 1) * PAGE_SIZE.value, props.speakers.length))

let rotateTimer = 0

const restartTimer = () => {
  window.clearInterval(rotateTimer)
  progressKey.value++
  rotateTimer = window.setInterval(advance, ROTATE_EVERY_MS)
}

const advance = () => {
  page.value = (page.value + 1) % pageCount.value
  progressKey.value++
}

const nextPage = () => {
  page.value = (page.value + 1) % pageCount.value
  restartTimer()
}
const prevPage = () => {
  page.value = (page.value - 1 + pageCount.value) % pageCount.value
  restartTimer()
}

const initials = (name: string): string =>
  name.split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase()

/* ---- speaker details card ---- */
const selected = ref<Speaker | null>(null)
const qrDataUrl = ref('')

const openSpeaker = async (speaker: Speaker) => {
  selected.value = speaker
  qrDataUrl.value = ''
  if (!speaker.linkedInUrl) return
  try {
    // black-on-white with a quiet zone: maximum scan reliability on a screen
    qrDataUrl.value = await QRCode.toDataURL(speaker.linkedInUrl, {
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

/* Pause auto-rotation while a card is open so it can't swap the page out
   from under the visitor; restart the timer fresh on close. */
watch(selected, isOpen => {
  if (isOpen) window.clearInterval(rotateTimer)
  else restartTimer()
})

onMounted(restartTimer)
onBeforeUnmount(() => window.clearInterval(rotateTimer))
</script>

<style scoped>
.kspeakers {
  display: flex;
  flex-direction: column;
  padding: 32px 48px 0;
}
/* fill the area below the 140px top bar, minus the 80px page padding */
.kspeakers--portrait  { height: 1700px; } /* 1920 - 140 - 80 */
.kspeakers--landscape { height: 860px; }  /* 1080 - 140 - 80 */

/* ---- header row: range + manual nav ---- */
.kspeakers__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.kspeakers__count {
  font-size: 25px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
}
.kspeakers__count-total {
  font-weight: 500;
  color: #d0d0d0;
}

.kspeakers__nav {
  display: flex;
  align-items: center;
  gap: 24px;
}
.kspeakers__nav-btn {
  width: 96px;
  height: 96px;
  border: 2px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  background: #15151a;
  color: var(--accent);
  font-size: 52px;
  line-height: 1;
  cursor: pointer;
}
.kspeakers__nav-btn:active { background: var(--accent); color: #0b0b0e; }
.kspeakers__page {
  min-width: 120px;
  text-align: center;
  font-size: 28px;
  font-weight: 600;
  color: #d0d0d0;
}

/* ---- speaker grid (one page, no scrolling) ---- */
.kspeakers__grid {
  flex: 1;
  display: grid;
  gap: 15px 28px;
}
.kspeakers__grid--portrait {
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
}
.kspeakers__grid--landscape {
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(2, 1fr);
}

/* page crossfade */
.kpage-enter-active,
.kpage-leave-active { transition: opacity 0.35s ease, transform 0.35s ease; }
.kpage-enter-from { opacity: 0; transform: translateX(36px); }
.kpage-leave-to   { opacity: 0; transform: translateX(-36px); }

@media (prefers-reduced-motion: reduce) {
  .kpage-enter-active,
  .kpage-leave-active { transition: none; }
}

/* ---- card (tappable) ---- */
.kspeakers__card {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 0;
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  font: inherit;
  color: inherit;
  text-align: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.kspeakers__card:active { transform: scale(0.97); }
.kspeakers__card:active .kspeakers__img { border-color: var(--accent); }

.kspeakers__img {
  border-radius: 50%;
  object-fit: cover;
  background: var(--accent);
  border: 4px solid rgba(255, 255, 255, 0.12);
}
.kspeakers__img--portrait {
  width: 270px;
  height: 270px;
}
.kspeakers__img--landscape {
  width: 190px;
  height: 190px;
}
.kspeakers__img--placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: #0b0b0e;
}
.kspeakers__img--placeholder.kspeakers__img--portrait { font-size: 84px; }
.kspeakers__img--placeholder.kspeakers__img--landscape { font-size: 60px; }

.kspeakers__name {
  font-weight: 700;
  line-height: 1.05;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: -0.03em;
}
.kspeakers__name--portrait {
  margin: 16px 4px 10px;
  font-size: 25px;
}
.kspeakers__name--landscape {
  margin: 12px 4px 8px;
  font-size: 22px;
}

.kspeakers__info {
  width: 100%;
  border-top: 2px solid rgba(255, 255, 255, 0.15);
  padding: 10px 4px 0;
  text-align: center;
}
.kspeakers__company {
  font-weight: 800;
  text-transform: uppercase;
  margin-bottom: 6px;
}
.kspeakers__company--portrait  { font-size: 23px; }
.kspeakers__company--landscape { font-size: 21px; }

.kspeakers__position {
  font-weight: 500;
  line-height: 1.2;
  color: #d0d0d0;
  /* long titles (e.g. Ravi Dhar) get clamped so rows stay even */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.kspeakers__position--portrait {
  font-size: 19px;
  -webkit-line-clamp: 3;
}
.kspeakers__position--landscape {
  font-size: 18px;
  -webkit-line-clamp: 2;
}

/* ---- 30 s rotation progress (thin accent line at the bottom) ---- */
.kspeakers__progress {
  height: 6px;
  margin-top: 24px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}
.kspeakers__progress-fill {
  height: 100%;
  background: var(--accent);
  animation: kprogress 30s linear forwards;
}
@keyframes kprogress {
  from { width: 0; }
  to   { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .kspeakers__progress { display: none; }
}

/* ---- speaker details card overlay ---- */
.kcard {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.78);
  display: flex;
  align-items: center;
  justify-content: center;
}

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

.kcard__bar { height: 14px; background: var(--accent); }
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

.kcard__avatar {
  border-radius: 50%;
  object-fit: cover;
  background: var(--accent);
  border: 4px solid rgba(255, 255, 255, 0.12);
}
.kcard__avatar--portrait  { width: 360px; height: 360px; margin-bottom: 32px; }
.kcard__avatar--landscape { width: 240px; height: 240px; margin-bottom: 20px; }
.kcard__avatar--placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: #0b0b0e;
}
.kcard__avatar--placeholder.kcard__avatar--portrait  { font-size: 120px; }
.kcard__avatar--placeholder.kcard__avatar--landscape { font-size: 80px; }

.kcard__name {
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--accent);
}
.kcard__name--portrait  { font-size: 60px; }
.kcard__name--landscape { font-size: 42px; }

.kcard__company {
  margin-top: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #f5f5f5;
}
.kcard__company--portrait  { font-size: 34px; }
.kcard__company--landscape { font-size: 28px; }

.kcard__position {
  margin-top: 8px;
  font-weight: 500;
  color: #d0d0d0;
}
.kcard__position--portrait  { font-size: 28px; }
.kcard__position--landscape { font-size: 24px; }

/* QR on a white panel — dark modules on light is what scanners expect */
.kcard__qr {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
}
.kcard__qr--portrait  { width: 380px; height: 380px; margin-top: 48px; border-radius: 24px; }
.kcard__qr--landscape { width: 240px; height: 240px; margin-top: 28px; border-radius: 18px; }
.kcard__qr--portrait img  { width: 348px; height: 348px; }
.kcard__qr--landscape img { width: 216px; height: 216px; }
.kcard__qr-loading { font-size: 72px; color: #0b0b0e; }

.kcard__hint { font-weight: 600; }
.kcard__hint--portrait  { margin-top: 34px; font-size: 34px; }
.kcard__hint--landscape { margin-top: 24px; font-size: 28px; }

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
