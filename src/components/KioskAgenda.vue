<!-- src/components/kiosk/KioskAgenda.vue
     Touch agenda for the kiosk: day tabs -> slot list -> full-screen details.
     Reuses the same EventSection/EventSlot data as agenda.vue.
-->
<template>
  <div class="kagenda">

    <!-- Day tabs -->
    <div class="kagenda__days">
      <button v-for="(section, i) in sections" :key="section.id" type="button"
        class="kagenda__day" :class="{ 'kagenda__day--active': i === activeDay }"
        @click="selectDay(i)">
        <span class="kagenda__day-name" v-html="section.name"></span>
        <span class="kagenda__day-date">{{ section.date ? formatDateOnly(section.date) : '' }}</span>
      </button>
    </div>

    <p class="kagenda__day-title">{{ sections[activeDay]?.title }}</p>

    <!-- Part filter -->
    <div v-if="groups.length" class="kagenda__groups">
      <button type="button" class="kagenda__group"
        :class="{ 'kagenda__group--active': activeGroup === -1 }" @click="activeGroup = -1">
        All parts
      </button>
      <button v-for="(group, gi) in groups" :key="group.name" type="button" class="kagenda__group"
        :class="{ 'kagenda__group--active': activeGroup === gi }" @click="activeGroup = gi">
        <span v-html="group.name"></span>
        <small v-if="group.timePeriod">{{ group.timePeriod }}</small>
      </button>
    </div>

    <!-- Slots -->
    <div class="kagenda__list">
      <p v-if="filteredSlots.length === 0" class="kagenda__empty">No sessions for the selected part.</p>

      <button v-for="(slot, si) in filteredSlots" :key="si" type="button" class="kagenda__slot"
        :class="{ 'kagenda__slot--networking': slot.type === 'Networking' }" @click="openSlot(slot)">
        <span class="kagenda__slot-time">
          {{ slot.startTime }}<template v-if="slot.endTime"> – {{ slot.endTime }}</template>
          <span v-if="slot.location" class="kagenda__slot-location">{{ slot.location }}</span>
        </span>
        <span class="kagenda__slot-main">
          <span class="kagenda__slot-meta">
            <span v-if="slot.type" class="kagenda__chip">{{ slot.type }}</span>
            <span v-if="slot.isParallel" class="kagenda__chip kagenda__chip--accent">Parallel — choose one</span>
            <span v-if="slot.subEventId" class="kagenda__chip kagenda__chip--accent">Registration required</span>
          </span>
          <span class="kagenda__slot-name" v-html="slot.name"></span>
          <span v-if="showSpeakers && people(slot).length" class="kagenda__slot-people">
            <img v-for="(p, pi) in people(slot).slice(0, MAX_AVATARS)" :key="pi"
              :src="p.avatarUrl" :alt="p.fullName" class="kagenda__slot-avatar" />
            <span v-if="people(slot).length > MAX_AVATARS" class="kagenda__slot-more">
              +{{ people(slot).length - MAX_AVATARS }}
            </span>
          </span>
        </span>
        <span class="kagenda__slot-arrow">›</span>
      </button>
    </div>

    <!-- Full-screen slot details -->
    <div v-if="selectedSlot" class="kdialog" @click.self="selectedSlot = null">
      <div class="kdialog__panel">
        <div class="kdialog__bar"></div>
        <div class="kdialog__head">
          <span class="kdialog__time">
            {{ selectedSlot.startTime }}<template v-if="selectedSlot.endTime"> – {{ selectedSlot.endTime }}</template>
            <span v-if="selectedSlot.location" class="kdialog__location">{{ selectedSlot.location }}</span>
          </span>
          <button type="button" class="kdialog__close" aria-label="Close" @click="selectedSlot = null">✕</button>
        </div>

        <div class="kdialog__scroll">
          <div class="kdialog__chips">
            <span v-if="selectedSlot.type" class="kagenda__chip">{{ selectedSlot.type }}</span>
            <span v-if="selectedSlot.group?.title" class="kagenda__chip">{{ selectedSlot.group.title }}</span>
            <span v-if="selectedSlot.isParallel" class="kagenda__chip kagenda__chip--accent">Parallel — choose one</span>
            <span v-if="selectedSlot.subEventId" class="kagenda__chip kagenda__chip--accent">Registration required</span>
          </div>

          <h2 class="kdialog__name" v-html="selectedSlot.name"></h2>

          <div v-if="selectedSlot.description" class="kdialog__description" v-html="selectedSlot.description"></div>

          <template v-if="showSpeakers">
            <section v-if="selectedSlot.moderators?.length" class="kdialog__people">
              <h3>{{ selectedSlot.moderators.length === 1 ? 'Moderator' : 'Moderators' }}</h3>
              <div class="kdialog__people-grid">
                <div v-for="m in selectedSlot.moderators" :key="m.fullName" class="kdialog__person">
                  <img :src="m.avatarUrl" :alt="m.fullName" />
                  <strong>{{ m.fullName }}</strong>
                  <span>{{ m.company }}</span>
                  <small>{{ m.position }}</small>
                </div>
              </div>
            </section>

            <section v-if="selectedSlot.speakers?.length" class="kdialog__people">
              <h3>{{ selectedSlot.speakers.length === 1 ? 'Speaker' : 'Speakers' }}</h3>
              <div class="kdialog__people-grid">
                <div v-for="s in selectedSlot.speakers" :key="s.fullName" class="kdialog__person">
                  <img :src="s.avatarUrl" :alt="s.fullName" />
                  <strong>{{ s.fullName }}</strong>
                  <span>{{ s.company }}</span>
                  <small>{{ s.position }}</small>
                </div>
              </div>
            </section>
          </template>

          <section v-if="selectedSlot.sponsors?.length" class="kdialog__sponsors">
            <h3>{{ selectedSlot.sponsors.length === 1 ? 'Sponsor' : 'Sponsors' }}</h3>
            <div class="kdialog__sponsors-row">
              <img v-for="(sp, spi) in selectedSlot.sponsors" :key="spi" :src="sp.logoUrl" :alt="sp.name" />
            </div>
          </section>
        </div>

        <button type="button" class="kdialog__back" @click="selectedSlot = null">Back to agenda</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, PropType } from 'vue'
