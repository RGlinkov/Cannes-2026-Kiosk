<!-- src/components/KioskMenu.vue
     Main kiosk page. Two layouts, chosen by `orientation`:

       portrait  (1080x1920): header image (1080x480), 2x2 grid of buttons
                              (each icon 540x480), footer image (1080x480).
       landscape (1920x1080): header image (1920x200) + a single row of
                              four square button icons (each 960x960).

     Drop the generated PNGs into @/assets/img/. Portrait uses the
     `kiosk-*` set, landscape uses the `kiosk-*-landscape` set.

     Style naming: base class = shared styles; `--portrait` / `--landscape`
     suffixes = orientation-specific styles.
-->
<template>
  <!-- ============ LANDSCAPE 1920x1080 ============ -->
  <div v-if="orientation === 'landscape'" class="kmenu kmenu--landscape">
    <img class="kmenu__header kmenu__header--landscape"
         src="@/assets/img/kiosk-header-landscape.png" alt="Insights Cannes 2026" />
    <nav class="kmenu__nav kmenu__nav--landscape">
      <button type="button" class="kmenu__btn kmenu__btn--landscape" @click="$emit('navigate', 'agenda')">
        <img class="kmenu__icon kmenu__icon--landscape" src="@/assets/img/kiosk-btn-agenda-landscape.png" alt="Agenda" />
      </button>
      <button type="button" class="kmenu__btn kmenu__btn--landscape" @click="$emit('navigate', 'speakers')">
        <img class="kmenu__icon kmenu__icon--landscape" src="@/assets/img/kiosk-btn-speakers-landscape.png" alt="Speakers" />
      </button>
      <button type="button" class="kmenu__btn kmenu__btn--landscape" @click="$emit('navigate', 'sponsors')">
        <img class="kmenu__icon kmenu__icon--landscape" src="@/assets/img/kiosk-btn-sponsors-landscape.png" alt="Sponsors" />
      </button>
      <button type="button" class="kmenu__btn kmenu__btn--landscape" @click="$emit('navigate', 'floorplan')">
        <img class="kmenu__icon kmenu__icon--landscape" src="@/assets/img/kiosk-btn-floorplan-landscape.png" alt="Floor plan" />
      </button>
    </nav>
  </div>

  <!-- ============ PORTRAIT 1080x1920 ============ -->
  <div v-else class="kmenu kmenu--portrait">
    <img class="kmenu__header kmenu__header--portrait"
         src="@/assets/img/kiosk-header.png" alt="Insights Cannes 2026" />

    <nav class="kmenu__nav kmenu__nav--portrait">
      <button type="button" class="kmenu__btn kmenu__btn--portrait" @click="$emit('navigate', 'agenda')">
        <img class="kmenu__icon kmenu__icon--portrait" src="@/assets/img/kiosk-btn-agenda.png" alt="Agenda" />
      </button>
      <button type="button" class="kmenu__btn kmenu__btn--portrait" @click="$emit('navigate', 'speakers')">
        <img class="kmenu__icon kmenu__icon--portrait" src="@/assets/img/kiosk-btn-speakers.png" alt="Speakers" />
      </button>
      <button type="button" class="kmenu__btn kmenu__btn--portrait" @click="$emit('navigate', 'sponsors')">
        <img class="kmenu__icon kmenu__icon--portrait" src="@/assets/img/kiosk-btn-sponsors.png" alt="Sponsors" />
      </button>
      <button type="button" class="kmenu__btn kmenu__btn--portrait" @click="$emit('navigate', 'floorplan')">
        <img class="kmenu__icon kmenu__icon--portrait" src="@/assets/img/kiosk-btn-floorplan.png" alt="Floor plan" />
      </button>
    </nav>

    <img class="kmenu__footer kmenu__footer--portrait" src="@/assets/img/kiosk-footer.png" alt="" />
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue'
import type { Orientation } from '@/composables/useOrientation'

defineProps({
  accentColor: { type: String, required: true },
  orientation: { type: String as PropType<Orientation>, default: 'portrait' }
})
defineEmits<{
  (e: 'navigate', view: 'agenda' | 'speakers' | 'sponsors' | 'floorplan'): void
}>()
</script>

<style scoped>
/* ---- shared ---- */
.kmenu {
  display: flex;
  flex-direction: column;
}
.kmenu__header { display: block; }
.kmenu__btn {
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.kmenu__icon { display: block; }
.kmenu__btn:active .kmenu__icon {
  transform: scale(0.96);
  transition: transform 0.08s ease;
}

/* ---- portrait: 480 (header) + 960 (two button rows) + 480 (footer) = 1920 ---- */
.kmenu--portrait {
  width: 1080px;
  height: 1920px;
}
.kmenu__header--portrait {
  width: 1080px;
  height: 480px;
}
.kmenu__footer--portrait {
  width: 1080px;
  height: 480px;
  display: block;
}
.kmenu__nav--portrait {
  display: grid;
  grid-template-columns: 540px 540px;
  grid-template-rows: 480px 480px;
}
.kmenu__icon--portrait {
  width: 540px;
  height: 480px;
}

/* ---- landscape: 200 (header) + 880 (button row) = 1080 ---- */
.kmenu--landscape {
  width: 1920px;
  height: 1080px;
  max-height: 1080px;
}
.kmenu__header--landscape {
  width: 1920px;
  height: 200px;
}
.kmenu__nav--landscape {
  display: grid;
  grid-template-columns: repeat(4, 480px);
  height: 880px;
}
.kmenu__btn--landscape {
  display: flex;
  align-items: center;
  justify-content: center;
}
/* square 960x960 icons shown whole, centred in each 480-wide cell */
.kmenu__icon--landscape {
  width: 480px;
  height: 100%;
  object-fit: contain;
}
</style>
