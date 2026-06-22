import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

// ---- Kiosk hardening ----
// A kiosk panel should behave like an appliance: no browser context menu and
// no accidental pinch/double-tap zoom of the page. The Leaflet map is the one
// exception — it drives its own zoom in JS, so we leave touches over it alone.
const inMap = (t: EventTarget | null): boolean =>
  t instanceof Element && !!t.closest('.kmap')

// Never open the context menu (long-press / right-click).
document.addEventListener('contextmenu', e => e.preventDefault())

// Safari ignores `touch-action`/`user-scalable` for pinch, so block its gesture
// events everywhere except over the map.
;(['gesturestart', 'gesturechange', 'gestureend'] as const).forEach(type =>
  document.addEventListener(type, e => {
    if (!inMap(e.target)) e.preventDefault()
  })
)

createApp(App).mount('#app')
