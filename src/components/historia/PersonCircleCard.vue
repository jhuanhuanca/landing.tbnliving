<script setup>
import { ref } from 'vue'

const props = defineProps({
  person: { type: Object, required: true },
  showCta: { type: Boolean, default: true },
})

/** Intenta primero la foto en public/images/equipo/; si no existe, usa el placeholder SVG */
const imgSrc = ref(props.person.imagePath || props.person.image)

function onImgError() {
  if (props.person.image && imgSrc.value !== props.person.image) {
    imgSrc.value = props.person.image
  }
}
</script>

<template>
  <article class="tbn-person-card">
    <div class="tbn-person-card__avatar-wrap">
      <img
        class="tbn-person-card__avatar"
        :src="imgSrc"
        :alt="person.name"
        loading="lazy"
        @error="onImgError"
      />
    </div>
    <p class="tbn-person-card__role">{{ person.role }}</p>
    <h3 class="tbn-person-card__name">{{ person.name }}</h3>
    <button v-if="showCta" type="button" class="button button-primary tbn-person-card__cta">
      Conózcame
    </button>
  </article>
</template>
