<script setup>
defineProps({
  slides: { type: Array, required: true },
  onScroll: { type: Function, required: true },
})
</script>

<template>
  <div
    class="swiper-container swiper-slider"
    data-effect="frame-trapeze"
    data-loop="true"
    data-autoplay="5500"
    data-speed="1200"
    data-mousewheel="false"
    data-keyboard="true"
    data-frame-fill="#f5f5f5"
  >
    <div class="swiper-wrapper">
      <div v-for="(s, idx) in slides" :key="idx" class="swiper-slide">
        <div class="swiper-slide-img" :style="{ backgroundImage: `url(${s.image})` }"></div>
        <div class="swiper-slide-caption text-center context-dark">
          <div
            class="tbn-hero-stack"
            data-swiper-anime='{ "animation": "swiperContentStack", "duration": 1000, "delay": 400 }'
          >
            <div
              class="tbn-hero-copy"
              data-swiper-anime='{ "animation": "swiperContentStack", "duration": 1000, "delay": 500 }'
            >
              <h1>{{ s.title }}</h1>
              <h3>{{ s.subtitle }}</h3>
            </div>
            <div
              class="tbn-hero-actions group-lg group-middle"
              data-swiper-anime='{ "animation": "swiperContentStack", "duration": 1000, "delay": 750 }'
            >
              <a
                class="button button-primary button-shadow tbn-hero-btn tbn-hero-btn--primary"
                href="#"
                @click.prevent="onScroll(s.cta.to)"
              >{{ s.cta.label }}</a>
              <a
                class="button button-black button-shadow tbn-hero-btn tbn-hero-btn--dark"
                href="#"
                @click.prevent="onScroll('contacto')"
              >Únete hoy</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="swiper-pagination"></div>
    <div class="swiper-button-prev linear-icon-chevron-left"></div>
    <div class="swiper-button-next linear-icon-chevron-right"></div>
  </div>
</template>
