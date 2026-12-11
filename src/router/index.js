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
    meta: { title: 'Beranda — Campus Guide ITK' }
  },
  {
    path: '/prodi',
    name: 'prodi',
    component: ProdiView,
    meta: { title: 'Fakultas & Program Studi — Campus Guide ITK' }
  },
  {
    path: '/fasilitas',
    name: 'fasilitas',
    component: FasilitasView,
    meta: { title: 'Fasilitas & Gedung — Campus Guide ITK' }
  },
  {
    path: '/ukm',
    name: 'ukm',
    component: UkmView,
    meta: { title: 'UKM & Organisasi — Campus Guide ITK' }
  },
  {
    path: '/panduan-maba',
    name: 'panduan-maba',
    component: PanduanMabaView,
    meta: { title: 'Panduan Maba & Biaya Hidup — Campus Guide ITK' }
  },
  {
    path: '/kontak',
    name: 'kontak',
    component: KontakView,
    meta: { title: 'Kontak & Kunjungan — Campus Guide ITK' }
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
