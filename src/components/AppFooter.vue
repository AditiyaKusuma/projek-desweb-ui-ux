<script setup>
import { CAMPUS_META, NAV_LINKS } from '../data/itkData'
</script>

<template>
  <footer
    class="mt-auto border-t border-slate-200 bg-white transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900"
  >
    <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
        <!-- Identitas Kampus -->
        <div class="space-y-3">
          <div class="flex items-center gap-2.5">
            <img
              src="/logo.svg"
              alt="Logo Campus Guide ITK"
              class="h-9 w-9 shrink-0 rounded-lg shadow-sm"
            />
            <div>
              <p class="font-bold text-slate-900 dark:text-slate-100">Campus Guide ITK</p>
              <p class="text-xs text-slate-500 dark:text-slate-400">
                {{ CAMPUS_META.name }} • Balikpapan
              </p>
            </div>
          </div>
          <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {{ CAMPUS_META.tagline }}
          </p>
        </div>

        <!-- Tautan Halaman -->
        <div>
          <h3
            class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-slate-100"
          >
            Menu Halaman
          </h3>
          <ul class="grid grid-cols-2 gap-2 text-sm">
            <li v-for="item in NAV_LINKS" :key="item.to">
              <RouterLink
                :to="item.to"
                class="inline-flex items-center gap-2 text-slate-600 transition-colors hover:text-[#00529B] dark:text-slate-300 dark:hover:text-sky-400"
              >
                <i
                  class="fa-solid fa-angle-right text-xs text-slate-400 dark:text-slate-500"
                  aria-hidden="true"
                ></i>
                <span>{{ item.label }}</span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Alamat & Layanan -->
        <div class="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
          <h3
            class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-slate-100"
          >
            Lokasi & Layanan ULT
          </h3>
          <p class="flex items-start gap-2.5">
            <i
              class="fa-solid fa-location-dot mt-1 text-[#00529B] dark:text-sky-400"
              aria-hidden="true"
            ></i>
            <span>{{ CAMPUS_META.address }}</span>
          </p>
          <p class="flex items-center gap-2.5">
            <i class="fa-solid fa-clock text-[#00529B] dark:text-sky-400" aria-hidden="true"></i>
            <span>{{ CAMPUS_META.serviceHours }}</span>
          </p>
          <p class="flex items-center gap-2.5">
            <i
              class="fa-solid fa-envelope text-[#00529B] dark:text-sky-400"
              aria-hidden="true"
            ></i>
            <span>{{ CAMPUS_META.email }} • {{ CAMPUS_META.phone }}</span>
          </p>
        </div>
      </div>

      <div
        class="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row"
      >
        <p>© {{ new Date().getFullYear() }} Campus Guide ITK — Institut Teknologi Kalimantan.</p>
      </div>
    </div>
  </footer>
</template>
