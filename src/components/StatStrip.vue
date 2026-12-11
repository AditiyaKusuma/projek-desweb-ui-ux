<script setup>
import { CAMPUS_STATS } from '../data/itkData'
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-8 sm:px-6" aria-label="Ringkasan Data Kampus">
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="item in CAMPUS_STATS"
        :key="item.label"
        class="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5"
      >
        <div
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#00529B]"
        >
          <i :class="item.icon" class="text-lg" aria-hidden="true"></i>
        </div>
        <div>
          <p class="text-2xl font-extrabold text-slate-900">{{ item.value }}</p>
          <p class="text-sm font-semibold text-slate-700">{{ item.label }}</p>
          <p class="mt-0.5 text-xs text-slate-500">{{ item.note }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
