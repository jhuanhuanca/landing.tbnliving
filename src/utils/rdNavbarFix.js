const LEGACY_JS = {
  core: `${import.meta.env.BASE_URL}assets/js/core.min.js`,
  script: `${import.meta.env.BASE_URL}assets/js/script.js`,
}

let scriptsPromise = null

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing =
      document.querySelector(`script[data-tbn-src="${src}"]`) ||
      document.querySelector(`script[src="${src}"]`)
    if (existing) return resolve()

    const s = document.createElement('script')
    s.src = src
    s.async = false
    s.defer = true
    s.dataset.tbnSrc = src
    s.onload = () => resolve()
    s.onerror = () => {
      s.remove()
      reject(new Error(`No se pudo cargar ${src}`))
    }
    document.body.appendChild(s)
  })
}

/** Carga core.min.js y script.js del template (una sola vez). */
export function ensureTemplateScripts() {
  if (!scriptsPromise) {
    scriptsPromise = loadScript(LEGACY_JS.core).then(() => loadScript(LEGACY_JS.script))
  }
  return scriptsPromise
}

/** Inicializa RD Navbar en el header actual (SPA / remount). */
export function initRdNavbar(selector = '.tbn .rd-navbar') {
  const $ = window.jQuery
  if (!$) return

  const $navbars = $(selector)
  if (!$navbars.length) return

  const aliaces = ['-', '-sm-', '-md-', '-lg-', '-xl-', '-xxl-']
  const values = [0, 576, 768, 992, 1200, 1600]
  const isNoviBuilder = window.xMode

  $navbars.each(function () {
    const $el = $(this)
    if ($el.data('RDNavbar')) return

    const responsiveNavbar = {}
    for (let i = 0; i < values.length; i++) {
      responsiveNavbar[values[i]] = {}
      const prefix = aliaces[i]
      if ($el.attr(`data${prefix}layout`)) {
        responsiveNavbar[values[i]].layout = $el.attr(`data${prefix}layout`)
      }
      if ($el.attr(`data${prefix}device-layout`)) {
        responsiveNavbar[values[i]].deviceLayout = $el.attr(`data${prefix}device-layout`)
      }
      if ($el.attr(`data${prefix}hover-on`)) {
        responsiveNavbar[values[i]].focusOnHover = $el.attr(`data${prefix}hover-on`) === 'true'
      }
      if ($el.attr(`data${prefix}auto-height`)) {
        responsiveNavbar[values[i]].autoHeight = $el.attr(`data${prefix}auto-height`) === 'true'
      }
      if ($el.attr(`data${prefix}stick-up`)) {
        responsiveNavbar[values[i]].stickUp = isNoviBuilder
          ? false
          : $el.attr(`data${prefix}stick-up`) === 'true'
      }
      if ($el.attr(`data${prefix}stick-up-offset`)) {
        responsiveNavbar[values[i]].stickUpOffset = $el.attr(`data${prefix}stick-up-offset`)
      }
    }

    $el.RDNavbar({
      anchorNav: !isNoviBuilder,
      stickUpClone:
        $el.attr('data-stick-up-clone') && !isNoviBuilder
          ? $el.attr('data-stick-up-clone') === 'true'
          : false,
      responsive: responsiveNavbar,
    })

    const bodyClass = $el.attr('data-body-class')
    if (bodyClass) {
      bodyClass.split(/\s+/).forEach((cls) => {
        if (cls) document.body.classList.add(cls)
      })
    }
  })

  $(window).trigger('resize')
}

/** Cierra submenús y panel móvil del navbar (tras navegar en la SPA). */
export function closeNavbarDropdowns(selector = '.tbn-site-header .rd-navbar') {
  document.querySelectorAll(selector).forEach((navbar) => {
    navbar.querySelectorAll('.rd-navbar-nav > li').forEach((li) => {
      li.classList.remove('opened', 'focus')
    })

    navbar.querySelectorAll('.rd-navbar-nav-wrap.active').forEach((wrap) => {
      wrap.classList.remove('active')
    })

    navbar.querySelectorAll('.rd-navbar-panel.active').forEach((panel) => {
      panel.classList.remove('active')
    })
  })

  const $ = window.jQuery
  if ($) {
    $('.tbn-site-header [data-rd-navbar-toggle].active').removeClass('active')
  }
}

/** Desactiva stick-up del plugin RD Navbar (opcional). */
export function disableRdNavbarStickUp() {
  const $ = window.jQuery
  if (!$) return

  $('.tbn .rd-navbar').each(function () {
    const inst = $(this).data('RDNavbar')
    if (!inst?.options) return

    inst.options.stickUp = false
    const resp = inst.options.responsive
    if (!resp) return

    Object.keys(resp).forEach((key) => {
      if (resp[key]) resp[key].stickUp = false
    })
  })
}
