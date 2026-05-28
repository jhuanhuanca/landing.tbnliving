<script setup>
import { ref, computed } from 'vue'

import SubpageLayout from '@/components/layout/SubpageLayout.vue'
import RevealOnScroll from '@/components/effects/RevealOnScroll.vue'
import BienestarImage from '@/components/bienestar/BienestarImage.vue'
import BmiCalculator from '@/components/bienestar/BmiCalculator.vue'
import {
  bienestarIntro,
  bienestarCategories,
  productFormats,
  productFeatures,
  bienestarCta,
} from '@/data/bienestar.js'

const categoryIndex = ref(0)
const formatIndex = ref(0)

const formatPageSize = 2
const formatMaxIndex = computed(() => Math.max(0, productFormats.length - formatPageSize))

const visibleFormats = computed(() =>
  productFormats.slice(formatIndex.value, formatIndex.value + formatPageSize),
)

function reveal(idx = 0, from = 'up') {
  return { from, delayMs: idx * 70, durationMs: 800, once: false }
}

function prevFormat() {
  formatIndex.value = Math.max(0, formatIndex.value - 1)
}

function nextFormat() {
  formatIndex.value = Math.min(formatMaxIndex.value, formatIndex.value + 1)
}
</script>

<template>
  <SubpageLayout title="Cuidar mi bienestar" subtitle="" decor="Bienestar" hide-hero :nav-spacer="true">
    <div class="tbn-bienestar-page">
      <!-- Intro -->
      <section class="tbn-bienestar-intro">
        <div class="container">
          <RevealOnScroll v-bind="reveal(0, 'down')">
            <p class="tbn-bienestar-intro__label">{{ bienestarIntro.label }}</p>
            <h1 class="tbn-bienestar-intro__title">
              <span class="tbn-bienestar-intro__highlight">{{ bienestarIntro.title }}</span>
              {{ bienestarIntro.titleSuffix }}
            </h1>
            <p class="tbn-bienestar-intro__sub">{{ bienestarIntro.subtitle }}</p>
          </RevealOnScroll>
        </div>
      </section>

      <!-- Categorías + sidebar -->
      <section class="tbn-bienestar-block">
        <div class="container">
          <div class="tbn-bienestar-split">
            <RevealOnScroll v-bind="reveal(0, 'left')" class="tbn-bienestar-split__aside">
              <div class="tbn-bienestar-aside">
                <span class="tbn-bienestar-aside__star" aria-hidden="true">✦</span>
                <h2>
                  {{ bienestarIntro.sidebar.title }}
                  <span class="tbn-bienestar-aside__brand">{{ bienestarIntro.sidebar.brand }}</span>
                </h2>
                <p>{{ bienestarIntro.sidebar.text }}</p>
                <RouterLink class="tbn-bienestar-aside__link" :to="bienestarIntro.sidebar.linkTo">
                  {{ bienestarIntro.sidebar.linkLabel }} →
                </RouterLink>
              </div>
            </RevealOnScroll>

            <div class="tbn-bienestar-split__main">
              <RevealOnScroll v-bind="reveal(0, 'right')">
              <div class="tbn-bienestar-carousel">
                <div class="tbn-bienestar-carousel__track">
                  <Transition name="tbn-slide-fade" mode="out-in">
                    <article
                      :key="bienestarCategories[categoryIndex].key"
                      class="tbn-cat-card"
                    >
                      <div class="tbn-cat-card__media">
                        <BienestarImage
                          :image="bienestarCategories[categoryIndex].image"
                          :alt="bienestarCategories[categoryIndex].title"
                        />
                      </div>
                      <div class="tbn-cat-card__foot">
                        <h3>{{ bienestarCategories[categoryIndex].title }}</h3>
                        <p class="tbn-cat-card__benefit">
                          <span class="tbn-bienestar-aside__star" aria-hidden="true">✦</span>
                          {{ bienestarCategories[categoryIndex].benefit }}
                        </p>
                        <RouterLink
                          class="tbn-cat-card__btn"
                          :to="bienestarCategories[categoryIndex].linkTo"
                        >
                          Conocer más
                        </RouterLink>
                      </div>
                    </article>
                  </Transition>
                </div>

                <div class="tbn-bienestar-dots" role="tablist" aria-label="Categorías de bienestar">
                  <button
                    v-for="(cat, idx) in bienestarCategories"
                    :key="cat.key"
                    type="button"
                    role="tab"
                    :aria-selected="categoryIndex === idx"
                    :class="{ 'tbn-bienestar-dots__item--active': categoryIndex === idx }"
                    class="tbn-bienestar-dots__item"
                    @click="categoryIndex = idx"
                  ></button>
                </div>
              </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <!-- Formatos -->
      <section class="tbn-bienestar-block tbn-bienestar-block--tint">
        <div class="container">
          <RevealOnScroll v-bind="reveal(0, 'down')">
            <header class="tbn-bienestar-block__head text-center">
              <h2 class="heading-decorated">En el formato que más te guste</h2>
              <p class="tbn-bienestar-block__note">
                Presentación con fines ilustrativos. Consulta disponibilidad en el catálogo TBN Living.
              </p>
            </header>
          </RevealOnScroll>

          <div class="tbn-format-carousel">
            <button
              type="button"
              class="tbn-format-carousel__nav"
              aria-label="Anterior"
              :disabled="formatIndex === 0"
              @click="prevFormat"
            >
              ‹
            </button>

            <div class="tbn-format-carousel__grid">
              <RevealOnScroll
                v-for="(fmt, idx) in visibleFormats"
                :key="fmt.key"
                v-bind="reveal(idx)"
              >
                <article class="tbn-format-card">
                  <div class="tbn-format-card__media">
                    <BienestarImage :image="fmt.image" :alt="fmt.title" />
                  </div>
                  <div class="tbn-format-card__foot">
                    <h3>{{ fmt.title }}</h3>
                    <p>{{ fmt.description }}</p>
                  </div>
                </article>
              </RevealOnScroll>
            </div>

            <button
              type="button"
              class="tbn-format-carousel__nav"
              aria-label="Siguiente"
              :disabled="formatIndex >= formatMaxIndex"
              @click="nextFormat"
            >
              ›
            </button>
          </div>
        </div>
      </section>

      <!-- Características -->
      <section class="tbn-bienestar-block">
        <div class="container">
          <RevealOnScroll v-bind="reveal(0, 'down')">
            <h2 class="heading-decorated text-center">Características de nuestros productos</h2>
          </RevealOnScroll>

          <div class="row row-30 offset-top-30">
            <div v-for="(feat, idx) in productFeatures" :key="feat.key" class="col-md-4">
              <RevealOnScroll v-bind="reveal(idx)">
                <article class="tbn-feat-card">
                  <div class="tbn-feat-card__media">
                    <BienestarImage :image="feat.image" :alt="feat.title" />
                  </div>
                  <h3>{{ feat.title }}</h3>
                  <p>{{ feat.intro }}</p>
                  <ul class="tbn-feat-card__list">
                    <li v-for="b in feat.bullets" :key="b.text">
                      <span class="tbn-bienestar-aside__star" aria-hidden="true">✦</span>
                      <span>{{ b.text }}</span>
                    </li>
                  </ul>
                </article>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="tbn-bienestar-cta">
        <div class="container">
          <div class="tbn-bienestar-cta__inner">
            <RevealOnScroll v-bind="reveal(0, 'left')" class="tbn-bienestar-cta__visual">
              <div class="tbn-bienestar-cta__blob" aria-hidden="true"></div>
              <div class="tbn-bienestar-cta__person">
                <BienestarImage :image="bienestarCta.personImage" alt="Bienestar TBN Living" />
              </div>
            </RevealOnScroll>
            <RevealOnScroll v-bind="reveal(1, 'right')" class="tbn-bienestar-cta__copy">
              <h2>
                {{ bienestarCta.title }}
                <span class="tbn-bienestar-intro__highlight">{{ bienestarCta.brand }}</span>
              </h2>
              <RouterLink class="tbn-bienestar-cta__btn" :to="bienestarCta.buttonTo">
                {{ bienestarCta.buttonLabel }}
              </RouterLink>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <BmiCalculator />
    </div>
  </SubpageLayout>
</template>
