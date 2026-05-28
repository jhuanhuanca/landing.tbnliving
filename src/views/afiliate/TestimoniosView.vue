<script setup>
import SubpageLayout from '@/components/layout/SubpageLayout.vue'
import RevealOnScroll from '@/components/effects/RevealOnScroll.vue'
import { testimonials } from '@/data/siteContent.js'
</script>

<template>
  <SubpageLayout
    title="Testimonios de distribuidores"
    subtitle="Historias reales de personas que construyeron constancia, clientes y equipo."
    decor="Testimonios"
  >
    <section class="section-md bg-default">
      <div class="container">
        <div class="row row-30">
          <div v-for="(t, idx) in testimonials" :key="t.name" class="col-md-6 col-lg-3">
            <RevealOnScroll :delay-ms="idx * 70">
              <article class="tbn-testimonial-card">
                <img :src="t.image" :alt="t.name" width="72" height="72" />
                <blockquote>“{{ t.quote }}”</blockquote>
                <h6>{{ t.name }}</h6>
                <p class="small">{{ t.role }}</p>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  </SubpageLayout>
</template>