import { EventSection, EventSlot, Speaker } from '@/services/types'
import { formatDateOnly } from '@/utils/date'

const props = defineProps({
  sections: { type: Object as PropType<EventSection[]>, required: true },
  accentColor: { type: String, required: true },
  showSpeakers: { type: Boolean, default: true }
})

const MAX_AVATARS = 5
const activeDay = ref(0)
const activeGroup = ref(-1)
const selectedSlot = ref<EventSlot | null>(null)

const groups = computed(() => props.sections[activeDay.value]?.groups ?? [])

const filteredSlots = computed<EventSlot[]>(() => {
  const section = props.sections[activeDay.value]
  if (!section?.slots) return []
  if (activeGroup.value === -1) return section.slots
  const group = groups.value[activeGroup.value]
  if (!group) return section.slots
  return section.slots.filter(s => s.group && s.group.name === group.name)
})

const people = (slot: EventSlot): Speaker[] =>
  [...(slot.moderators ?? []), ...(slot.speakers ?? [])].filter(p => p.avatarUrl)

const selectDay = (i: number) => {
  activeDay.value = i
  activeGroup.value = -1
}

const openSlot = (slot: EventSlot) => { selectedSlot.value = slot }

// scroll to top of list when filters change
watch([activeDay, activeGroup], () => window.scrollTo({ top: 0 }))
</script>

<style scoped>
.kagenda { padding: 40px 48px 0; }

