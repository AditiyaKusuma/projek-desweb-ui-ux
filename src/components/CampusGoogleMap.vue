<script setup>
import { ref, computed } from 'vue'
import { CAMPUS_META } from '../data/itkData'

const mapType = ref('roadmap') // 'roadmap' | 'satellite'

const embedUrl = computed(() => {
  const query = encodeURIComponent(CAMPUS_META.mapsEmbedQuery)
  const typeParam = mapType.value === 'satellite' ? 'k' : ''
  return `https://maps.google.com/maps?q=${query}&t=${typeParam}&z=16&ie=UTF8&iwloc=&output=embed`
})
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-8 sm:px-6" aria-label="Peta Lokasi Kampus ITK">
    <div class="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-slate-100">Lokasi Kampus ITK</h2>
        <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Kawasan Kampus Institut Teknologi Kalimantan di Jl. Soekarno-Hatta Km. 15, Karang Joang,
          Balikpapan Utara.
        </p>
      </div>
      <a
        :href="CAMPUS_META.mapsUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00529B] hover:text-blue-900 dark:text-sky-400 dark:hover:text-sky-300"
      >
        <span>Buka di Google Maps</span>
        <i class="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i>
      </a>
    </div>

    <div
      class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <!-- Header Peta & Pilihan Tampilan -->
      <div
        class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-5"
      >
        <div class="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
          <i class="fa-solid fa-location-dot text-[#00529B] dark:text-sky-400" aria-hidden="true"></i>
          <span>Karang Joang Km. 15, Balikpapan Utara</span>
        </div>

        <div
          class="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs dark:border-slate-700 dark:bg-slate-800"
          role="group"
          aria-label="Mode tampilan peta"
        >
          <button
            type="button"
            class="rounded-md px-3 py-1 font-semibold transition-colors"
            :class="
              mapType === 'roadmap'
                ? 'bg-[#00529B] text-white dark:bg-[#0066C0]'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            "
            @click="mapType = 'roadmap'"
          >
            Peta
          </button>
          <button
            type="button"
            class="rounded-md px-3 py-1 font-semibold transition-colors"
            :class="
              mapType === 'satellite'
                ? 'bg-[#00529B] text-white dark:bg-[#0066C0]'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            "
            @click="mapType = 'satellite'"
          >
            Satelit
          </button>
        </div>
      </div>

      <!-- Iframe Google Maps Natural -->
      <div class="relative h-72 w-full bg-slate-100 dark:bg-slate-800 sm:h-96">
        <iframe
          :src="embedUrl"
          title="Peta Lokasi Institut Teknologi Kalimantan di Google Maps"
          class="h-full w-full border-0"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
      </div>

      <!-- Strip Informasi Akses Ringkas -->
      <div
        class="flex flex-col justify-between gap-2 bg-slate-50 px-4 py-3 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300 sm:flex-row sm:items-center sm:px-5"
      >
        <p class="flex items-center gap-2">
          <i class="fa-solid fa-clock text-[#00529B] dark:text-sky-400" aria-hidden="true"></i>
          <span>Layanan ULT: {{ CAMPUS_META.serviceHours }}</span>
        </p>
        <p class="flex items-center gap-2">
          <i class="fa-solid fa-route text-[#00529B] dark:text-sky-400" aria-hidden="true"></i>
          <span>±25 menit dari Pusat Kota Balikpapan via Jl. Soekarno-Hatta</span>
        </p>
      </div>
    </div>
  </section>
</template>
