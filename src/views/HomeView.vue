<script setup>
import { ref } from 'vue'
import { CAMPUS_META, FACULTIES, CAMPUS_BUILDINGS } from '../data/itkData'
import HeroSection from '../components/HeroSection.vue'
import StatStrip from '../components/StatStrip.vue'
import FacilityCard from '../components/FacilityCard.vue'
import FacilityDetailModal from '../components/FacilityDetailModal.vue'
import CampusGoogleMap from '../components/CampusGoogleMap.vue'

const featuredFacilities = CAMPUS_BUILDINGS.slice(0, 3)
const selectedFacility = ref(null)
</script>

<template>
  <div>
    <HeroSection />
    <StatStrip />

    <!-- Ringkasan 3 Fakultas -->
    <section class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div class="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 dark:text-slate-100">Tiga Fakultas di ITK</h2>
          <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Menyelenggarakan {{ CAMPUS_META.programsCount }} program studi jenjang S1 di bidang
            sains, rekayasa, dan pembangunan berkelanjutan.
          </p>
        </div>
        <RouterLink
          to="/prodi"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00529B] hover:text-blue-900 dark:text-sky-400 dark:hover:text-sky-300"
        >
          <span>Lihat semua program studi</span>
          <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <article
          v-for="faculty in FACULTIES"
          :key="faculty.id"
          class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors dark:border-slate-800 dark:bg-slate-900"
        >
          <div>
            <div class="mb-4 flex items-center justify-between">
              <span
                class="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#00529B] dark:bg-sky-950/60 dark:text-sky-400"
              >
                <i :class="faculty.icon" class="text-lg" aria-hidden="true"></i>
              </span>
              <span
                class="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {{ faculty.programs.length }} Prodi
              </span>
            </div>
            <p class="text-xs font-semibold uppercase tracking-wide text-[#00529B] dark:text-sky-400">
              {{ faculty.code }}
            </p>
            <h3 class="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {{ faculty.name }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {{ faculty.description }}
            </p>
          </div>

          <div class="mt-5 border-t border-slate-100 pt-3 dark:border-slate-800">
            <RouterLink
              :to="{ path: '/prodi', query: { fakultas: faculty.id } }"
              class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00529B] hover:text-blue-900 dark:text-sky-400 dark:hover:text-sky-300"
            >
              <span>Daftar Prodi {{ faculty.code }}</span>
              <i class="fa-solid fa-angle-right text-xs" aria-hidden="true"></i>
            </RouterLink>
          </div>
        </article>
      </div>
    </section>

    <!-- Fasilitas Utama -->
    <section class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div class="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Fasilitas & Gedung Utama
          </h2>
          <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Lingkungan perkuliahan, laboratorium praktikum, dan layanan terpadu dalam satu kawasan.
          </p>
        </div>
        <RouterLink
          to="/fasilitas"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00529B] hover:text-blue-900 dark:text-sky-400 dark:hover:text-sky-300"
        >
          <span>Lihat semua fasilitas</span>
          <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <FacilityCard
          v-for="item in featuredFacilities"
          :key="item.id"
          :facility="item"
          @select="selectedFacility = $event"
        />
      </div>
    </section>

    <!-- Google Maps Lokasi Kampus -->
    <CampusGoogleMap />

    <!-- Akses Cepat -->
    <section class="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6">
      <div
        class="flex flex-col justify-between gap-6 rounded-xl border border-blue-200 bg-blue-50/70 p-6 transition-colors dark:border-sky-900/70 dark:bg-sky-950/35 md:flex-row md:items-center md:p-8"
      >
        <div class="max-w-2xl">
          <h2 class="text-xl font-bold text-slate-900 dark:text-slate-100">
            Ingin Menyiapkan Studi atau Berkunjung ke Kampus ITK?
          </h2>
          <p class="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Cek estimasi biaya hidup bulanan di Karang Joang, pantau checklist persiapan mahasiswa
            baru, atau kirimkan pertanyaan langsung ke layanan informasi kampus.
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <RouterLink
            to="/panduan-maba"
            class="inline-flex items-center gap-2 rounded-lg bg-[#00529B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-900 dark:bg-[#0066C0] dark:hover:bg-[#00529B]"
          >
            <i class="fa-solid fa-calculator" aria-hidden="true"></i>
            <span>Estimasi Biaya Hidup</span>
          </RouterLink>
          <RouterLink
            to="/kontak"
            class="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            <i class="fa-solid fa-envelope" aria-hidden="true"></i>
            <span>Hubungi Kami</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <FacilityDetailModal :facility="selectedFacility" @close="selectedFacility = null" />
  </div>
</template>
