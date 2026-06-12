<!-- src/components/kiosk/KioskMenu.vue
     Main kiosk page: header image (1080x480), 2x2 grid of buttons
     (each icon 540x480), footer image (1080x480).
     Put the generated PNGs into @/assets/kiosk/
-->
<template>
  <div class="kmenu">
    <img class="kmenu__header" src="@/assets/kiosk/kiosk-header.png" alt="Insights Cannes 2026" />

    <nav class="kmenu__grid">
      <button type="button" class="kmenu__btn" @click="$emit('navigate', 'agenda')">
        <img src="@/assets/kiosk/kiosk-btn-agenda.png" alt="Agenda" />
      </button>
      <button type="button" class="kmenu__btn" @click="$emit('navigate', 'speakers')">
        <img src="@/assets/kiosk/kiosk-btn-speakers.png" alt="Speakers" />
      </button>
      <button type="button" class="kmenu__btn" @click="$emit('navigate', 'sponsors')">
        <img src="@/assets/kiosk/kiosk-btn-sponsors.png" alt="Sponsors" />
      </button>
      <button type="button" class="kmenu__btn" @click="$emit('navigate', 'floorplan')">
        <img src="@/assets/kiosk/kiosk-btn-floorplan.png" alt="Floor plan" />
      </button>
    </nav>

    <img class="kmenu__footer" src="@/assets/kiosk/kiosk-footer.png" alt="" />
  </div>
</template>

<script setup lang="ts">
defineProps({
  accentColor: { type: String, required: true }
})
defineEmits<{
  (e: 'navigate', view: 'agenda' | 'speakers' | 'sponsors' | 'floorplan'): void
}>()
</script>

<style scoped>
/* 480 (header) + 960 (two button rows) + 480 (footer) = 1920 exactly */
.kmenu {
  display: flex;
  flex-direction: column;
  width: 1080px;
  height: 1920px;
}

.kmenu__header,
.kmenu__footer {
  width: 1080px;
  height: 480px;
  display: block;
}

.kmenu__grid {
  display: grid;
  grid-template-columns: 540px 540px;
  grid-template-rows: 480px 480px;
}

.kmenu__btn {
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.kmenu__btn img {
  width: 540px;
  height: 480px;
  display: block;
}
.kmenu__btn:active img {
  transform: scale(0.96);
  transition: transform 0.08s ease;
}
</style>
