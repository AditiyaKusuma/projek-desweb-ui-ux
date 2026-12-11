import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import ProdiView from '../views/ProdiView.vue'
import FasilitasView from '../views/FasilitasView.vue'
import UkmView from '../views/UkmView.vue'
import PanduanMabaView from '../views/PanduanMabaView.vue'
import KontakView from '../views/KontakView.vue'

const routes = [
  {
    path: '/',
    name: 'beranda',
    component: HomeView,
    meta: { title: 'Beranda — Panduan Kampus ITK' }
  },
  {
    path: '/prodi',
    name: 'prodi',
    component: ProdiView,
    meta: { title: 'Fakultas & Program Studi — Panduan Kampus ITK' }
  },
  {
    path: '/fasilitas',
    name: 'fasilitas',
    component: FasilitasView,
    meta: { title: 'Fasilitas & Gedung — Panduan Kampus ITK' }
  },
  {
    path: '/ukm',
    name: 'ukm',
    component: UkmView,
    meta: { title: 'UKM & Organisasi — Panduan Kampus ITK' }
  },
  {
    path: '/panduan-maba',
    name: 'panduan-maba',
    component: PanduanMabaView,
    meta: { title: 'Panduan Maba & Biaya Hidup — Panduan Kampus ITK' }
  },
  {
    path: '/kontak',
    name: 'kontak',
    component: KontakView,
    meta: { title: 'Kontak & Kunjungan — Panduan Kampus ITK' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
