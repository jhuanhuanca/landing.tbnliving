<script setup>
import SubpageLayout from '@/components/layout/SubpageLayout.vue'
import RevealOnScroll from '@/components/effects/RevealOnScroll.vue'
import CompensationBonusBlock from '@/components/plan/CompensationBonusBlock.vue'
import { compensationBonuses, planIntro } from '@/data/compensationPlan.js'
import { memberAppOrigin } from '@/config/memberApp.js'
import planDiagram from '@/assets/images/plan-de-compensacion.png'

const memberApp = memberAppOrigin()

const revealBonus = (bonus) => ({
  from: bonus.side === 'left' ? 'left' : 'right',
  delayMs: 80,
  durationMs: 840,
})

const revealBonusImage = (bonus) => ({
  from: bonus.side === 'left' ? 'left' : 'right',
  delayMs: 0,
  durationMs: 900,
})
</script>

<template>
  <SubpageLayout
    title="Plan de compensación"
    subtitle="Entiende cómo se generan tus comisiones: ventas, equipo y liderazgo."
    decor="Plan"
    bg-class="bg-gray-darkest tbn-plan-hero-band"
  >
    <section class="tbn-plan-page">
      <div class="container">
        <RevealOnScroll from="down" :duration-ms="880">
          <div class="tbn-plan-page__intro text-center">
            <h4 class="heading-decorated">¿Cómo ganas con TBN Living?</h4>
            <p class="tbn-plan-page__lead">{{ planIntro.lead }}</p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll from="up" :delay-ms="120" :duration-ms="920">
          <figure class="tbn-plan-hero">
            <img
              :src="planDiagram"
              alt="Diagrama del plan de compensación TBN Living"
              width="920"
              height="auto"
              decoding="async"
            />
          </figure>
        </RevealOnScroll>

        <div class="tbn-plan-bonuses" aria-label="Explicación de bonos">
          <div
            v-for="bonus in compensationBonuses"
            :key="bonus.key"
            class="tbn-plan-bonuses__row"
            :class="`tbn-plan-bonuses__row--${bonus.side}`"
          >
            <RevealOnScroll
              v-bind="revealBonusImage(bonus)"
              class="tbn-plan-bonuses__media-wrap"
            >
              <figure class="tbn-plan-bonus-media">
                <img :src="bonus.image" :alt="bonus.imageAlt" loading="lazy" />
              </figure>
            </RevealOnScroll>

            <RevealOnScroll v-bind="revealBonus(bonus)" class="tbn-plan-bonuses__card-wrap">
              <CompensationBonusBlock :bonus="bonus" />
            </RevealOnScroll>
          </div>
        </div>

        <RevealOnScroll from="up" :delay-ms="200" :duration-ms="760">
          <div class="tbn-plan-page__cta text-center">
            <p>¿Listo para ver tus comisiones en la plataforma?</p>
            <a
              class="button button-primary button-shadow"
              :href="`${memberApp}/signin`"
            >
              Ingresar a mi cuenta
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  </SubpageLayout>
</template>
