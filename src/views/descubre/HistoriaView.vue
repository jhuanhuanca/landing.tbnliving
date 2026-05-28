<script setup>
import { ref } from 'vue'

import SubpageLayout from '@/components/layout/SubpageLayout.vue'
import RevealOnScroll from '@/components/effects/RevealOnScroll.vue'
import HistoriaHero from '@/components/historia/HistoriaHero.vue'
import VideoModal from '@/components/historia/VideoModal.vue'
import PersonCircleCard from '@/components/historia/PersonCircleCard.vue'
import {
  historiaMedia,
  missionVisionHistory,
  whyChooseTbn,
  founders,
  collaborators,
  originStory,
  growthMilestones,
} from '@/data/historia.js'

const videoOpen = ref(false)

const reveal = (idx = 0, from = 'up') => ({
  from,
  delayMs: idx * 70,
  durationMs: 820,
  once: false,
})
</script>

<template>
  <SubpageLayout
    title="Nuestra historia"
    subtitle=""
    decor="Historia"
    hide-hero
    :nav-spacer="true"
  >
    <HistoriaHero @play-video="videoOpen = true" />

    <section class="tbn-historia-section tbn-historia-section--light">
      <div class="container">
        <div class="row row-30">
          <div
            v-for="(block, idx) in missionVisionHistory"
            :key="block.key"
            class="col-md-4"
          >
            <RevealOnScroll v-bind="reveal(idx, idx === 1 ? 'up' : idx === 0 ? 'left' : 'right')">
              <article class="tbn-mvh-card">
                <span class="tbn-mvh-card__icon" aria-hidden="true">
                  <span class="icon" :class="block.icon"></span>
                </span>
                <h3 class="tbn-mvh-card__title">{{ block.title }}</h3>
                <p>{{ block.text }}</p>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>

    <section class="tbn-historia-section">
      <div class="container">
        <RevealOnScroll v-bind="reveal(0, 'down')">
          <header class="tbn-historia-section__head text-center">
            <h2 class="heading-decorated">{{ whyChooseTbn.title }}</h2>
            <p class="tbn-historia-section__sub">{{ whyChooseTbn.subtitle }}</p>
          </header>
        </RevealOnScroll>

        <div class="row row-20">
          <div
            v-for="(item, idx) in whyChooseTbn.items"
            :key="item.text"
            class="col-sm-6 col-lg-3"
          >
            <RevealOnScroll v-bind="reveal(idx)">
              <article class="tbn-why-card">
                <span class="tbn-why-card__check" aria-hidden="true">✓</span>
                <p>{{ item.text }}</p>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>

    <section class="tbn-historia-section tbn-historia-section--light">
      <div class="container">
        <RevealOnScroll v-bind="reveal(0, 'down')">
          <h2 class="heading-decorated text-center">Conozca a nuestros fundadores</h2>
        </RevealOnScroll>
        <div class="row row-30 offset-top-30">
          <div v-for="(person, idx) in founders" :key="person.key" class="col-sm-6 col-lg-3">
            <RevealOnScroll v-bind="reveal(idx)">
              <PersonCircleCard :person="person" />
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>

    <section class="tbn-historia-section">
      <div class="container">
        <RevealOnScroll v-bind="reveal(0, 'down')">
          <header class="tbn-origin text-center">
            <h2 class="heading-decorated">{{ originStory.title }}</h2>
            <p class="tbn-origin__lead">{{ originStory.lead }}</p>
          </header>
        </RevealOnScroll>

        <RevealOnScroll v-bind="reveal(1, 'up')">
          <div class="tbn-origin__text">
            <p v-for="(para, i) in originStory.paragraphs" :key="i">{{ para }}</p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll v-bind="reveal(2, 'up')">
          <h3 class="tbn-origin__growth-title text-center">{{ originStory.growthTitle }}</h3>
        </RevealOnScroll>

        <div class="row row-20 tbn-growth-row">
          <div
            v-for="(m, idx) in growthMilestones"
            :key="m.year"
            class="col-sm-6 col-lg-3"
          >
            <RevealOnScroll v-bind="reveal(idx)">
              <article class="tbn-growth-card">
                <strong>{{ m.year }}</strong>
                <span>{{ m.label }}</span>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>

    <section class="tbn-historia-section tbn-historia-section--light">
      <div class="container">
        <RevealOnScroll v-bind="reveal(0, 'down')">
          <h2 class="heading-decorated text-center">Colaboradores y equipo</h2>
          <p class="tbn-historia-section__sub text-center">
            Personas que impulsan formación, operaciones y la experiencia de marca.
          </p>
        </RevealOnScroll>
        <div class="row row-30 offset-top-30">
          <div v-for="(person, idx) in collaborators" :key="person.key" class="col-sm-6 col-lg-3">
            <RevealOnScroll v-bind="reveal(idx, idx % 2 ? 'right' : 'left')">
              <PersonCircleCard :person="person" :show-cta="false" />
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>

    <VideoModal
      :open="videoOpen"
      :video-src="historiaMedia.modalVideoSrc"
      :poster="historiaMedia.heroPoster"
      title="TBN Living — Nuestra historia"
      @close="videoOpen = false"
    />
  </SubpageLayout>
</template>
