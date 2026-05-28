import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import ProductosView from '../views/ProductosView.vue'
import CuidadoPersonalView from '../views/productos/CuidadoPersonalView.vue'
import SuplementosView from '../views/productos/SuplementosView.vue'
import HistoriaView from '../views/descubre/HistoriaView.vue'
import EventosVirtualesView from '../views/descubre/EventosVirtualesView.vue'
import EventosVivoView from '../views/descubre/EventosVivoView.vue'
import BienestarView from '../views/descubre/BienestarView.vue'
import PlanView from '../views/descubre/PlanView.vue'
import PaquetesView from '../views/descubre/PaquetesView.vue'
import ContactoView from '../views/descubre/ContactoView.vue'
import CrearNegocioView from '../views/afiliate/CrearNegocioView.vue'
import JovenesEmprendedoresView from '../views/afiliate/JovenesEmprendedoresView.vue'
import TestimoniosView from '../views/afiliate/TestimoniosView.vue'

export const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/productos', name: 'productos', component: ProductosView },
    { path: '/productos/cuidado-personal', name: 'productos-cuidado', component: CuidadoPersonalView },
    { path: '/productos/suplementos', name: 'productos-suplementos', component: SuplementosView },
    { path: '/descubre/historia', name: 'descubre-historia', component: HistoriaView },
    { path: '/descubre/eventos-virtuales', name: 'descubre-eventos-virtuales', component: EventosVirtualesView },
    { path: '/descubre/eventos-vivo', name: 'descubre-eventos-vivo', component: EventosVivoView },
    { path: '/descubre/bienestar', name: 'descubre-bienestar', component: BienestarView },
    { path: '/descubre/plan', name: 'descubre-plan', component: PlanView },
    { path: '/descubre/paquetes', name: 'descubre-paquetes', component: PaquetesView },
    { path: '/descubre/contacto', name: 'descubre-contacto', component: ContactoView },
    { path: '/afiliate/crear-negocio', name: 'afiliate-crear-negocio', component: CrearNegocioView },
    { path: '/afiliate/jovenes-emprendedores', name: 'afiliate-jovenes', component: JovenesEmprendedoresView },
    { path: '/afiliate/testimonios', name: 'afiliate-testimonios', component: TestimoniosView },
  ],
})
