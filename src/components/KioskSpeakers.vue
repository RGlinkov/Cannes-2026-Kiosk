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
        <div v-for="speaker in pageSpeakers" :key="speaker.fullName" class="kspeakers__card">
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
        </div>
      </div>
    </Transition>

    <!-- progress to the next automatic rotation -->
    <div class="kspeakers__progress" aria-hidden="true">
      <div class="kspeakers__progress-fill" :key="progressKey"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, PropType } from 'vue'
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

/* ---- card ---- */
.kspeakers__card {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 0;
}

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
</style>
