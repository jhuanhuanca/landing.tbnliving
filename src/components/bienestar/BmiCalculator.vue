<script setup>
import { computed, ref } from 'vue'

import { bmiRanges, retoBanner } from '@/data/bienestar.js'

const heightCm = ref('')
const weightKg = ref('')
const calculated = ref(false)
const showInfo = ref(false)

const bmi = computed(() => {
  const h = Number(heightCm.value)
  const w = Number(weightKg.value)
  if (!h || !w || h < 50 || h > 250 || w < 20 || w > 300) return null
  const m = h / 100
  return Math.round((w / (m * m)) * 10) / 10
})

const category = computed(() => {
  if (bmi.value == null) return null
  return bmiRanges.find((r) => bmi.value < r.max) ?? bmiRanges[bmiRanges.length - 1]
})

/** Posición del marcador en la barra (IMC 15–40) */
const markerPercent = computed(() => {
  if (bmi.value == null) return 50
  const min = 15
  const max = 40
  const p = ((bmi.value - min) / (max - min)) * 100
  return Math.min(98, Math.max(2, p))
})

function calculate() {
  if (bmi.value == null) return
  calculated.value = true
}
</script>

<template>
  <section class="tbn-bmi" aria-labelledby="tbn-bmi-title">
    <div class="container">
      <header class="tbn-bmi__head">
        <div>
          <h2 id="tbn-bmi-title" class="heading-decorated">Descubre tu IMC</h2>
          <p class="tbn-bmi__hint">
            Completa altura (cm) y peso (kg). Usa valores reales para una estimación orientativa.
          </p>
        </div>
        <button type="button" class="tbn-bmi__info-btn" @click="showInfo = !showInfo">
          <span class="icon linear-icon-heart" aria-hidden="true"></span>
          ¿Qué es IMC?
        </button>
      </header>

      <p v-if="showInfo" class="tbn-bmi__info-panel">
        El índice de masa corporal (IMC) relaciona peso y talla. Es una referencia general, no un diagnóstico
        médico. Consulta a un profesional de salud para un plan personalizado.
      </p>

      <div class="row row-30">
        <div class="col-lg-6">
          <article class="tbn-bmi__card">
            <h3>Calcular</h3>
            <label class="tbn-bmi__field">
              <span class="tbn-bmi__field-label">
                <span class="icon linear-icon-rulers" aria-hidden="true"></span>
                Altura (cm)
              </span>
              <input v-model="heightCm" type="number" min="50" max="250" placeholder="Ej. 170" />
            </label>
            <label class="tbn-bmi__field">
              <span class="tbn-bmi__field-label">
                <span class="icon linear-icon-diamond2" aria-hidden="true"></span>
                Peso (kg)
              </span>
              <input v-model="weightKg" type="number" min="20" max="300" placeholder="Ej. 68" />
            </label>
            <button type="button" class="tbn-bmi__submit" @click="calculate">Calcular IMC</button>
          </article>
        </div>

        <div class="col-lg-6">
          <article class="tbn-bmi__card tbn-bmi__card--result">
            <h3>Resultado</h3>

            <div v-if="calculated && bmi != null" class="tbn-bmi__result-active">
              <p class="tbn-bmi__value">
                Tu IMC: <strong>{{ bmi }}</strong>
                <span class="tbn-bmi__cat" :style="{ color: category.color }">{{ category.label }}</span>
              </p>

              <div class="tbn-bmi__gauge" role="img" :aria-label="`IMC ${bmi}, ${category.label}`">
                <div class="tbn-bmi__gauge-bar"></div>
                <span
                  class="tbn-bmi__gauge-marker"
                  :style="{ left: `${markerPercent}%`, borderColor: category.color }"
                ></span>
              </div>

              <h4>Rangos del IMC</h4>
              <ul class="tbn-bmi__ranges">
                <li v-for="r in bmiRanges" :key="r.label">
                  <span class="tbn-bmi__dot" :style="{ background: r.color }"></span>
                  <span><strong>{{ r.desc }}</strong> — {{ r.label }}</span>
                </li>
              </ul>
            </div>

            <p v-else class="tbn-bmi__placeholder">
              Ingresa tus datos y pulsa «Calcular IMC» para ver tu resultado aquí.
            </p>
          </article>
        </div>
      </div>

      <aside class="tbn-bmi__banner">
        <p>
          {{ retoBanner.text }}
          <strong>{{ retoBanner.highlight }}</strong>
          {{ retoBanner.suffix }}
        </p>
      </aside>
    </div>
  </section>
</template>
