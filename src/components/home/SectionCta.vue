<script setup>
import { RouterLink } from 'vue-router'

import RevealOnScroll from '../effects/RevealOnScroll.vue'
</script>

<template>
  <section class="section-xs section-cta bg-gray-dark text-center text-md-left">
    <div class="container">
      <div class="row row-30 justify-content-between align-items-center">
        <div class="col-12 col-md-8">
          <RevealOnScroll
            from="left"
            :once="false"
            :duration-ms="3000"
            :delay-ms="0"
            root-margin="0px 0px -8% 0px"
          >
            <h4>¡Elige vivir tiempos de bienestar natural, elige tu salud!</h4>
          </RevealOnScroll>
          <RevealOnScroll
            from="left"
            :once="false"
            :duration-ms="3000"
            :delay-ms="450"
            root-margin="0px 0px -8% 0px"
          >
            <p>
              ¡Con TBN Living! olvidate del comercio de forma tradicional y anticuado, nosostros te facilitamos la
              comercializacion de todos y cada uno de nuestros productos, eliminando los intermediarios y aumentando el
              valor de nuestros productos hasta un 100%.
            </p>
          </RevealOnScroll>
        </div>
        <div class="col-12 col-md-4 text-md-right">
          <RevealOnScroll
            from="right"
            :once="false"
            :duration-ms="3000"
            :delay-ms="900"
            root-margin="0px 0px -8% 0px"
          >
            <RouterLink
              :to="{ name: 'productos' }"
              class="button button-primary tbn-cta-catalog-btn"
            >
              Ver catálogo
            </RouterLink>
          </RevealOnScroll>
        </div>
      </div>
    </div>
  </section>
</template>
