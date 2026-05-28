<script setup>
import { ref } from 'vue'

import SubpageLayout from '@/components/layout/SubpageLayout.vue'
import RevealOnScroll from '@/components/effects/RevealOnScroll.vue'
import ActivationPackageCard from '@/components/paquetes/ActivationPackageCard.vue'
import PackageProductsModal from '@/components/paquetes/PackageProductsModal.vue'
import { activationPackages } from '@/data/siteContent.js'

const modalOpen = ref(false)
const selectedPackage = ref(null)

function openModal(pkg) {
  selectedPackage.value = pkg
  modalOpen.value = true
}

function closeModal() {
  modalOpen.value = false
}

const revealCard = (idx) => ({
  from: idx % 2 === 0 ? 'left' : 'right',
  delayMs: idx * 100,
  durationMs: 820,
})
</script>

<template>
  <SubpageLayout
    title="¡Paquetes de Activación!"
    subtitle="Actívate haciendo una compra con los productos de tu elección."
    decor="Paquetes"
    bg-class="bg-gray-darkest tbn-paquetes-hero"
  >
    <section class="tbn-paquetes">
      <div class="tbn-paquetes__bg" aria-hidden="true"></div>

      <div class="container tbn-paquetes__inner">
        <RevealOnScroll from="down" :duration-ms="900">
          <div class="tbn-paquetes__intro text-center">
            <h4 class="heading-decorated">Elige tu paquete</h4>
            <p class="tbn-paquetes__lead">
              Cada nivel incluye puntos de activación y un número de productos del catálogo TBN Living.
              Revisa el detalle de cada paquete y selecciona el que mejor se adapte a tu objetivo.
            </p>
          </div>
        </RevealOnScroll>

        <div class="row row-30 tbn-paquetes__grid">
          <div
            v-for="(pkg, idx) in activationPackages"
            :key="pkg.key"
            class="col-sm-6 col-lg-3"
          >
            <RevealOnScroll v-bind="revealCard(idx)">
              <ActivationPackageCard :pkg="pkg" @view-products="openModal" />
            </RevealOnScroll>
          </div>
        </div>

        <RevealOnScroll from="up" :delay-ms="420" :duration-ms="780">
          <p class="tbn-paquetes__footnote text-center">
            Los precios están expresados en bolivianos (Bs.). La composición exacta puede variar según
            disponibilidad del catálogo al momento de tu activación.
          </p>
        </RevealOnScroll>
      </div>
    </section>

    <PackageProductsModal :open="modalOpen" :pkg="selectedPackage" @close="closeModal" />
  </SubpageLayout>
</template>
