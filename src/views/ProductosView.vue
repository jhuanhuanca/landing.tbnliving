<script setup>
import { computed, onMounted, ref } from 'vue'

import Preloader from '../components/layout/Preloader.vue'
import SiteHeader from '../components/layout/SiteHeader.vue'
import SiteFooter from '../components/layout/SiteFooter.vue'
import SubpageNavSpacer from '../components/layout/SubpageNavSpacer.vue'
import ProductGrid from '../components/products/ProductGrid.vue'
import { products, formatMoney } from '@/data/products.js'
import { useSmoothScroll } from '@/composables/useSmoothScroll.js'
import { memberAppOrigin } from '@/config/memberApp.js'

const memberApp = memberAppOrigin()
const { smoothScrollTo } = useSmoothScroll()

const cartOpen = ref(false)
const cartLines = ref([])

const cartItemCount = computed(() => cartLines.value.reduce((sum, line) => sum + line.qty, 0))

const cartTotal = computed(() =>
  cartLines.value.reduce((sum, line) => sum + line.price * line.qty, 0),
)

function addToCart(p) {
  const line = cartLines.value.find((l) => l.key === p.key)
  if (line) line.qty += 1
  else cartLines.value.push({ key: p.key, name: p.name, image: p.image, price: p.price, qty: 1 })
  cartOpen.value = true
}

function setQty(key, qty) {
  const n = Math.max(0, Math.floor(Number(qty)))
  const line = cartLines.value.find((l) => l.key === key)
  if (!line) return
  if (n === 0) cartLines.value = cartLines.value.filter((l) => l.key !== key)
  else line.qty = n
}

function inc(key) {
  const line = cartLines.value.find((l) => l.key === key)
  if (line) line.qty += 1
}

function dec(key) {
  const line = cartLines.value.find((l) => l.key === key)
  if (!line) return
  if (line.qty <= 1) cartLines.value = cartLines.value.filter((l) => l.key !== key)
  else line.qty -= 1
}

function clearCart() {
  cartLines.value = []
}

onMounted(() => {
  window.tbnSmoothScrollTo = smoothScrollTo
})
</script>

<template>
  <div class="tbn-view-root">
    <Preloader />

    <div class="page tbn tbn-page--sub">
    <SiteHeader
      show-cart
      :cart-item-count="cartItemCount"
      :on-scroll="smoothScrollTo"
      @cart-click="cartOpen = true"
    />

    <SubpageNavSpacer />

    <section class="tbn-panel">
      <aside class="tbn-panel__aside">
        <div class="tbn-panel__aside-inner">
          <h6 class="tbn-panel__title">Panel de productos</h6>
          <p class="tbn-panel__desc">Navega por categorías y revisa fichas rápidas.</p>

          <div class="tbn-panel__menu">
            <RouterLink class="tbn-panel__link" to="/">← Volver a inicio</RouterLink>
            <RouterLink class="tbn-panel__link tbn-panel__link--active" to="/productos">Todos los productos</RouterLink>
            <RouterLink class="tbn-panel__link" to="/productos/cuidado-personal">Cuidado personal</RouterLink>
            <RouterLink class="tbn-panel__link" to="/productos/suplementos">Suplementos</RouterLink>
          </div>
        </div>
      </aside>

      <main class="tbn-panel__main">
        <section class="section-md bg-gray-lighter text-center decor-text tbn-products-hero" data-content="Productos">
          <div class="container">
            <h2 class="heading-decorated">Todos los productos</h2>
            <p class="tbn-subhead">Catálogo completo con fichas claras, visuales y listas para vender.</p>
          </div>
        </section>

        <section id="listado" class="section-md bg-default">
          <div class="container">
            <ProductGrid :products="products" show-cart-actions @add-to-cart="addToCart" />
          </div>
        </section>
      </main>
    </section>

    <SiteFooter :on-scroll="smoothScrollTo" />

    <Teleport to="body">
      <div
        class="tbn-cart-overlay"
        :class="{ 'tbn-cart-overlay--visible': cartOpen }"
        aria-hidden="true"
        @click="cartOpen = false"
      ></div>
      <aside
        class="tbn-cart-drawer"
        :class="{ 'tbn-cart-drawer--open': cartOpen }"
        aria-label="Carrito de compras"
      >
        <div class="tbn-cart-drawer__head">
          <h5 class="tbn-cart-drawer__title">Carrito</h5>
          <button type="button" class="tbn-cart-close" aria-label="Cerrar carrito" @click="cartOpen = false">×</button>
        </div>

        <div v-if="cartLines.length === 0" class="tbn-cart-empty">
          <p>Tu carrito está vacío.</p>
          <p class="tbn-cart-empty__hint">Añade productos desde el listado.</p>
        </div>

        <ul v-else class="tbn-cart-lines">
          <li v-for="line in cartLines" :key="line.key" class="tbn-cart-line">
            <img class="tbn-cart-line__img" :src="line.image" :alt="line.name" width="56" height="56" />
            <div class="tbn-cart-line__body">
              <p class="tbn-cart-line__name">{{ line.name }}</p>
              <p class="tbn-cart-line__price">{{ formatMoney(line.price) }} c/u</p>
              <div class="tbn-cart-line__qty">
                <button type="button" class="tbn-qty-btn" aria-label="Menos" @click="dec(line.key)">−</button>
                <input
                  class="tbn-qty-input"
                  type="number"
                  min="0"
                  :value="line.qty"
                  @change="setQty(line.key, $event.target.value)"
                />
                <button type="button" class="tbn-qty-btn" aria-label="Más" @click="inc(line.key)">+</button>
              </div>
            </div>
          </li>
        </ul>

        <div v-if="cartLines.length" class="tbn-cart-footer">
          <div class="tbn-cart-total">
            <span>Total estimado</span>
            <strong>{{ formatMoney(cartTotal) }}</strong>
          </div>
          <p class="tbn-cart-pay-hint">
            Precios orientativos para este catálogo. El pago definitivo se realiza en la plataforma oficial.
          </p>
          <div class="tbn-cart-pay-badges" aria-hidden="true">
            <span class="tbn-pay-chip"><i class="fa fa-credit-card"></i> Tarjeta</span>
            <span class="tbn-pay-chip"><i class="fa fa-university"></i> Transferencia</span>
            <span class="tbn-pay-chip"><i class="fa fa-mobile"></i> Digital</span>
          </div>
          <div class="tbn-cart-actions">
            <button type="button" class="button button-black button-shadow" @click="clearCart">Vaciar</button>
            <a
              class="button button-primary button-shadow"
              :href="memberApp"
              >Ir a pagar en TBN Living</a
            >
          </div>
        </div>
      </aside>
    </Teleport>
    </div>
  </div>
</template>
