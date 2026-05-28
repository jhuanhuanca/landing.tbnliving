<script setup>
import { onMounted } from 'vue'

import { useSmoothScroll } from '@/composables/useSmoothScroll.js'
import { ensureTemplateScripts } from '@/utils/rdNavbarFix.js'
import Preloader from './Preloader.vue'
import SiteHeader from './SiteHeader.vue'
import SiteFooter from './SiteFooter.vue'
import SubpageNavSpacer from './SubpageNavSpacer.vue'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  decor: { type: String, default: '' },
  bgClass: { type: String, default: 'bg-gray-lighter' },
  /** Si true, no muestra el hero de título (p. ej. Historia con video propio). */
  hideHero: { type: Boolean, default: false },
  /** Franja superior en escritorio para no solapar el navbar flotante. */
  navSpacer: { type: Boolean, default: true },
  showCart: { type: Boolean, default: false },
  cartItemCount: { type: Number, default: 0 },
})

const emit = defineEmits(['cart-click'])
const { smoothScrollTo } = useSmoothScroll()

onMounted(async () => {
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

    <div class="page tbn tbn-page--sub">
      <SiteHeader
        :on-scroll="smoothScrollTo"
        :show-cart="showCart"
        :cart-item-count="cartItemCount"
        @cart-click="emit('cart-click')"
      />

      <SubpageNavSpacer v-if="navSpacer" />

      <section
        v-if="!hideHero"
        class="section-md text-center decor-text tbn-subpage-hero"
        :class="bgClass"
        :data-content="decor || title"
      >
        <div class="container">
          <h2 class="heading-decorated">{{ title }}</h2>
          <p v-if="subtitle" class="tbn-subhead">{{ subtitle }}</p>
        </div>
      </section>

      <slot />

      <SiteFooter :on-scroll="smoothScrollTo" />
    </div>
  </div>
</template>
