<script setup>
defineProps({
  facility: {
    type: Object,
    required: true
  }
})

defineEmits(['select'])
</script>

<template>
  <article
    class="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
  >
    <div class="relative h-44 w-full bg-slate-100">
      <img
        :src="facility.image"
        :alt="facility.name"
        class="h-full w-full object-cover object-top"
      />
      <span
        class="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-slate-800 shadow-sm"
      >
        {{ facility.categoryLabel }}
      </span>
    </div>

    <div class="flex flex-1 flex-col justify-between p-5">
      <div>
        <div class="mb-2 flex items-center gap-2 text-xs text-slate-500">
          <i :class="facility.icon" class="text-[#00529B]" aria-hidden="true"></i>
          <span>{{ facility.floors }}</span>
          <span>•</span>
          <span>{{ facility.walkFromGateMin === 0 ? 'Titik Gerbang' : `${facility.walkFromGateMin} mnt dari gerbang` }}</span>
        </div>

        <h3 class="text-base font-bold text-slate-900">{{ facility.name }}</h3>

        <p class="mt-2 text-sm leading-relaxed text-slate-600">
          {{ facility.summary }}
        </p>
      </div>

      <div class="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <span class="text-xs text-slate-500">
          <i class="fa-regular fa-clock mr-1" aria-hidden="true"></i>
          {{ facility.hours.split('(')[0].trim() }}
        </span>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00529B] hover:text-blue-900"
          @click="$emit('select', facility)"
        >
          <span>Detail & Tips</span>
          <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </article>
</template>
