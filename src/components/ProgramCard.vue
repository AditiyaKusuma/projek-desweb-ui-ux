<script setup>
defineProps({
  program: {
    type: Object,
    required: true
  }
})

defineEmits(['select'])

function badgeClass(code) {
  if (code === 'FSTI')
    return 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70'
  if (code === 'FRTI')
    return 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70'
  return 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70'
}
</script>

<template>
  <article
    class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
  >
    <div>
      <div class="mb-3 flex items-center justify-between gap-2">
        <span
          class="inline-block rounded-md border px-2.5 py-0.5 text-xs font-semibold"
          :class="badgeClass(program.facultyCode)"
        >
          {{ program.facultyCode }}
        </span>
        <span class="text-xs text-slate-500 dark:text-slate-400">
          <i class="fa-solid fa-building mr-1" aria-hidden="true"></i>
          {{ program.building }}
        </span>
      </div>

      <h3 class="text-base font-bold text-slate-900 dark:text-slate-100">
        {{ program.name }}
      </h3>

      <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {{ program.summary }}
      </p>
    </div>

    <div
      class="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800"
    >
      <span class="text-xs text-slate-500 dark:text-slate-400">Jenjang S1</span>
      <button
        type="button"
        class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00529B] hover:text-blue-900 dark:text-sky-400 dark:hover:text-sky-300"
        @click="$emit('select', program)"
      >
        <span>Lihat Detail</span>
        <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
      </button>
    </div>
  </article>
</template>
