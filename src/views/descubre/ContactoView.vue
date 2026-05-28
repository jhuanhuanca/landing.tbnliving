<script setup>
import SubpageLayout from '@/components/layout/SubpageLayout.vue'
import RevealOnScroll from '@/components/effects/RevealOnScroll.vue'

const channels = [
  {
    title: 'WhatsApp',
    value: '+591 67024326',
    href: 'https://wa.me/59167024326',
    hint: 'Respuesta en horario laboral',
  },
  {
    title: 'Correo',
    value: 'tbnliving@gmail.com',
    href: 'mailto:tbnliving@gmail.com',
    hint: 'Consultas comerciales y soporte',
  },
  {
    title: 'Horario',
    value: 'Lun–Vie: 9:00–18:00',
    href: null,
    hint: 'Zona horaria Bolivia (GMT-4)',
  },
]

const formFields = [
  { id: 'nombre', label: 'Nombre completo', type: 'text', required: true },
  { id: 'email', label: 'Correo electrónico', type: 'email', required: true },
  { id: 'telefono', label: 'Teléfono / WhatsApp', type: 'tel', required: false },
  { id: 'motivo', label: 'Motivo de contacto', type: 'select', required: true },
  { id: 'mensaje', label: 'Mensaje', type: 'textarea', required: true },
]
</script>

<template>
  <SubpageLayout
    title="Contactos"
    subtitle="Escríbenos para productos, afiliación o soporte de pedidos."
    decor="Contacto"
  >
    <section class="section-md bg-default">
      <div class="container">
        <div class="row row-40">
          <div class="col-lg-5">
            <RevealOnScroll from="left">
              <h4 class="heading-decorated">Canales directos</h4>
              <div class="tbn-contact-channels">
                <article v-for="ch in channels" :key="ch.title" class="tbn-contact-channel">
                  <h6>{{ ch.title }}</h6>
                  <p v-if="ch.href">
                    <a :href="ch.href" target="_blank" rel="noopener noreferrer">{{ ch.value }}</a>
                  </p>
                  <p v-else>{{ ch.value }}</p>
                  <p class="small">{{ ch.hint }}</p>
                </article>
              </div>
            </RevealOnScroll>
          </div>

          <div class="col-lg-7">
            <RevealOnScroll from="right">
              <form class="tbn-contact-form" @submit.prevent>
                <h4 class="heading-decorated">Formulario</h4>
                <p class="tbn-contact-form__hint">
                  Vista de referencia. Conecta este formulario a tu backend o servicio de correo cuando esté listo.
                </p>

                <div v-for="field in formFields" :key="field.id" class="form-wrap">
                  <label class="form-label" :for="field.id">{{ field.label }}</label>
                  <select v-if="field.type === 'select'" :id="field.id" class="form-input" :required="field.required">
                    <option value="">Selecciona una opción</option>
                    <option>Información de productos</option>
                    <option>Quiero afiliarme</option>
                    <option>Soporte de pedido</option>
                    <option>Otro</option>
                  </select>
                  <textarea
                    v-else-if="field.type === 'textarea'"
                    :id="field.id"
                    class="form-input"
                    rows="4"
                    :required="field.required"
                  ></textarea>
                  <input
                    v-else
                    :id="field.id"
                    class="form-input"
                    :type="field.type"
                    :required="field.required"
                  />
                </div>

                <button type="submit" class="button button-primary button-shadow">Enviar mensaje</button>
              </form>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  </SubpageLayout>
</template>
