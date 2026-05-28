<script setup>
import RevealOnScroll from '../effects/RevealOnScroll.vue'

defineProps({
  images: { type: Object, required: true },
})

const empresaText =
  'Somos una compañía comprometida con la vida, la naturaleza y el mundo. Creamos y desarrollamos productos 100% naturales, a partir de la esencia misma de las plantas, un regalo puro de la tierra, preparados para que puedas llevar el poder de la naturaleza a tu hogar y en tu vida. ¡Cuidamos de ti y de lo que amas!'

/** Cada bloque se anima al hacer scroll hasta él (Intersection Observer) */
const REVEAL = {
  rootMargin: '0px 0px -8% 0px',
  threshold: 0.15,
  durationMs: 720,
  once: true,
}

const blocks = [
  {
    key: 'empresa',
    gridClass: 'tbn-empresa-grid__empresa',
    from: 'left',
    kind: 'text',
    title: 'Empresa',
    lead: true,
  },
  {
    key: 'img1',
    gridClass: 'tbn-empresa-grid__img1',
    from: 'down',
    kind: 'image',
    srcKey: 'mosaic1',
    alt: 'TBN Living',
  },
  {
    key: 'img2',
    gridClass: 'tbn-empresa-grid__img2',
    from: 'left',
    kind: 'image',
    srcKey: 'mosaic2',
    alt: 'Bienestar TBN Living',
  },
  {
    key: 'bienestar',
    gridClass: 'tbn-empresa-grid__bienestar',
    from: 'right',
    kind: 'text',
    title: 'Bienestar real',
  },
  {
    key: 'img3',
    gridClass: 'tbn-empresa-grid__img3',
    from: 'right',
    kind: 'image',
    srcKey: 'mosaic3',
    alt: 'Estilo de vida',
  },
  {
    key: 'comunidad',
    gridClass: 'tbn-empresa-grid__comunidad',
    from: 'left',
    kind: 'text',
    title: 'Comunidad',
  },
  {
    key: 'img4',
    gridClass: 'tbn-empresa-grid__img4',
    from: 'left',
    kind: 'image',
    srcKey: 'mosaic4',
    alt: 'Formación y comunidad',
  },
]
</script>

<template>
  <section id="empresa" class="bg-gray-lighter tbn-empresa-story">
    <div class="section-lg">
      <div class="container">
        <div class="tbn-empresa-grid">
          <RevealOnScroll
            v-for="block in blocks"
            :key="block.key"
            :class="block.gridClass"
            :from="block.from"
            :root-margin="REVEAL.rootMargin"
            :threshold="REVEAL.threshold"
            :duration-ms="REVEAL.durationMs"
            :once="REVEAL.once"
            :delay-ms="0"
          >
            <div v-if="block.kind === 'text'" class="tbn-empresa-block">
              <h4 class="heading-decorated">{{ block.title }}</h4>
              <p :class="{ 'tbn-lead': block.lead }">{{ empresaText }}</p>
            </div>
            <figure v-else class="tbn-shot tbn-shot--empresa">
              <div class="tbn-shot__frame">
                <span
                  class="tbn-shot__bleed"
                  aria-hidden="true"
                  :style="{ backgroundImage: `url(${images[block.srcKey]})` }"
                />
                <div class="tbn-shot__clip">
                  <img
                    class="tbn-shot__photo"
                    :src="images[block.srcKey]"
                    :alt="block.alt"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </figure>
          </RevealOnScroll>
        </div>
      </div>
    </div>
  </section>
</template>
