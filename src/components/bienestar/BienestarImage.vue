<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  image: { type: Object, required: true },
  alt: { type: String, default: '' },
})

const src = ref(props.image.src)

watch(
  () => props.image,
  (img) => {
    src.value = img.src
  },
  { deep: true },
)

function onError() {
  if (props.image.fallback && src.value !== props.image.fallback) {
    src.value = props.image.fallback
  }
}
</script>

<template>
  <img :src="src" :alt="alt" loading="lazy" @error="onError" />
</template>
