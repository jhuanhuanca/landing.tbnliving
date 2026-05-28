<script setup>
import SubpageLayout from '@/components/layout/SubpageLayout.vue'
import RevealOnScroll from '@/components/effects/RevealOnScroll.vue'
import {
  crearNegocioEarn,
  crearNegocioGrowth,
  crearNegocioHero,
  crearNegocioOpportunity,
  crearNegocioPlan,
  crearNegocioTransform,
} from '@/data/crearNegocio.js'
import { memberAppOrigin } from '@/config/memberApp.js'

const memberApp = memberAppOrigin()
const signupUrl = `${memberApp}/signup`

const REVEAL = {
  once: false,
  durationMs: 820,
  rootMargin: '0px 0px -8% 0px',
  threshold: 0.12,
}
</script>

<template>
  <SubpageLayout
    title="Cómo crear tu negocio"
    subtitle=""
    decor="Negocio"
    hide-hero
  >
    <div class="tbn-negocio-page">
      <!-- Hero -->
      <section class="tbn-negocio-hero section-lg bg-default">
        <div class="container">
          <div class="row row-40 align-items-center">
            <div class="col-lg-5">
              <RevealOnScroll v-bind="REVEAL" from="left">
                <h1 class="tbn-negocio-hero__title">
                  {{ crearNegocioHero.titleBefore }}
                  <span class="tbn-negocio-brand">{{ crearNegocioHero.brand }}</span>
                  {{ crearNegocioHero.titleAfter }}
                </h1>
                <p class="tbn-negocio-hero__lead">{{ crearNegocioHero.subtitle }}</p>
                <a
                  class="tbn-negocio-btn tbn-negocio-btn--ghost"
                  :href="signupUrl"
                >
                  {{ crearNegocioHero.ctaLabel }}
                </a>
              </RevealOnScroll>
            </div>
            <div class="col-lg-7">
              <RevealOnScroll v-bind="REVEAL" from="right" :delay-ms="120">
                <div class="tbn-negocio-hero__visual">
                  <div class="tbn-negocio-hero__orbit" aria-hidden="true">
                    <img
                      v-for="(thumb, i) in crearNegocioHero.thumbs"
                      :key="i"
                      class="tbn-negocio-hero__thumb"
                      :src="thumb"
                      alt=""
                      loading="lazy"
                    />
                    <span class="tbn-negocio-hero__curve"></span>
                  </div>
                  <figure class="tbn-negocio-hero__main">
                    <img :src="crearNegocioHero.mainImage" alt="Comunidad TBN Living" loading="lazy" />
                  </figure>
                  <aside class="tbn-negocio-hero__card">
                    <h3>{{ crearNegocioHero.card.title }}</h3>
                    <p>{{ crearNegocioHero.card.text }}</p>
                  </aside>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <!-- Plan 3 pasos -->
      <section class="tbn-negocio-plan section-lg">
        <div class="container">
          <div class="row row-40 align-items-start">
            <div class="col-lg-5">
              <RevealOnScroll v-bind="REVEAL" from="left">
                <h2 class="heading-decorated tbn-negocio-plan__title">{{ crearNegocioPlan.title }}</h2>
                <p class="tbn-negocio-plan__lead">{{ crearNegocioPlan.lead }}</p>
              </RevealOnScroll>
            </div>
            <div class="col-lg-7">
              <div class="tbn-negocio-plan__grid">
                <RevealOnScroll
                  v-for="(step, idx) in crearNegocioPlan.steps"
                  :key="step.step"
                  v-bind="REVEAL"
                  from="right"
                  :delay-ms="idx * 100"
                >
                  <article class="tbn-negocio-plan__card" :class="`tbn-negocio-plan__card--${step.tone}`">
                    <span class="tbn-negocio-plan__num">{{ step.step }}</span>
                    <h3>{{ step.title }}</h3>
                    <p>{{ step.description }}</p>
                  </article>
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Oportunidades -->
      <section class="tbn-negocio-opportunity section-lg bg-default">
        <div class="container">
          <div class="row row-40 align-items-center">
            <div class="col-lg-5">
              <RevealOnScroll v-bind="REVEAL" from="left">
                <div class="tbn-negocio-portrait">
                  <span class="tbn-negocio-portrait__ring" aria-hidden="true"></span>
                  <img :src="crearNegocioOpportunity.portrait" alt="Distribuidor TBN Living" loading="lazy" />
                  <span class="tbn-negocio-portrait__badge tbn-negocio-portrait__badge--top">
                    <span class="icon linear-icon-earth"></span>
                  </span>
                  <span class="tbn-negocio-portrait__badge tbn-negocio-portrait__badge--bottom">
                    <span class="icon linear-icon-increase"></span>
                  </span>
                </div>
              </RevealOnScroll>
            </div>
            <div class="col-lg-7">
              <RevealOnScroll v-bind="REVEAL" from="right" :delay-ms="80">
                <h2 class="heading-decorated">{{ crearNegocioOpportunity.title }}</h2>
                <ul class="tbn-negocio-benefits">
                  <li v-for="item in crearNegocioOpportunity.benefits" :key="item.text">
                    <span class="tbn-negocio-benefits__icon">
                      <span class="icon" :class="item.icon"></span>
                    </span>
                    <span>{{ item.text }}</span>
                  </li>
                </ul>
                <a
                  class="tbn-negocio-btn tbn-negocio-btn--solid"
                  :href="signupUrl"
                >
                  {{ crearNegocioOpportunity.ctaLabel }}
                </a>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <!-- Transformando vidas -->
      <section class="tbn-negocio-transform section-lg">
        <div class="container">
          <div class="row row-40 align-items-center">
            <div class="col-lg-5">
              <RevealOnScroll v-bind="REVEAL" from="left">
                <p class="tbn-negocio-transform__eyebrow">{{ crearNegocioTransform.eyebrow }}</p>
                <h2 class="heading-decorated">{{ crearNegocioTransform.title }}</h2>
                <p class="tbn-negocio-transform__body">{{ crearNegocioTransform.body }}</p>
                <p class="tbn-negocio-transform__highlight">
                  <span class="tbn-negocio-star" aria-hidden="true">✦</span>
                  {{ crearNegocioTransform.highlight }}
                </p>
              </RevealOnScroll>
            </div>
            <div class="col-lg-7">
              <RevealOnScroll v-bind="REVEAL" from="right" :delay-ms="100">
                <div class="tbn-negocio-collage tbn-negocio-collage--transform">
                  <figure class="tbn-negocio-collage__main">
                    <img :src="crearNegocioTransform.images.main" alt="Evento y comunidad TBN" loading="lazy" />
                  </figure>
                  <figure class="tbn-negocio-collage__sub">
                    <img :src="crearNegocioTransform.images.secondary" alt="Equipo TBN Living" loading="lazy" />
                  </figure>
                  <figure class="tbn-negocio-collage__accent">
                    <img :src="crearNegocioTransform.images.accent" alt="Bienestar natural" loading="lazy" />
                  </figure>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <!-- Desarrollo personal -->
      <section class="tbn-negocio-growth section-lg bg-default">
        <div class="container">
          <RevealOnScroll v-bind="REVEAL" from="up">
            <h2 class="heading-decorated text-center tbn-negocio-growth__title">
              <span class="tbn-negocio-star tbn-negocio-star--title" aria-hidden="true">✦</span>
              {{ crearNegocioGrowth.title }}
            </h2>
          </RevealOnScroll>
          <div class="row row-30 offset-top-40">
            <div
              v-for="(card, idx) in crearNegocioGrowth.cards"
              :key="card.title"
              class="col-md-4"
            >
              <RevealOnScroll v-bind="REVEAL" from="up" :delay-ms="idx * 90">
                <article class="tbn-negocio-growth__card">
                  <div class="tbn-negocio-growth__head">
                    <span class="tbn-negocio-growth__icon">
                      <span class="icon" :class="card.icon"></span>
                    </span>
                    <h3>{{ card.title }}</h3>
                  </div>
                  <p>{{ card.text }}</p>
                </article>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <!-- Aquí ganas -->
      <section class="tbn-negocio-earn section-lg">
        <div class="container">
          <div class="row row-40 align-items-center">
            <div class="col-lg-6">
              <RevealOnScroll v-bind="REVEAL" from="left">
                <div class="tbn-negocio-collage tbn-negocio-collage--earn">
                  <div class="tbn-negocio-earn__orbit" aria-hidden="true">
                    <img
                      v-for="(src, i) in crearNegocioEarn.images.orbit"
                      :key="i"
                      class="tbn-negocio-earn__thumb"
                      :src="src"
                      alt=""
                      loading="lazy"
                    />
                    <span class="tbn-negocio-hero__curve tbn-negocio-hero__curve--earn"></span>
                  </div>
                  <figure class="tbn-negocio-collage__main">
                    <img :src="crearNegocioEarn.images.main" alt="Familia TBN Living" loading="lazy" />
                  </figure>
                  <span class="tbn-negocio-star tbn-negocio-star--float" aria-hidden="true">✦</span>
                </div>
              </RevealOnScroll>
            </div>
            <div class="col-lg-6">
              <RevealOnScroll v-bind="REVEAL" from="right" :delay-ms="100">
                <h2 class="tbn-negocio-earn__title">
                  {{ crearNegocioEarn.title }}
                  <span class="tbn-negocio-earn__blocks">
                    <span
                      v-for="(line, i) in crearNegocioEarn.highlight"
                      :key="i"
                      class="tbn-negocio-earn__block"
                    >{{ line }}</span>
                  </span>
                </h2>
                <p class="tbn-negocio-earn__body">{{ crearNegocioEarn.body }}</p>
                <a
                  class="tbn-negocio-btn tbn-negocio-btn--ghost"
                  :href="signupUrl"
                >
                  {{ crearNegocioEarn.ctaLabel }}
                </a>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>
    </div>
  </SubpageLayout>
</template>
