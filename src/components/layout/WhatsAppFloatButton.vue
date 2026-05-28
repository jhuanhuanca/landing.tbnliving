<script setup>
import { computed } from 'vue'

import { buildWhatsAppUrl } from '@/config/contact.js'

const whatsappUrl = computed(() => buildWhatsAppUrl())
</script>

<template>
  <a
    :href="whatsappUrl"
    class="tbn-wa-float"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Consultar por WhatsApp al +591 67024326"
    title="Consultar por WhatsApp"
  >
    <span class="tbn-wa-float__ring" aria-hidden="true"></span>
    <span class="tbn-wa-float__btn">
      <img
        class="tbn-wa-float__icon"
        src="/images/chatbot-whatsapp.png"
        width="56"
        height="56"
        alt=""
        decoding="async"
      />
    </span>
    <span class="tbn-wa-float__label">Consultar</span>
  </a>
</template>
