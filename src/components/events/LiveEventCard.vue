<script setup>
import { ref } from 'vue'

import { formatEventDate, formatBs } from '@/data/events.js'
import { memberAppOrigin } from '@/config/memberApp.js'

const props = defineProps({
  event: { type: Object, required: true },
})

const memberApp = memberAppOrigin()
const detailsOpen = ref(false)

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(props.event.address)}`
</script>

<template>
  <article class="tbn-v-event-card tbn-v-event-card--live">
    <div class="tbn-v-event-card__banner">
      <img :src="event.banner" :alt="event.title" loading="lazy" />
      <span v-if="event.ticketPriceBs" class="tbn-v-event-card__price-badge">
        {{ formatBs(event.ticketPriceBs) }}
      </span>
    </div>

    <div class="tbn-v-event-card__body">
      <h3 class="tbn-v-event-card__title">{{ event.title }}</h3>
      <p v-if="event.summary" class="tbn-v-event-card__summary">{{ event.summary }}</p>

      <div class="tbn-v-event-card__schedule">
        <p class="tbn-v-event-card__schedule-label">FECHA DEL EVENTO</p>
        <p class="tbn-v-event-card__date-line">{{ formatEventDate(event.date) }}</p>
        <p class="tbn-v-event-card__time">
          <span class="icon linear-icon-clock3" aria-hidden="true"></span>
          {{ event.time }}
        </p>
        <p class="tbn-v-event-card__capacity">Aforo: {{ event.capacity }} personas</p>
      </div>

      <button
        type="button"
        class="tbn-v-event-card__details-link"
        :aria-expanded="detailsOpen"
        @click="detailsOpen = !detailsOpen"
      >
        Ver detalles del evento
        <span class="tbn-v-event-card__chevron" :class="{ 'tbn-v-event-card__chevron--open': detailsOpen }">›</span>
      </button>

      <div v-show="detailsOpen" class="tbn-v-event-card__details">
        <ul v-if="event.includes?.length" class="tbn-v-event-card__includes">
          <li v-for="item in event.includes" :key="item">{{ item }}</li>
        </ul>
      </div>

      <a
        class="tbn-v-event-card__platform tbn-v-event-card__platform--address"
        :href="mapsUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="icon linear-icon-map-marker" aria-hidden="true"></span>
        <span>
          <strong>{{ event.venue }}</strong>
          <small>{{ event.address }} · {{ event.city }}</small>
        </span>
      </a>

      <a
        class="button button-primary button-shadow tbn-v-event-card__cta"
        :href="`${memberApp}/signin`"
      >
        Comprar entradas
      </a>
    </div>
  </article>
</template>
