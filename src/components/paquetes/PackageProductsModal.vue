<script setup>
import { computed, onMounted, onUnmounted, watch } from 'vue'

import { products } from '@/data/products.js'
import { formatBs } from '@/data/siteContent.js'
import { memberAppOrigin } from '@/config/memberApp.js'

const props = defineProps({
  open: { type: Boolean, default: false },
  pkg: { type: Object, default: null },
})

const emit = defineEmits(['close'])
const memberApp = memberAppOrigin()

const catalog = computed(() => {
  const map = Object.fromEntries(products.map((p) => [p.key, p]))
  return (props.pkg?.items ?? [])
    .map((item) => {
      const product = map[item.productKey]
      if (!product) return null
      return { ...product, qty: item.qty }
    })
    .filter(Boolean)
})

const totalUnits = computed(() => catalog.value.reduce((sum, line) => sum + line.qty, 0))

function onKeydown(e) {
  if (e.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  (isOpen) => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  },
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="tbn-modal">
      <div v-if="open && pkg" class="tbn-pkg-modal" role="dialog" aria-modal="true" :aria-label="`Productos del paquete ${pkg.name}`">
        <div class="tbn-pkg-modal__backdrop" aria-hidden="true" @click="emit('close')"></div>

        <div class="tbn-pkg-modal__panel">
          <header class="tbn-pkg-modal__head">
            <div>
              <p class="tbn-pkg-modal__eyebrow">Paquete {{ pkg.name }}</p>
              <h4>Productos incluidos</h4>
              <p class="tbn-pkg-modal__sub">
                {{ totalUnits }} unidades · {{ pkg.points }} puntos · {{ formatBs(pkg.priceBs) }}
              </p>
            </div>
            <button type="button" class="tbn-pkg-modal__close" aria-label="Cerrar" @click="emit('close')">×</button>
          </header>

          <ul class="tbn-pkg-modal__list">
            <li v-for="line in catalog" :key="line.key" class="tbn-pkg-modal__line">
              <img :src="line.image" :alt="line.name" width="56" height="56" loading="lazy" />
              <div class="tbn-pkg-modal__line-body">
                <p class="tbn-pkg-modal__line-name">{{ line.name }}</p>
                <p class="tbn-pkg-modal__line-tag">{{ line.tagline }}</p>
              </div>
              <span class="tbn-pkg-modal__qty">× {{ line.qty }}</span>
            </li>
          </ul>

          <p v-if="totalUnits < pkg.productCount" class="tbn-pkg-modal__note">
            Composición referencial. Puedes ajustar unidades dentro del catálogo activo hasta
            {{ pkg.productCount }} productos.
          </p>

          <footer class="tbn-pkg-modal__foot">
            <button type="button" class="button button-black button-shadow" @click="emit('close')">Cerrar</button>
            <a
              class="button button-primary button-shadow"
              :href="`${memberApp}/signup`"
            >
              Activar paquete
            </a>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
