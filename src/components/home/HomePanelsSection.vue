<script setup>
/** Anclas temporales para submenús del navbar (paneles en la misma página) */
const panels = [
  { id: 'panel-productos-todos', title: 'Todos los productos' },
  { id: 'panel-cuidado-personal', title: 'Cuidado personal' },
  { id: 'panel-suplementos', title: 'Suplementos alimenticios' },
  { id: 'panel-eventos-virtuales', title: 'Eventos virtuales' },
  { id: 'panel-eventos-vivo', title: 'Eventos en vivo' },
  { id: 'panel-bienestar', title: 'Cuidar mi bienestar' },
  { id: 'panel-paquetes', title: 'Paquetes' },
  { id: 'panel-crear-negocio', title: 'Cómo crear tu negocio' },
  { id: 'panel-jovenes-emprendedores', title: 'Jóvenes emprendedores' },
]
</script>

<template>
  <section id="paneles" class="tbn-panels section-md bg-gray-lighter" aria-label="Paneles de contenido">
    <div class="container">
      <h4 class="heading-decorated text-center">Paneles (estructura)</h4>
      <p class="text-center tbn-panels__hint">
        Cada submenú del navbar enlaza a uno de estos bloques. Sustituye el contenido cuando definas los paneles finales.
      </p>
      <div class="row row-30">
        <div v-for="p in panels" :key="p.id" class="col-md-6 col-lg-4">
          <article :id="p.id" class="tbn-panel-block">
            <h6>{{ p.title }}</h6>
            <p class="small">Panel: <code>{{ p.id }}</code></p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
