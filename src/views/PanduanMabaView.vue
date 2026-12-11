<script setup>
import MabaChecklist from '../components/MabaChecklist.vue'
import LivingCostCalculator from '../components/LivingCostCalculator.vue'
</script>

<template>
  <div class="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
    <div>
      <p class="text-xs font-semibold uppercase tracking-wide text-[#00529B] dark:text-sky-400">
        Persiapan Kuliah di Balikpapan
      </p>
      <h1 class="mt-1 text-3xl font-extrabold text-slate-900 dark:text-slate-100">
        Panduan Mahasiswa Baru & Estimasi Biaya Hidup
      </h1>
      <p class="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Gunakan daftar persiapan berikut untuk membantu proses adaptasi di semester pertama, serta
        simulasikan kebutuhan anggaran bulanan selama berkuliah di Karang Joang.
      </p>
    </div>

    <MabaChecklist />
    <LivingCostCalculator />
  </div>
</template>
