<script setup>
import { ref, computed } from 'vue'
import { UKM_CATEGORIES, UKM_LIST } from '../data/itkData'
import UkmCard from '../components/UkmCard.vue'

const selectedCategory = ref('all')

const filteredUkm = computed(() => {
  if (selectedCategory.value === 'all') return UKM_LIST
  return UKM_LIST.filter((item) => item.category === selectedCategory.value)
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
    <!-- Banner Pengantar -->
    <div
      class="mb-8 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-12"
    >
      <div class="p-6 lg:col-span-7 lg:p-8">
        <p class="text-xs font-semibold uppercase tracking-wide text-[#00529B] dark:text-sky-400">
          Kemahasiswaan ITK
        </p>
        <h1 class="mt-1 text-3xl font-extrabold text-slate-900 dark:text-slate-100">
          UKM, Organisasi & Kegiatan Kampus
        </h1>
        <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Selain kegiatan perkuliahan dan praktikum, mahasiswa ITK dapat mengembangkan minat,
          kepemimpinan, riset kompetisi, olahraga, seni budaya, hingga kewirausahaan melalui
          beragam UKM dan organisasi mahasiswa.
        </p>
      </div>
      <div class="h-56 w-full bg-slate-100 dark:bg-slate-800 lg:col-span-5 lg:h-full">
        <img
          src="/images/kehidupan-kampus.jpg"
          alt="Aktivitas diskusi dan olahraga sore mahasiswa di lingkungan kampus"
          class="h-full w-full object-cover object-top"
        />
      </div>
    </div>

    <!-- Filter Kategori -->
    <div class="mb-6 flex flex-wrap gap-2">
      <button
        v-for="cat in UKM_CATEGORIES"
        :key="cat.id"
        type="button"
        class="rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors"
        :class="
          selectedCategory === cat.id
            ? 'border-[#00529B] bg-[#00529B] text-white dark:border-[#0066C0] dark:bg-[#0066C0]'
            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
        "
        @click="selectedCategory = cat.id"
      >
        {{ cat.label }}
      </button>
    </div>

    <!-- Grid UKM -->
    <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      <UkmCard v-for="item in filteredUkm" :key="item.id" :ukm="item" />
    </div>
  </div>
</template>
