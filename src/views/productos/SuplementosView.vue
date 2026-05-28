<script setup>
import { computed } from 'vue'

import SubpageLayout from '@/components/layout/SubpageLayout.vue'
import ProductGrid from '@/components/products/ProductGrid.vue'
import RevealOnScroll from '@/components/effects/RevealOnScroll.vue'
import { products, PRODUCT_CATEGORIES } from '@/data/products.js'

const categoryProducts = computed(() => products.filter((p) => p.category === PRODUCT_CATEGORIES.suplementos))
</script>

<template>
  <SubpageLayout
    title="Suplementos alimenticios"
    subtitle="Fórmulas de apoyo nutricional e hidratación para complementar tu estilo de vida."
    decor="Suplementos"
  >
    <section class="section-md bg-default">
      <div class="container">
        <div class="row row-30 justify-content-center text-center">
          <div class="col-lg-8">
            <RevealOnScroll>
              <p class="tbn-lead">
                Suplementos con dosificación clara, orientados a bienestar metabólico, hidratación y energía diaria.
              </p>
            </RevealOnScroll>
          </div>
        </div>

        <ProductGrid :products="categoryProducts" />

        <div class="text-center offset-top-30">
          <RouterLink class="button button-black button-shadow" to="/productos">Ver catálogo completo</RouterLink>
        </div>
      </div>
    </section>
  </SubpageLayout>
</template>
