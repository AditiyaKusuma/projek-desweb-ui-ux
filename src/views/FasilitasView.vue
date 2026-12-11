<script setup>
import { ref, computed } from 'vue'
import { BUILDING_CATEGORIES, CAMPUS_BUILDINGS } from '../data/itkData'
import FacilityCard from '../components/FacilityCard.vue'
import FacilityDetailModal from '../components/FacilityDetailModal.vue'

const selectedCategory = ref('all')
const activeFacility = ref(null)

const filteredFacilities = computed(() => {
  if (selectedCategory.value === 'all') return CAMPUS_BUILDINGS
  return CAMPUS_BUILDINGS.filter((item) => item.category === selectedCategory.value)
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
    <div class="mb-8">
      <p class="text-xs font-semibold uppercase tracking-wide text-[#00529B] dark:text-sky-400">
        Sarana & Prasarana
      </p>
      <h1 class="mt-1 text-3xl font-extrabold text-slate-900 dark:text-slate-100">
        Fasilitas & Gedung Kampus
      </h1>
      <p class="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Kenali lokasi gedung perkuliahan, laboratorium terpadu, masjid, kantin, hingga asrama
        mahasiswa di kawasan 300 Ha ITK Karang Joang. Klik kartu untuk melihat rincian dan tips
        kunjungan.
      </p>
    </div>

    <!-- Filter Kategori -->
    <div class="mb-6 flex flex-wrap gap-2">
      <button
        v-for="cat in BUILDING_CATEGORIES"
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

    <!-- Grid Fasilitas -->
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <FacilityCard
        v-for="item in filteredFacilities"
        :key="item.id"
        :facility="item"
        @select="activeFacility = $event"
      />
    </div>

    <FacilityDetailModal :facility="activeFacility" @close="activeFacility = null" />
  </div>
</template>
