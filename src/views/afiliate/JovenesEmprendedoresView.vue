<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

import SubpageLayout from '@/components/layout/SubpageLayout.vue'
import RevealOnScroll from '@/components/effects/RevealOnScroll.vue'
import {
  jovenesHero,
  jovenesJoin,
  jovenesPlatform,
  jovenesStats,
  jovenesTabs,
  jovenesTestimonials,
} from '@/data/jovenesEmprendedores.js'
import { memberAppOrigin } from '@/config/memberApp.js'

const memberApp = memberAppOrigin()
const signupUrl = `${memberApp}/signup`

const REVEAL = {
  once: false,
  durationMs: 820,
  rootMargin: '0px 0px -8% 0px',
  threshold: 0.12,
}

const activeTabId = ref(jovenesTabs[0].id)
const activeTestimonial = ref(0)

const activeTab = computed(() => jovenesTabs.find((t) => t.id === activeTabId.value) ?? jovenesTabs[0])

function setTab(id) {
  activeTabId.value = id
}

function setTestimonial(index) {
  activeTestimonial.value = index
}

function nextTestimonial() {
  const n = jovenesTestimonials.items.length
  activeTestimonial.value = (activeTestimonial.value + 1) % n
}
</script>

<template>
  <SubpageLayout title="Jóvenes emprendedores" subtitle="" decor="Jóvenes" hide-hero>
    <div class="tbn-jovenes-page">
      <!-- Hero -->
      <section class="tbn-jovenes-hero section-lg bg-default">
        <div class="container">
          <div class="row row-40 align-items-center">
            <div class="col-lg-5">
              <RevealOnScroll v-bind="REVEAL" from="left">
                <span class="tbn-jovenes-badge">{{ jovenesHero.badge }}</span>
                <h1 class="tbn-jovenes-hero__title">
                  {{ jovenesHero.title }}
                  <span class="tbn-jovenes-highlight">{{ jovenesHero.highlight }}</span>
                  {{ jovenesHero.titleEnd }}
                </h1>
                <p class="tbn-jovenes-hero__lead">{{ jovenesHero.lead }}</p>
                <a class="tbn-jovenes-btn tbn-jovenes-btn--solid" href="#tbn-jovenes-tabs">
                  {{ jovenesHero.ctaLabel }}
                </a>
              </RevealOnScroll>
            </div>
            <div class="col-lg-7">
              <RevealOnScroll v-bind="REVEAL" from="right" :delay-ms="120">
                <div class="tbn-jovenes-hero__visual">
                  <div class="tbn-jovenes-hero__orbit" aria-hidden="true">
                    <img
                      v-for="(thumb, i) in jovenesHero.thumbs"
                      :key="i"
                      class="tbn-jovenes-hero__thumb"
                      :src="thumb"
                      alt=""
                      loading="lazy"
                    />
                    <span class="tbn-jovenes-hero__curve"></span>
                  </div>
                  <figure class="tbn-jovenes-hero__main">
                    <img :src="jovenesHero.mainImage" alt="Jóvenes emprendedores TBN Living" loading="lazy" />
                  </figure>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <!-- Estadísticas -->
      <section class="tbn-jovenes-stats-wrap section-md">
        <div class="container">
          <RevealOnScroll v-bind="REVEAL" from="up">
            <div class="tbn-jovenes-stats">
              <h2 class="tbn-jovenes-stats__title">{{ jovenesStats.title }}</h2>
              <div class="tbn-jovenes-stats__grid">
                <div
                  v-for="(item, idx) in jovenesStats.items"
                  :key="item.caption"
                  class="tbn-jovenes-stats__item"
                  :class="{ 'tbn-jovenes-stats__item--border': idx > 0 }"
                >
                  <p class="tbn-jovenes-stats__value">{{ item.value }}</p>
                  <p class="tbn-jovenes-stats__caption">{{ item.caption }}</p>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <!-- Plataforma 2x2 -->
      <section class="section-lg bg-default">
        <div class="container">
          <div class="row row-40 align-items-start">
            <div class="col-lg-4">
              <RevealOnScroll v-bind="REVEAL" from="left">
                <p class="tbn-jovenes-platform__intro">
                  {{ jovenesPlatform.intro }}
                  <strong>{{ jovenesPlatform.introBold }}</strong>
                </p>
                <p class="tbn-jovenes-platform__body">{{ jovenesPlatform.body }}</p>
              </RevealOnScroll>
            </div>
            <div class="col-lg-8">
              <div class="tbn-jovenes-tiles">
                <RevealOnScroll
                  v-for="(tile, idx) in jovenesPlatform.tiles"
                  :key="tile.label"
                  v-bind="REVEAL"
                  from="right"
                  :delay-ms="idx * 80"
                >
                  <article
                    class="tbn-jovenes-tile"
                    :class="tile.type === 'photo' ? 'tbn-jovenes-tile--photo' : 'tbn-jovenes-tile--info'"
                  >
                    <template v-if="tile.type === 'info'">
                      <span class="tbn-jovenes-tile__icon">
                        <span class="icon" :class="tile.icon"></span>
                      </span>
                      <p>{{ tile.label }}</p>
                    </template>
                    <template v-else>
                      <img :src="tile.image" alt="" loading="lazy" />
                      <p class="tbn-jovenes-tile__caption">{{ tile.label }}</p>
                    </template>
                  </article>
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Tabs -->
      <section id="tbn-jovenes-tabs" class="tbn-jovenes-tabs section-lg">
        <div class="container">
          <RevealOnScroll v-bind="REVEAL" from="up">
            <div class="tbn-jovenes-tabs__bar" role="tablist">
              <button
                v-for="tab in jovenesTabs"
                :key="tab.id"
                type="button"
                role="tab"
                class="tbn-jovenes-tabs__btn"
                :class="{ 'tbn-jovenes-tabs__btn--active': tab.id === activeTabId }"
                :aria-selected="tab.id === activeTabId"
                @click="setTab(tab.id)"
              >
                {{ tab.label }}
              </button>
            </div>
          </RevealOnScroll>

          <div class="row row-40 offset-top-30 align-items-center">
            <div class="col-lg-6">
              <RevealOnScroll v-bind="REVEAL" from="left" :key="activeTabId">
                <h2 class="heading-decorated">{{ activeTab.title }}</h2>
                <p class="tbn-jovenes-tabs__lead">{{ activeTab.lead }}</p>
                <ul class="tbn-jovenes-features">
                  <li v-for="feat in activeTab.features" :key="feat.title">
                    <span class="tbn-jovenes-features__icon">
                      <span class="icon" :class="feat.icon"></span>
                    </span>
                    <div>
                      <h3>{{ feat.title }}</h3>
                      <p>{{ feat.text }}</p>
                    </div>
                  </li>
                </ul>
                <a
                  v-if="activeTabId === 'join'"
                  class="tbn-jovenes-btn tbn-jovenes-btn--solid"
                  :href="signupUrl"
                >
                  Registrarme ahora
                </a>
              </RevealOnScroll>
            </div>
            <div class="col-lg-6">
              <RevealOnScroll v-bind="REVEAL" from="right" :delay-ms="80" :key="`vis-${activeTabId}`">
                <div class="tbn-jovenes-tabs__visual">
                  <span class="tbn-jovenes-tabs__burst" aria-hidden="true"></span>
                  <figure class="tbn-jovenes-tabs__img tbn-jovenes-tabs__img--back">
                    <img :src="activeTab.visual" alt="" loading="lazy" />
                  </figure>
                  <figure class="tbn-jovenes-tabs__img tbn-jovenes-tabs__img--front">
                    <img :src="activeTab.accent" alt="" loading="lazy" />
                  </figure>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonios -->
      <section class="tbn-jovenes-testimonials section-lg">
        <div class="container">
          <div class="row row-40 align-items-center">
            <div class="col-lg-5">
              <RevealOnScroll v-bind="REVEAL" from="left">
                <h2 class="tbn-jovenes-testimonials__title">
                  {{ jovenesTestimonials.title }}
                  <span class="tbn-jovenes-highlight">{{ jovenesTestimonials.highlight }}</span>
                  {{ jovenesTestimonials.titleEnd }}
                </h2>
                <p class="tbn-jovenes-testimonials__sub">{{ jovenesTestimonials.subtitle }}</p>
                <p class="tbn-jovenes-testimonials__lead">{{ jovenesTestimonials.lead }}</p>
                <RouterLink class="tbn-jovenes-btn tbn-jovenes-btn--ghost" :to="jovenesTestimonials.ctaTo">
                  {{ jovenesTestimonials.ctaLabel }}
                </RouterLink>
              </RevealOnScroll>
            </div>
            <div class="col-lg-7">
              <RevealOnScroll v-bind="REVEAL" from="right" :delay-ms="100">
                <div class="tbn-jovenes-testimonials__slider">
                  <div
                    class="tbn-jovenes-testimonials__track"
                    :style="{ transform: `translateX(-${activeTestimonial * 100}%)` }"
                  >
                    <article
                      v-for="t in jovenesTestimonials.items"
                      :key="t.name"
                      class="tbn-jovenes-testimonial-card"
                    >
                      <div class="tbn-jovenes-testimonial-card__head">
                        <img :src="t.image" :alt="t.name" width="56" height="56" />
                        <div>
                          <h3>{{ t.name }}</h3>
                          <span>{{ t.country }}</span>
                        </div>
                      </div>
                      <blockquote>“{{ t.quote }}”</blockquote>
                    </article>
                  </div>
                  <div class="tbn-jovenes-testimonials__dots">
                    <button
                      v-for="(_, idx) in jovenesTestimonials.items"
                      :key="idx"
                      type="button"
                      class="tbn-jovenes-testimonials__dot"
                      :class="{ 'tbn-jovenes-testimonials__dot--active': idx === activeTestimonial }"
                      :aria-label="`Testimonio ${idx + 1}`"
                      @click="setTestimonial(idx)"
                    />
                  </div>
                  <button
                    type="button"
                    class="tbn-jovenes-testimonials__next"
                    aria-label="Siguiente testimonio"
                    @click="nextTestimonial"
                  >
                    <span class="icon linear-icon-chevron-right"></span>
                  </button>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <!-- Unirse -->
      <section class="section-lg bg-default">
        <div class="container">
          <div class="row row-40 align-items-center">
            <div class="col-lg-6">
              <RevealOnScroll v-bind="REVEAL" from="left">
                <div class="tbn-jovenes-join__visual">
                  <div class="tbn-jovenes-hero__orbit tbn-jovenes-hero__orbit--join" aria-hidden="true">
                    <img
                      v-for="(src, i) in jovenesJoin.images.orbit"
                      :key="i"
                      class="tbn-jovenes-hero__thumb"
                      :src="src"
                      alt=""
                      loading="lazy"
                    />
                    <span class="tbn-jovenes-hero__curve"></span>
                  </div>
                  <figure class="tbn-jovenes-join__main">
                    <img :src="jovenesJoin.images.main" alt="Comunidad TBN Jóvenes" loading="lazy" />
                  </figure>
                  <span class="tbn-jovenes-star" aria-hidden="true">✦</span>
                </div>
              </RevealOnScroll>
            </div>
            <div class="col-lg-6">
              <RevealOnScroll v-bind="REVEAL" from="right" :delay-ms="100">
                <h2 class="tbn-jovenes-join__title">
                  {{ jovenesJoin.line1 }}
                  <span class="tbn-jovenes-join__blocks">
                    <span v-for="(line, i) in jovenesJoin.blocks" :key="i" class="tbn-jovenes-join__block">{{
                      line
                    }}</span>
                  </span>
                </h2>
                <p class="tbn-jovenes-join__body">{{ jovenesJoin.body }}</p>
                <a
                  class="tbn-jovenes-btn tbn-jovenes-btn--solid"
                  :href="signupUrl"
                >
                  {{ jovenesJoin.ctaLabel }}
                </a>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>
    </div>
  </SubpageLayout>
</template>
