<script setup>
import { ref } from 'vue'
import { FAQ_ITEMS } from '../data/itkData'

const openId = ref(FAQ_ITEMS[0].id)

function toggle(id) {
  openId.value = openId.value === id ? '' : id
}
</script>

<template>
  <section class="rounded-xl border border-slate-200 bg-white p-6">
    <h2 class="text-xl font-bold text-slate-900">Pertanyaan yang Sering Diajukan (FAQ)</h2>
    <p class="mt-1 text-sm text-slate-600">
      Informasi singkat mengenai lokasi, program studi, asrama, dan kunjungan kampus ITK.
    </p>

    <div class="mt-5 divide-y divide-slate-200 border-t border-slate-200">
      <div v-for="item in FAQ_ITEMS" :key="item.id" class="py-3.5">
        <button
          type="button"
          class="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-slate-900 hover:text-[#00529B]"
          :aria-expanded="openId === item.id"
          @click="toggle(item.id)"
        >
          <span>{{ item.question }}</span>
          <i
            class="fa-solid fa-chevron-down shrink-0 text-xs text-slate-400 transition-transform"
            :class="{ 'rotate-180 text-[#00529B]': openId === item.id }"
            aria-hidden="true"
          ></i>
        </button>
        <p v-if="openId === item.id" class="mt-2.5 text-sm leading-relaxed text-slate-600">
          {{ item.answer }}
        </p>
      </div>
    </div>
  </section>
</template>
