<script setup>
import SubpageLayout from '@/components/layout/SubpageLayout.vue'
import RevealOnScroll from '@/components/effects/RevealOnScroll.vue'
import LiveEventCard from '@/components/events/LiveEventCard.vue'
import { liveEvents } from '@/data/events.js'

const revealCard = (idx) => ({
  from: idx % 2 === 0 ? 'left' : 'right',
  delayMs: idx * 100,
  durationMs: 840,
  once: false,
})
</script>

<template>
  <SubpageLayout
    title="Eventos en vivo"
    subtitle="Experiencias presenciales, convenciones y encuentros con la comunidad TBN."
    decor="En vivo"
    bg-class="bg-gray-darkest tbn-events-hero"
  >
    <section class="tbn-events-page">
      <div class="container">
        <RevealOnScroll from="down" :duration-ms="860" :once="false">
          <p class="tbn-events-page__lead text-center">
            Reserva tu lugar, conoce la dirección exacta y vive la energía de TBN Living en persona.
          </p>
        </RevealOnScroll>

        <div class="row row-30 tbn-events-page__grid">
          <div
            v-for="(ev, idx) in liveEvents"
            :key="ev.id"
            class="col-md-6 col-xl-4"
          >
            <RevealOnScroll v-bind="revealCard(idx)">
              <LiveEventCard :event="ev" />
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  </SubpageLayout>
</template>
