<script setup>
import SubpageLayout from '@/components/layout/SubpageLayout.vue'
import RevealOnScroll from '@/components/effects/RevealOnScroll.vue'
import VirtualEventCard from '@/components/events/VirtualEventCard.vue'
import { virtualEvents } from '@/data/events.js'

const revealCard = (idx) => ({
  from: 'up',
  delayMs: idx * 90,
  durationMs: 820,
  once: false,
})
</script>

<template>
  <SubpageLayout
    title="Eventos virtuales"
    subtitle="Únase desde cualquier lugar y conecte con nuestra comunidad mundial."
    decor="Virtual"
    bg-class="bg-gray-darkest tbn-events-hero"
  >
    <section class="tbn-events-page">
      <div class="container">
        <RevealOnScroll from="down" :duration-ms="860" :once="false">
          <p class="tbn-events-page__lead text-center">
            Capacitaciones en Zoom, transmisiones en YouTube y encuentros digitales con horarios claros para
            que no te pierdas ninguna sesión.
          </p>
        </RevealOnScroll>

        <div class="row row-30 tbn-events-page__grid">
          <div
            v-for="(ev, idx) in virtualEvents"
            :key="ev.id"
            class="col-md-6 col-xl-4"
          >
            <RevealOnScroll v-bind="revealCard(idx)">
              <VirtualEventCard :event="ev" />
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  </SubpageLayout>
</template>
