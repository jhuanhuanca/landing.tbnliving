import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Navbar transparente sobre #inicio; blanco sólido al bajar. */
export function useNavbarHeroBlend(heroId = 'inicio') {
  const blendWithHero = ref(true)

  function update() {
    const hero = document.getElementById(heroId)
    if (!hero) {
      blendWithHero.value = false
      return
    }
    const header = document.querySelector('.tbn .page-header')
    const headerH = header?.offsetHeight ?? 100
    const overHero = hero.getBoundingClientRect().bottom > headerH + 12
    const desktop = window.innerWidth >= 992
    blendWithHero.value = overHero && desktop
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    window.addEventListener('load', update)
    requestAnimationFrame(update)
    setTimeout(update, 400)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
    window.removeEventListener('load', update)
  })

  return { blendWithHero }
}
