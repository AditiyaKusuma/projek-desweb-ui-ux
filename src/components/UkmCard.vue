<script setup>
defineProps({
  ukm: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article
    class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors dark:border-slate-800 dark:bg-slate-900"
  >
    <div>
      <div class="mb-3 flex items-start justify-between gap-3">
        <div
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#00529B] dark:bg-sky-950/60 dark:text-sky-400"
        >
          <i :class="ukm.icon" class="text-lg" aria-hidden="true"></i>
        </div>
        <span
          class="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          {{ ukm.category }}
        </span>
      </div>

      <h3 class="text-base font-bold text-slate-900 dark:text-slate-100">{{ ukm.name }}</h3>
      <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {{ ukm.summary }}
      </p>

      <div class="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
        <p class="flex items-center gap-2">
          <i
            class="fa-solid fa-users w-4 text-center text-slate-400 dark:text-slate-500"
            aria-hidden="true"
          ></i>
          <span>{{ ukm.members }}</span>
        </p>
        <p class="flex items-center gap-2">
          <i
            class="fa-regular fa-calendar w-4 text-center text-slate-400 dark:text-slate-500"
            aria-hidden="true"
          ></i>
          <span>{{ ukm.schedule }}</span>
        </p>
        <p class="flex items-center gap-2">
          <i
            class="fa-solid fa-location-dot w-4 text-center text-slate-400 dark:text-slate-500"
            aria-hidden="true"
          ></i>
          <span>{{ ukm.location }}</span>
        </p>
      </div>
    </div>

    <div class="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
      <span
        v-for="skill in ukm.skills"
        :key="skill"
        class="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
      >
        {{ skill }}
      </span>
    </div>
  </article>
</template>
