<script setup>
import { formatBs } from '@/data/siteContent.js'

defineProps({
  pkg: { type: Object, required: true },
})

defineEmits(['view-products'])
</script>

<template>
  <article
    class="tbn-act-pack"
    :class="{ 'tbn-act-pack--featured': pkg.featured }"
  >
    <header class="tbn-act-pack__head">
      <h3 class="tbn-act-pack__name">{{ pkg.name }}</h3>
    </header>

    <div class="tbn-act-pack__media">
      <img :src="pkg.image" :alt="`Paquete ${pkg.name}`" loading="lazy" />
    </div>

    <div class="tbn-act-pack__price-bar">
      <span>{{ formatBs(pkg.priceBs) }}</span>
    </div>

    <div class="tbn-act-pack__meta">
      <p class="tbn-act-pack__points">{{ pkg.points }} Puntos</p>
      <p class="tbn-act-pack__count">({{ pkg.productCount }} Productos)</p>
    </div>

    <button type="button" class="tbn-act-pack__cta" @click="$emit('view-products', pkg)">
      Ver productos
    </button>
  </article>
</template>
