<script setup>
import { onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  videoSrc: { type: String, required: true },
  title: { type: String, default: 'Vídeo corporativo' },
  poster: { type: String, default: '' },
})

const emit = defineEmits(['close'])

function onKeydown(e) {
  if (e.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  (isOpen) => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  },
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="tbn-modal">
      <div
        v-if="open"
        class="tbn-video-modal"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
      >
        <div class="tbn-video-modal__backdrop" aria-hidden="true" @click="emit('close')"></div>
        <div class="tbn-video-modal__panel">
          <header class="tbn-video-modal__head">
            <h4>{{ title }}</h4>
            <button type="button" class="tbn-video-modal__close" aria-label="Cerrar" @click="emit('close')">
              ×
            </button>
          </header>
          <div class="tbn-video-modal__player">
            <video
              v-if="open"
              :src="videoSrc"
              :poster="poster || undefined"
              controls
              playsinline
              preload="metadata"
            >
              Tu navegador no soporta la reproducción de vídeo.
            </video>
            <p class="tbn-video-modal__hint">
              Coloca el archivo en <code>public{{ videoSrc }}</code>
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
