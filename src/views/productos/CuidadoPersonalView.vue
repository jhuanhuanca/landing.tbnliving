<script setup>
import { computed } from 'vue'

import SubpageLayout from '@/components/layout/SubpageLayout.vue'
import ProductGrid from '@/components/products/ProductGrid.vue'
import RevealOnScroll from '@/components/effects/RevealOnScroll.vue'
import { products, PRODUCT_CATEGORIES } from '@/data/products.js'

const categoryProducts = computed(() => products.filter((p) => p.category === PRODUCT_CATEGORIES.cuidadoPersonal))
</script>

<template>
  <SubpageLayout
    title="Cuidado personal"
    subtitle="Línea de cuidado tópico y rutinas diarias con ingredientes naturales."
    decor="Cuidado"
  >
    <section class="section-md bg-default">
      <div class="container">
        <div class="row row-30 justify-content-center text-center">
          <div class="col-lg-8">
            <RevealOnScroll>
              <p class="tbn-lead">
                Productos pensados para rutinas simples: aplicación directa, aromas agradables y formatos prácticos
                para llevar contigo.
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
