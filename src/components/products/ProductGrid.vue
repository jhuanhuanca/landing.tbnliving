<script setup>
import RevealOnScroll from '../effects/RevealOnScroll.vue'
import { formatMoney } from '@/data/products.js'
import { memberAppOrigin } from '@/config/memberApp.js'

defineProps({
  products: { type: Array, required: true },
  showCartActions: { type: Boolean, default: false },
})

const emit = defineEmits(['add-to-cart'])
const memberApp = memberAppOrigin()
</script>

<template>
  <div class="row row-50">
    <div v-for="(p, idx) in products" :key="p.key" class="col-md-6 col-xl-6">
      <RevealOnScroll :delay-ms="idx * 90">
        <article class="tbn-product">
          <div class="tbn-product__media">
            <img :src="p.image" :alt="p.name" loading="lazy" />
          </div>
          <div class="tbn-product__body">
            <div class="tbn-product__top">
              <span class="tbn-pill">{{ p.badge }}</span>
              <h4 class="tbn-product__title">{{ p.name }}</h4>
              <p class="tbn-product__tagline">{{ p.tagline }}</p>
              <p v-if="p.usage" class="tbn-product__usage"><strong>Uso:</strong> {{ p.usage }}</p>
              <p class="tbn-product__price">{{ formatMoney(p.price) }}</p>
            </div>
            <ul class="tbn-product__highlights">
              <li v-for="(h, i) in p.highlights" :key="i">{{ h }}</li>
            </ul>
            <div class="tbn-product__actions">
              <a
                class="button button-black button-shadow"
                :href="memberApp"
              >
                Ver ficha completa
              </a>
              <button
                v-if="showCartActions"
                type="button"
                class="button button-primary button-shadow"
                @click="emit('add-to-cart', p)"
              >
                Añadir al carrito
              </button>
            </div>
          </div>
        </article>
      </RevealOnScroll>
    </div>
  </div>
</template>
