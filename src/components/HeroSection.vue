<script setup>
import { CAMPUS_META } from '../data/itkData'
</script>

<template>
  <section class="border-b border-slate-200 bg-white">
    <div
      class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-14"
    >
      <div class="space-y-5 lg:col-span-6">
        <div
          class="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#00529B]"
        >
          <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
          <span>Karang Joang Km. 15, Balikpapan</span>
        </div>

        <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Panduan Lengkap Kampus {{ CAMPUS_META.name }}
        </h1>

        <p class="text-base leading-relaxed text-slate-600">
          Temukan informasi program studi S1, fasilitas gedung dan laboratorium, kegiatan UKM,
          estimasi biaya hidup di Karang Joang, serta layanan kunjungan kampus dalam satu portal
          yang mudah diakses.
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <RouterLink
            to="/prodi"
            class="inline-flex items-center gap-2 rounded-lg bg-[#00529B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-900"
          >
            <i class="fa-solid fa-graduation-cap" aria-hidden="true"></i>
            <span>Jelajahi 24 Prodi</span>
          </RouterLink>
          <RouterLink
            to="/panduan-maba"
            class="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <i class="fa-solid fa-list-check" aria-hidden="true"></i>
            <span>Panduan Mahasiswa Baru</span>
          </RouterLink>
        </div>
      </div>

      <div class="lg:col-span-6">
        <figure class="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
          <img
            src="/images/kampus-itk-hero.jpg"
            alt="Suasana gedung perkuliahan Institut Teknologi Kalimantan di Karang Joang"
            class="h-64 w-full object-cover sm:h-80"
          />
          <figcaption
            class="flex items-center justify-between bg-slate-50 px-4 py-2.5 text-xs text-slate-600"
          >
            <span>Kawasan Kampus Hijau ITK, Balikpapan Utara</span>
            <span class="font-medium text-slate-500">300 Ha</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
