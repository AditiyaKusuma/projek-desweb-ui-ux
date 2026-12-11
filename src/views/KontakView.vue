<script setup>
import { CAMPUS_META } from '../data/itkData'
import ContactForm from '../components/ContactForm.vue'
import FaqAccordion from '../components/FaqAccordion.vue'
</script>

<template>
  <div class="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
    <div>
      <p class="text-xs font-semibold uppercase tracking-wide text-[#00529B] dark:text-sky-400">
        Layanan Informasi
      </p>
      <h1 class="mt-1 text-3xl font-extrabold text-slate-900 dark:text-slate-100">
        Kontak & Kunjungan Kampus
      </h1>
      <p class="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Hubungi Unit Layanan Terpadu (ULT) ITK atau ajukan jadwal kunjungan rombongan sekolah,
        calon mahasiswa, dan orang tua melalui formulir di bawah ini.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <!-- Form Kontak -->
      <div class="lg:col-span-8">
        <ContactForm />
      </div>

      <!-- Informasi Alamat & ULT -->
      <aside class="space-y-5 lg:col-span-4">
        <div
          class="overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors dark:border-slate-800 dark:bg-slate-900"
        >
          <img
            src="/images/lab-terpadu.jpg"
            alt="Kegiatan praktikum mahasiswa di Laboratorium Terpadu ITK"
            class="h-44 w-full object-cover"
          />
          <div class="space-y-3 p-5 text-sm">
            <h2 class="text-base font-bold text-slate-900 dark:text-slate-100">
              Unit Layanan Terpadu (ULT)
            </h2>
            <p class="flex items-start gap-2.5 text-slate-600 dark:text-slate-300">
              <i
                class="fa-solid fa-location-dot mt-1 text-[#00529B] dark:text-sky-400"
                aria-hidden="true"
              ></i>
              <span>{{ CAMPUS_META.address }}</span>
            </p>
            <p class="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
              <i class="fa-solid fa-clock text-[#00529B] dark:text-sky-400" aria-hidden="true"></i>
              <span>{{ CAMPUS_META.serviceHours }}</span>
            </p>
            <p class="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
              <i class="fa-solid fa-phone text-[#00529B] dark:text-sky-400" aria-hidden="true"></i>
              <span>{{ CAMPUS_META.phone }}</span>
            </p>
            <p class="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
              <i
                class="fa-solid fa-envelope text-[#00529B] dark:text-sky-400"
                aria-hidden="true"
              ></i>
              <span>{{ CAMPUS_META.email }}</span>
            </p>
          </div>
        </div>

        <div
          class="rounded-xl border border-slate-200 bg-white p-5 text-sm transition-colors dark:border-slate-800 dark:bg-slate-900"
        >
          <h3 class="font-bold text-slate-900 dark:text-slate-100">Tips Datang ke Kampus</h3>
          <ul class="mt-2.5 space-y-2 text-slate-600 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <i
                class="fa-solid fa-check mt-1 text-xs text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              ></i>
              <span>Waktu kunjungan paling nyaman: 08.30–10.30 atau 13.30–15.30 WITA.</span>
            </li>
            <li class="flex items-start gap-2">
              <i
                class="fa-solid fa-check mt-1 text-xs text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              ></i>
              <span>Lapor di pos keamanan Gerbang Km. 15 lalu arahkan kendaraan ke Gedung A.</span>
            </li>
            <li class="flex items-start gap-2">
              <i
                class="fa-solid fa-check mt-1 text-xs text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              ></i>
              <span>Kenakan pakaian rapi dan sepatu tertutup bila berkunjung ke area lab.</span>
            </li>
          </ul>
        </div>
      </aside>
    </div>

    <FaqAccordion />
  </div>
</template>
