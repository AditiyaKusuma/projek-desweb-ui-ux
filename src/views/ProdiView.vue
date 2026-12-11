<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { FACULTIES, ALL_PROGRAMS } from '../data/itkData'
import ProgramCard from '../components/ProgramCard.vue'
import ProgramDetailModal from '../components/ProgramDetailModal.vue'

const route = useRoute()
const selectedFaculty = ref('all')
const searchQuery = ref('')
const activeProgram = ref(null)

watch(
  () => route.query.fakultas,
  (val) => {
    if (val && FACULTIES.some((f) => f.id === val)) {
      selectedFaculty.value = String(val)
    }
  },
  { immediate: true }
)

const filteredPrograms = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase()
  return ALL_PROGRAMS.filter((prog) => {
    const matchFaculty =
      selectedFaculty.value === 'all' || prog.facultyId === selectedFaculty.value
    const matchKeyword =
      !keyword ||
      prog.name.toLowerCase().includes(keyword) ||
      prog.summary.toLowerCase().includes(keyword) ||
      prog.facultyCode.toLowerCase().includes(keyword)
    return matchFaculty && matchKeyword
  })
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
    <!-- Header Halaman -->
    <div class="mb-8">
      <p class="text-xs font-semibold uppercase tracking-wide text-[#00529B] dark:text-sky-400">
        Akademik ITK
      </p>
      <h1 class="mt-1 text-3xl font-extrabold text-slate-900 dark:text-slate-100">
        Fakultas & Program Studi S1
      </h1>
      <p class="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Pilih fakultas atau cari nama program studi untuk melihat ringkasan bidang ilmu, lokasi
        gedung perkuliahan, serta prospek karier lulusannya.
      </p>
    </div>

    <!-- Filter & Pencarian -->
    <div
      class="mb-6 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center"
    >
      <div class="flex flex-wrap gap-2">
        <button
          type="button"
          class="rounded-lg px-3.5 py-2 text-sm font-medium transition-colors"
          :class="
            selectedFaculty === 'all'
              ? 'bg-[#00529B] text-white dark:bg-[#0066C0]'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          "
          @click="selectedFaculty = 'all'"
        >
          Semua ({{ ALL_PROGRAMS.length }})
        </button>
        <button
          v-for="fac in FACULTIES"
          :key="fac.id"
          type="button"
          class="rounded-lg px-3.5 py-2 text-sm font-medium transition-colors"
          :class="
            selectedFaculty === fac.id
              ? 'bg-[#00529B] text-white dark:bg-[#0066C0]'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          "
          @click="selectedFaculty = fac.id"
        >
          {{ fac.code }} ({{ fac.programs.length }})
        </button>
      </div>

      <div class="relative w-full md:w-72">
        <i
          class="fa-solid fa-magnifying-glass pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 dark:text-slate-500"
          aria-hidden="true"
        ></i>
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Cari nama prodi..."
          class="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#00529B] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-500"
        />
      </div>
    </div>

    <!-- Daftar Prodi -->
    <div
      v-if="filteredPrograms.length > 0"
      class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      <ProgramCard
        v-for="prog in filteredPrograms"
        :key="prog.id"
        :program="prog"
        @select="activeProgram = $event"
      />
    </div>

    <div
      v-else
      class="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
    >
      <i
        class="fa-regular fa-folder-open mb-2 text-2xl text-slate-400 dark:text-slate-500"
        aria-hidden="true"
      ></i>
      <p>Program studi dengan kata kunci "{{ searchQuery }}" tidak ditemukan.</p>
    </div>

    <ProgramDetailModal :program="activeProgram" @close="activeProgram = null" />
  </div>
</template>