/* ---- day tabs ---- */
.kagenda__days {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.kagenda__day {
  min-height: 130px;
  border: 2px solid rgba(255, 255, 255, 0.18);
  border-radius: 24px;
  background: #15151a;
  color: #f5f5f5;
  font: inherit;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.kagenda__day--active {
  background: var(--accent);
  border-color: var(--accent);
  color: #0b0b0e;
}
.kagenda__day-name { font-size: 38px; font-weight: 700; text-transform: uppercase; }
.kagenda__day-date { font-size: 26px; opacity: 0.75; }

.kagenda__day-title {
  margin: 28px 4px 0;
  font-size: 34px;
  font-weight: 700;
  color: var(--accent);
}

/* ---- part filter ---- */
.kagenda__groups {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding: 24px 4px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.kagenda__groups::-webkit-scrollbar {
  display: none;
}
.kagenda__group {
  flex: 0 0 auto;
  min-height: 88px;
  padding: 12px 32px;
  border: 2px solid rgba(255, 255, 255, 0.18);
  border-radius: 44px;
  background: transparent;
  color: #f5f5f5;
  font: inherit;
  font-size: 28px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 1.1;
}
.kagenda__group small { font-size: 22px; opacity: 0.65; }
.kagenda__group--active {
  background: var(--accent);
  border-color: var(--accent);
  color: #0b0b0e;
}

/* ---- slot list ---- */
.kagenda__list { display: flex; flex-direction: column; gap: 20px; padding-top: 8px; }
.kagenda__empty { padding: 80px 0; text-align: center; font-size: 32px; color: #d0d0d0; }

.kagenda__slot {
  display: flex;
  align-items: center;
  gap: 28px;
  width: 100%;
  min-height: 130px;
  padding: 28px 32px;
  text-align: left;
  border: 2px solid rgba(255, 255, 255, 0.12);
  border-left: 10px solid var(--accent);
  border-radius: 20px;
  background: #15151a;
  color: #f5f5f5;
  font: inherit;
  cursor: pointer;
}
.kagenda__slot:active { background: #1d1d24; }
.kagenda__slot--networking { border-left-color: rgba(255, 255, 255, 0.3); }

.kagenda__slot-time {
  flex: 0 0 200px;
  font-size: 30px;
  font-weight: 700;
  color: var(--accent);
}
.kagenda__slot--networking .kagenda__slot-time { color: #d0d0d0; }
.kagenda__slot-location {
  display: block;
  margin-top: 6px;
  font-size: 18px;
  font-weight: 600;
  color: #d0d0d0;
}

.kagenda__slot-main { flex: 1; display: flex; flex-direction: column; gap: 12px; }
.kagenda__slot-meta { display: flex; gap: 12px; flex-wrap: wrap; }

.kagenda__chip {
  display: inline-block;
  padding: 6px 18px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  font-size: 22px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #d0d0d0;
}
.kagenda__chip--accent { border-color: var(--accent); color: var(--accent); }

.kagenda__slot-name { font-size: 32px; font-weight: 700; line-height: 1.15; }

.kagenda__slot-people { display: flex; align-items: center; margin-top: 4px; }
.kagenda__slot-avatar {
  width: 64px; height: 64px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #15151a;
  margin-right: -14px;
  background: var(--accent);
}
.kagenda__slot-more { margin-left: 26px; font-size: 26px; color: #d0d0d0; }

.kagenda__slot-arrow { font-size: 56px; color: var(--accent); line-height: 1; }

/* ---- detail overlay ---- */
.kdialog {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
}
.kdialog__panel {
  width: 980px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  background: #15151a;
  border-radius: 28px;
  overflow: hidden;
}
.kdialog__bar { height: 12px; background: var(--accent); }
.kdialog__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28px 40px 0;
}
.kdialog__time { font-size: 34px; font-weight: 700; color: var(--accent); }
.kdialog__location { display: block; margin-top: 6px; font-size: 24px; font-weight: 600; color: #d0d0d0; }
.kdialog__close {
  width: 96px; height: 96px;
  border: 2px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  background: transparent;
  color: #f5f5f5;
  font-size: 40px;
  cursor: pointer;
}

.kdialog__scroll {
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 24px 40px 40px;
}
.kdialog__chips { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 20px; }
.kdialog__name { font-size: 44px; font-weight: 700; line-height: 1.1; color: var(--accent); margin-bottom: 24px; }
.kdialog__description { font-size: 28px; line-height: 1.45; color: #e6e6e6; }
.kdialog__description :deep(p) { margin-bottom: 18px; }
.kdialog__description :deep(ul) { padding-left: 36px; margin-bottom: 18px; }
.kdialog__description :deep(li) { margin-bottom: 10px; }
.kdialog__description :deep(h4) { font-size: 30px; margin: 24px 0 12px; color: #fff; }

.kdialog__people { margin-top: 36px; }
.kdialog__people h3,
.kdialog__sponsors h3 { font-size: 30px; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 0.04em; }
.kdialog__people-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}
.kdialog__person { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; }
.kdialog__person img {
  width: 180px; height: 180px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--accent);
  margin-bottom: 8px;
}
.kdialog__person strong { font-size: 26px; color: var(--accent); line-height: 1.15; }
.kdialog__person span { font-size: 24px; font-weight: 600; }
.kdialog__person small { font-size: 21px; color: #d0d0d0; line-height: 1.2; }

.kdialog__sponsors { margin-top: 36px; }
.kdialog__sponsors-row { display: flex; gap: 40px; align-items: center; flex-wrap: wrap; }
.kdialog__sponsors-row img { height: 90px; width: auto; }

.kdialog__back {
  min-height: 110px;
  margin: 0 40px 40px;
  border: none;
  border-radius: 20px;
  background: var(--accent);
  color: #0b0b0e;
  font: inherit;
  font-size: 32px;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
}
</style>
