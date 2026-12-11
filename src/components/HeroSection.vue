<script setup>
import { CAMPUS_META } from '../data/itkData'
</script>

<template>
  <section
    class="border-b border-slate-200 bg-white transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900"
  >
    <div
      class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-14"
    >
      <div class="space-y-5 lg:col-span-6">
        <div
          class="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#00529B] dark:border-sky-800/70 dark:bg-sky-950/60 dark:text-sky-300"
        >
          <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
          <span>Karang Joang Km. 15, Balikpapan</span>
        </div>

        <h1
          class="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl"
        >
          Panduan Lengkap Kampus {{ CAMPUS_META.name }}
        </h1>

        <p class="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Temukan informasi program studi S1, fasilitas gedung dan laboratorium, kegiatan UKM,
          estimasi biaya hidup di Karang Joang, serta layanan kunjungan kampus dalam satu portal
          yang mudah diakses.
        </p>

        <div
          class="grid grid-cols-2 items-stretch gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
        >
          <RouterLink
            to="/prodi"
            class="inline-flex items-center justify-center gap-1.5 rounded-lg border border-transparent bg-[#00529B] px-3 py-2.5 text-center text-xs font-semibold leading-snug text-white transition-colors hover:bg-blue-900 dark:bg-[#0066C0] dark:hover:bg-[#00529B] sm:gap-2 sm:px-5 sm:text-sm"
          >
            <i class="fa-solid fa-graduation-cap shrink-0" aria-hidden="true"></i>
            <span>Jelajahi {{ CAMPUS_META.programsCount }} Prodi</span>
          </RouterLink>
          <RouterLink
            to="/panduan-maba"
            class="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-center text-xs font-semibold leading-snug text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 sm:gap-2 sm:px-5 sm:text-sm"
          >
            <i class="fa-solid fa-list-check shrink-0" aria-hidden="true"></i>
            <span>Panduan Mahasiswa Baru</span>
          </RouterLink>
        </div>
      </div>

      <div class="lg:col-span-6">
        <figure
          class="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm dark:border-slate-800 dark:bg-slate-800"
        >
          <img
            src="/images/kampus-itk-hero.jpg"
            alt="Suasana gedung perkuliahan Institut Teknologi Kalimantan di Karang Joang"
            class="h-64 w-full object-cover sm:h-80"
          />
          <figcaption
            class="flex items-center justify-between bg-slate-50 px-4 py-2.5 text-xs text-slate-600 dark:bg-slate-800/80 dark:text-slate-300"
          >
            <span>Kawasan Kampus Hijau ITK, Balikpapan Utara</span>
            <span class="font-medium text-slate-500 dark:text-slate-400">300 Ha</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
