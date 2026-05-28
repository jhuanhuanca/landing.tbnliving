<script setup>
import { nextTick, onMounted, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { memberAppOrigin } from '@/config/memberApp.js'
import { navMain } from '@/config/navMenu.js'
import { closeNavbarDropdowns, ensureTemplateScripts, initRdNavbar } from '@/utils/rdNavbarFix.js'

const memberApp = memberAppOrigin()
const route = useRoute()
const logoSrc = new URL('../../assets/images/logo.png', import.meta.url).href

const props = defineProps({
  onScroll: { type: Function, required: true },
  /** Navbar transparente sobre el hero (home al inicio). */
  blendWithHero: { type: Boolean, default: false },
  /** Si true, muestra el botón del carrito (vista Productos). */
  showCart: { type: Boolean, default: false },
  /** Unidades totales en el carrito. */
  cartItemCount: { type: Number, default: 0 },
})

const emit = defineEmits(['cart-click'])

function authHref(kind) {
  return kind === 'signup' ? `${memberApp}/signup` : `${memberApp}/signin`
}

function isNavActive(item) {
  if (item.auth) return false
  if (item.exact) return route.path === '/'
  if (item.children?.length) {
    return item.children.some((c) => isChildActive(c))
  }
  return false
}

function isChildActive(child) {
  if (!child.to) return false
  return route.path === child.to
}

function onNavChildClick() {
  closeNavbarDropdowns()
}

watch(
  () => route.fullPath,
  () => {
    nextTick(() => closeNavbarDropdowns())
  },
)

onMounted(async () => {
  await nextTick()
  try {
    await ensureTemplateScripts()
    initRdNavbar()
    setTimeout(initRdNavbar, 300)
  } catch (err) {
    console.error('[TBN] RD Navbar', err)
  }
})
</script>

<template>
  <header class="page-header tbn-site-header" :class="{ 'tbn-nav--blend': blendWithHero }">
    <div class="rd-navbar-wrap">
      <nav
        class="rd-navbar rd-navbar_transparent rd-navbar_boxed"
        data-layout="rd-navbar-fixed"
        data-sm-layout="rd-navbar-fixed"
        data-sm-device-layout="rd-navbar-fixed"
        data-md-layout="rd-navbar-fixed"
        data-md-device-layout="rd-navbar-fixed"
        data-lg-device-layout="rd-navbar-fixed"
        data-lg-layout="rd-navbar-static"
        data-xl-device-layout="rd-navbar-static"
        data-xl-layout="rd-navbar-static"
        data-xxl-device-layout="rd-navbar-static"
        data-xxl-layout="rd-navbar-static"
        data-stick-up-clone="false"
        data-sm-stick-up="true"
        data-md-stick-up="true"
        data-lg-stick-up="true"
        data-md-stick-up-offset="115px"
        data-lg-stick-up-offset="35px"
        data-body-class="rd-navbar-absolute"
      >
        <div class="rd-navbar-top-panel">
          <div class="rd-navbar-top-panel__main">
            <div
              class="rd-navbar-top-panel__toggle rd-navbar-fixed__element-1 rd-navbar-static--hidden"
              data-rd-navbar-toggle=".rd-navbar-top-panel__main"
            >
              <span></span>
            </div>
            <div class="rd-navbar-top-panel__content">
              <div class="rd-navbar-top-panel__left">
                <ul class="rd-navbar-items-list">
                  <li>
                    <div class="unit flex-row align-items-center unit-spacing-xs">
                      <div class="unit__left">
                        <span class="icon icon-sm icon-primary linear-icon-map-marker"></span>
                      </div>
                      <div class="unit__body">
                        <p>
                          <a href="#" @click.prevent="onScroll('contacto')">TBN Living · BOLIVIA</a>
                        </p>
                      </div>
                    </div>
                  </li>
                  <li>
                    <div class="unit flex-row align-items-center unit-spacing-xs">
                      <div class="unit__left">
                        <span class="icon icon-sm icon-primary linear-icon-telephone"></span>
                      </div>
                      <div class="unit__body">
                        <ul class="list-semicolon">
                          <li><a href="tel:+59167024326">+591 67024326</a></li>
                          <li><a href="tel:+59167024326">Soporte</a></li>
                        </ul>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              <div class="rd-navbar-top-panel__right">
                <ul class="list-inline-xxs">
                  <li>
                    <a
                      class="icon icon-xxs icon-gray-darker fa fa-facebook"
                      href="https://www.facebook.com/tbnliving/"
                      target="_blank"
                      rel="noopener noreferrer"
                    ></a>
                  </li>
                  <li>
                    <a
                      class="icon icon-xxs icon-gray-darker fa fa-instagram"
                      href="https://www.instagram.com/tbnliving/"
                      target="_blank"
                      rel="noopener noreferrer"
                    ></a>
                  </li>
                  <li>
                    <a class="icon icon-xxs icon-gray-darker fa fa-youtube" href="#" aria-label="YouTube"></a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div class="rd-navbar-inner rd-navbar-search-wrap">
          <div class="rd-navbar-panel rd-navbar-search-lg_collapsable">
            <button
              class="rd-navbar-toggle"
              data-rd-navbar-toggle=".rd-navbar-nav-wrap"
              type="button"
              aria-label="Menú"
            >
              <span></span>
            </button>
            <div class="rd-navbar-brand">
              <RouterLink class="brand-name" to="/">
                <img
                  class="tbn-brand-logo"
                  :src="logoSrc"
                  alt="TBN Living"
                  width="260"
                  height="52"
                />
              </RouterLink>
            </div>
          </div>

          <div class="rd-navbar-nav-wrap rd-navbar-search_not-collapsable">
            <div class="rd-navbar-search_collapsable">
              <ul class="rd-navbar-nav">
                <template v-for="item in navMain">
                  <li
                    v-if="item.auth"
                    :key="`${item.label}-auth`"
                    :class="[
                      'tbn-nav-auth-item',
                      item.auth === 'signup' ? 'tbn-nav-auth-item--register' : '',
                    ]"
                  >
                    <a
                      :href="authHref(item.auth)"
                      :class="{ 'button button-primary tbn-nav-register-link': item.auth === 'signup' }"
                    >
                      {{ item.label }}
                    </a>
                  </li>

                  <li
                    v-else-if="item.children?.length"
                    :key="`${item.label}-menu`"
                    class="rd-navbar--has-dropdown rd-navbar-submenu tbn-nav-dropdown"
                    :class="{ active: isNavActive(item) }"
                  >
                    <a href="#" @click.prevent>{{ item.label }}</a>
                    <ul class="rd-navbar-dropdown">
                      <li v-for="child in item.children" :key="child.label" :class="{ active: isChildActive(child) }">
                        <RouterLink :to="child.to" @click="onNavChildClick">{{ child.label }}</RouterLink>
                      </li>
                    </ul>
                  </li>

                  <li v-else :key="`${item.label}-link`" :class="{ active: isNavActive(item) }">
                    <RouterLink v-if="item.to === '/'" :to="item.to" @click="onNavChildClick">{{ item.label }}</RouterLink>
                    <RouterLink v-else-if="item.to" :to="item.to" @click="onNavChildClick">{{ item.label }}</RouterLink>
                    <a v-else :href="item.to">{{ item.label }}</a>
                  </li>
                </template>

                <li v-if="showCart" class="tbn-nav-mobile-only">
                  <a href="#" @click.prevent="emit('cart-click')">
                    Carrito<span v-if="cartItemCount > 0"> ({{ cartItemCount }})</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div class="tbn-navbar-extra tbn-navbar-extra--desktop">
            <button
              v-if="showCart"
              type="button"
              class="tbn-cart-trigger"
              aria-label="Abrir carrito"
              @click="emit('cart-click')"
            >
              <span class="icon linear-icon-cart"></span>
              <span v-if="cartItemCount > 0" class="tbn-cart-badge">{{ cartItemCount }}</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  </header>
</template>
