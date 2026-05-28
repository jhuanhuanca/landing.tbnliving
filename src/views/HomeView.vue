<script setup>
import { nextTick, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

import { useNavbarHeroBlend } from '../composables/useNavbarHeroBlend.js'
import { ensureTemplateScripts } from '../utils/rdNavbarFix.js'
import Preloader from '../components/layout/Preloader.vue'
import SiteHeader from '../components/layout/SiteHeader.vue'
import HeroSlider from '../components/home/HeroSlider.vue'
import SectionCta from '../components/home/SectionCta.vue'
import EmpresaSection from '../components/home/EmpresaSection.vue'
import LideresSection from '../components/home/LideresSection.vue'
import CtaBanner from '../components/home/CtaBanner.vue'
import SiteFooter from '../components/layout/SiteFooter.vue'

const images = {
  mosaic1: new URL('../assets/images/mosaic-1.png', import.meta.url).href,
  mosaic2: new URL('../assets/images/mosaic-2.png', import.meta.url).href,
  mosaic3: new URL('../assets/images/mosaic-3.jpeg', import.meta.url).href,
  mosaic4: new URL('../assets/images/mosaic-4.png', import.meta.url).href,
  product1: new URL('../assets/images/products/viima.png', import.meta.url).href,
  product2: new URL('../assets/images/products/bigbuss.png', import.meta.url).href,
  product3: new URL('../assets/images/products/diabentin.png', import.meta.url).href,
  leader1: new URL('../assets/images/leader-1.svg', import.meta.url).href,
  leader2: new URL('../assets/images/leader-2.svg', import.meta.url).href,
  leader3: new URL('../assets/images/leader-3.svg', import.meta.url).href,
  leader4: new URL('../assets/images/leader-4.svg', import.meta.url).href,
  plan: new URL('../assets/images/plan-visual.svg', import.meta.url).href,
  ctaBg: new URL('../assets/images/cta-bg.svg', import.meta.url).href,
}

const route = useRoute()
const { blendWithHero } = useNavbarHeroBlend('inicio')

const slides = [
  {
    title: 'TBN Living',
    subtitle: 'Bienestar, comunidad y crecimiento con un plan claro',
    cta: { label: 'Ver el plan', to: 'plan' },
    image: new URL('../assets/images/family-tbn.png', import.meta.url).href,
  },
  {
    title: 'Productos que se entienden',
    subtitle: 'Catálogo visual: líneas de bienestar, hogar y estilo de vida',
    cta: { label: 'Ver productos', to: 'productos' },
    image: new URL('../assets/images/productos.png', import.meta.url).href,
  },
  {
    title: 'Liderazgo que acompaña',
    subtitle: 'Mentoría, formación y cultura de resultados sostenibles',
    cta: { label: 'Conoce líderes', to: 'lideres' },
    image: new URL('../assets/images/lider.png', import.meta.url).href,
  },
]

function smoothScrollTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

watch(
  () => route.hash,
  (hash) => {
    if (route.path !== '/' || !hash) return
    nextTick(() => smoothScrollTo(hash.replace(/^#/, '')))
  },
  { immediate: true },
)

onMounted(async () => {
  window.tbnSmoothScrollTo = smoothScrollTo
  await nextTick()
  try {
    await ensureTemplateScripts()
    window.jQuery?.(window).trigger('resize')
  } catch (err) {
    console.error('[TBN]', err)
  }
})
</script>

<template>
  <div class="tbn-view-root">
    <Preloader />

    <div class="page tbn">
    <SiteHeader :on-scroll="smoothScrollTo" :blend-with-hero="blendWithHero" />

    <section id="inicio">
      <HeroSlider :slides="slides" :on-scroll="smoothScrollTo" />
    </section>

    <SectionCta />

    <EmpresaSection :images="images" />

    <LideresSection :images="images" />

    

    <CtaBanner :images="images" :on-scroll="smoothScrollTo" />

 

    <SiteFooter :on-scroll="smoothScrollTo" />
    </div>
  </div>
</template>

