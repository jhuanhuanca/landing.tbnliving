import { onMounted } from 'vue'

export function useSmoothScroll() {
  function smoothScrollTo(id) {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  onMounted(() => {
    window.tbnSmoothScrollTo = smoothScrollTo
  })

  return { smoothScrollTo }
}
