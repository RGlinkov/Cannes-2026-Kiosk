// Reactive kiosk orientation.
// The panel can be mounted as 1080x1920 (portrait) or 1920x1080 (landscape).
// Orientation follows the viewport: landscape when it is at least as wide as
// it is tall. Components key their layout off this value.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

export type Orientation = 'portrait' | 'landscape'

export function useOrientation() {
  const width = ref(window.innerWidth)
  const height = ref(window.innerHeight)

  const update = () => {
    width.value = window.innerWidth
    height.value = window.innerHeight
  }

  onMounted(() => {
    window.addEventListener('resize', update, { passive: true })
    window.addEventListener('orientationchange', update, { passive: true })
  })
  onBeforeUnmount(() => {
    window.removeEventListener('resize', update)
    window.removeEventListener('orientationchange', update)
  })

  const orientation = computed<Orientation>(() =>
    width.value >= height.value ? 'landscape' : 'portrait')

  return { orientation }
}
