<script setup>
import { ref } from 'vue'

import { memberAppOrigin } from '@/config/memberApp.js'

const props = defineProps({
  event: { type: Object, required: true },
})

const memberApp = memberAppOrigin()
const detailsOpen = ref(false)
</script>

<template>
  <article class="tbn-v-event-card">
    <div class="tbn-v-event-card__banner">
      <img :src="event.banner" :alt="event.title" loading="lazy" />
    </div>

    <div class="tbn-v-event-card__body">
      <h3 class="tbn-v-event-card__title">{{ event.title }}</h3>
      <p v-if="event.summary" class="tbn-v-event-card__summary">{{ event.summary }}</p>

      <div class="tbn-v-event-card__schedule">
        <p class="tbn-v-event-card__schedule-label">{{ event.scheduleLabel }}</p>
        <div class="tbn-v-event-card__days">
          <span v-for="day in event.days" :key="day" class="tbn-v-event-card__day">{{ day }}</span>
        </div>
        <p class="tbn-v-event-card__time">
          <span class="icon linear-icon-clock3" aria-hidden="true"></span>
          {{ event.time }} <span class="tbn-v-event-card__tz">{{ event.timezone }}</span>
        </p>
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
        <p>{{ event.summary }}</p>
        <p>
          Plataforma: <strong>{{ event.platform }}</strong>
        </p>
      </div>

      <a
        class="tbn-v-event-card__platform"
        :href="event.meetingUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i :class="event.platformIcon ? `fa ${event.platformIcon}` : 'fa fa-video-camera'" aria-hidden="true"></i>
        <span>
          <strong>{{ event.meetingLabel }}</strong>
          <small>{{ event.meetingHint }}</small>
        </span>
      </a>

      <a
        class="button button-primary button-shadow tbn-v-event-card__cta"
        :href="event.meetingUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        Únete al evento
      </a>
      <a
        class="tbn-v-event-card__member-hint"
        :href="`${memberApp}/signin`"
      >
        ¿Distribuidor? Accede desde tu panel
      </a>
    </div>
  </article>
</template>
