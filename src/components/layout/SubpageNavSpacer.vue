<script setup>
import { ref } from 'vue'

import posterImg from '@/assets/images/parallax-1.jpg'

/** Vídeo opcional: public/videos/subpage-nav.mp4 */
const videoSrc = '/videos/subpage-nav.mp4'
const videoOk = ref(true)

function onVideoError() {
  videoOk.value = false
}
</script>

<template>
  <section class="tbn-subpage-nav-spacer" aria-hidden="true">
    <video
      v-show="videoOk"
      class="tbn-subpage-nav-spacer__video"
      :src="videoSrc"
      :poster="posterImg"
      autoplay
      muted
      loop
      playsinline
      @error="onVideoError"
    ></video>
    <div
      class="tbn-subpage-nav-spacer__poster"
      :class="{ 'tbn-subpage-nav-spacer__poster--solo': !videoOk }"
      :style="{ backgroundImage: `url(${posterImg})` }"
    ></div>
    <div class="tbn-subpage-nav-spacer__overlay"></div>
  </section>
</template>
