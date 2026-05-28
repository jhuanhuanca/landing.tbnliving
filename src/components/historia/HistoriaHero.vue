<script setup>
import { ref } from 'vue'

import { historiaHero, historiaMedia } from '@/data/historia.js'

const emit = defineEmits(['play-video'])

const videoOk = ref(true)

function onVideoError() {
  videoOk.value = false
}
</script>

<template>
  <section class="tbn-historia-hero" aria-label="Presentación TBN Living">
    <video
      v-show="videoOk"
      class="tbn-historia-hero__video"
      :src="historiaMedia.heroVideoSrc"
      :poster="historiaMedia.heroPoster"
      autoplay
      muted
      loop
      playsinline
      @error="onVideoError"
    ></video>
    <div
      class="tbn-historia-hero__poster"
      :class="{ 'tbn-historia-hero__poster--solo': !videoOk }"
      :style="{ backgroundImage: `url(${historiaMedia.heroPoster})` }"
      aria-hidden="true"
    ></div>
    <div class="tbn-historia-hero__overlay" aria-hidden="true"></div>

    <div class="container tbn-historia-hero__content">
      <h1 class="tbn-historia-hero__title">{{ historiaHero.title }}</h1>
      <button type="button" class="tbn-historia-hero__play" @click="emit('play-video')">
        <span class="tbn-historia-hero__play-icon" aria-hidden="true">
          <span class="tbn-historia-hero__triangle"></span>
        </span>
        {{ historiaHero.ctaLabel }}
      </button>
    </div>
  </section>
</template>
