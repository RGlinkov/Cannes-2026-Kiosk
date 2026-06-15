<!-- src/components/KioskSponsors.vue
     Partners & sponsors for the kiosk, grouped by tier with logo size
     decreasing per tier.
     Every sponsor is tappable: a card opens with the logo, name, tier
     and a QR code of the company website — the kiosk has no browser,
     so visitors scan the QR with their phone instead.
-->
<template>
  <div class="ksponsors">
    <section v-for="(partnerType, ti) in partnerTypes" :key="partnerType" class="ksponsors__tier">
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
      <div class="kcard__panel">
        <div class="kcard__bar"></div>

        <button type="button" class="kcard__close" aria-label="Close" @click="close">✕</button>

        <div class="kcard__logo-wrap">
          <img v-if="selected.partner.logoUrl" :src="selected.partner.logoUrl" :alt="selected.partner.name" class="kcard__logo" />
          <span v-else class="kcard__logo-fallback">{{ selected.partner.name }}</span>
        </div>

        <h2 class="kcard__name">{{ selected.partner.name }}</h2>
        <p class="kcard__tier">{{ selected.tier }}</p>

        <template v-if="selected.partner.companyUrl">
          <div class="kcard__qr">
            <img v-if="qrDataUrl" :src="qrDataUrl" alt="QR code to website" />
            <span v-else class="kcard__qr-loading">…</span>
          </div>
          <p class="kcard__hint">Scan with your phone to visit the website</p>
          <p class="kcard__url">{{ prettyUrl(selected.partner.companyUrl) }}</p>
        </template>

        <button type="button" class="kcard__back" @click="close">Back to sponsors</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, PropType } from 'vue'
import QRCode from 'qrcode'
import { Partner } from '@/services/types'

const props = defineProps({
  partners: { type: Object as PropType<Partner[]>, required: true },
  partnerTypes: { type: Object as PropType<string[]>, required: true },
  accentColor: { type: String, required: true }
})

const selected = ref<{ partner: Partner; tier: string } | null>(null)
const qrDataUrl = ref('')

const partnersOf = (type: string): Partner[] =>
  props.partners.filter(p => p.type === type)

/* Tier 0 biggest, each next tier 20% smaller (mirrors partners.vue). */
const BASE_REM = 6
const logoHeight = (tierIndex: number, factor = 1): string =>
  `${BASE_REM * factor * (1 - 0.2 * tierIndex)}rem`

const openPartner = async (partner: Partner, tier: string) => {
  selected.value = { partner, tier }
  qrDataUrl.value = ''
  if (!partner.companyUrl) return
  try {
    // black-on-white with a quiet zone: maximum scan reliability on a screen
    qrDataUrl.value = await QRCode.toDataURL(partner.companyUrl, {
      width: 520,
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
  gap: 40px 48px;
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

.kcard__panel {
  position: relative;
  width: 880px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 60px 56px;
  background: #15151a;
  border-radius: 28px;
  overflow: hidden;
  text-align: center;
}
.kcard__bar {
  width: calc(100% + 120px);
  height: 12px;
  margin-bottom: 48px;
  background: var(--accent);
}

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
  min-height: 180px;
  margin-bottom: 28px;
}
.kcard__logo {
  max-width: 560px;
  max-height: 180px;
  object-fit: contain;
}
.kcard__logo-fallback {
  font-size: 56px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.kcard__name {
  font-size: 48px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--accent);
}
.kcard__tier {
  margin-top: 8px;
  font-size: 26px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #d0d0d0;
}

/* QR on a white panel — dark modules on light is what scanners expect */
.kcard__qr {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 560px;
  height: 560px;
  margin-top: 40px;
  border-radius: 24px;
  background: #ffffff;
}
.kcard__qr img { width: 520px; height: 520px; }
.kcard__qr-loading { font-size: 60px; color: #0b0b0e; }

.kcard__hint {
  margin-top: 28px;
  font-size: 28px;
  font-weight: 600;
}
.kcard__url {
  margin-top: 8px;
  font-size: 24px;
  color: var(--accent);
  word-break: break-all;
}

.kcard__back {
  width: 100%;
  min-height: 110px;
  margin-top: 40px;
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