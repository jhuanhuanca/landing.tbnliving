<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  /** Cuándo disparar respecto al viewport (negativo abajo = un poco antes de llegar) */
  rootMargin: { type: String, default: '0px 0px -10% 0px' },
  threshold: { type: Number, default: 0.12 },
  /** Retardo al entrar (salida sin retardo vía CSS) */
  delayMs: { type: Number, default: 0 },
  /** Duración de la transición (ms) */
  durationMs: { type: Number, default: 780 },
  /** Si true, anima solo la primera vez; si false, también al salir del viewport */
  once: { type: Boolean, default: true },
  /** up | down | left | right — dirección de entrada (salida al lado opuesto) */
  from: {
    type: String,
    default: 'up',
    validator: (v) => ['up', 'down', 'left', 'right'].includes(v),
  },
})

const root = ref(null)
const visible = ref(false)
let io

onMounted(() => {
  const el = root.value
  if (!el || typeof IntersectionObserver === 'undefined') {
    visible.value = true
    return
  }
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          visible.value = true
          if (props.once) io?.disconnect()
        } else if (!props.once) {
          visible.value = false
        }
      }
    },
    { root: null, rootMargin: props.rootMargin, threshold: props.threshold },
  )
  io.observe(el)
})

onBeforeUnmount(() => {
  io?.disconnect()
})
</script>

<template>
  <div
    ref="root"
    class="tbn-reveal"
    :class="[
      { 'tbn-reveal--visible': visible },
      from === 'left' ? 'tbn-reveal--from-left tbn-reveal--axis-x' : null,
      from === 'right' ? 'tbn-reveal--from-right tbn-reveal--axis-x' : null,
      from === 'down' ? 'tbn-reveal--from-top tbn-reveal--axis-y' : null,
      from === 'up' ? 'tbn-reveal--from-bottom tbn-reveal--axis-y' : null,
    ]"
    :style="{
      '--tbn-reveal-delay': `${delayMs}ms`,
      '--tbn-reveal-duration': `${durationMs}ms`,
    }"
  >
    <slot />
  </div>
</template>
