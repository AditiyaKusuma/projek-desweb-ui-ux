<script setup>
import { onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  program: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close'])

function handleKeydown(event) {
  if (event.key === 'Escape' && props.program) {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div
    v-if="program"
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
    role="dialog"
    aria-modal="true"
    :aria-label="`Detail Program Studi ${program.name}`"
    @click.self="$emit('close')"
  >
    <div class="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
      <div class="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-[#00529B]">
            {{ program.facultyCode }} — {{ program.facultyName }}
          </p>
          <h2 class="mt-1 text-xl font-bold text-slate-900">S1 {{ program.name }}</h2>
        </div>
        <button
          type="button"
          class="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          aria-label="Tutup modal"
          @click="$emit('close')"
        >
          <i class="fa-solid fa-xmark text-lg"></i>
        </button>
      </div>

      <div class="space-y-5 px-6 py-5 text-sm">
        <div class="flex items-center gap-2 text-slate-600">
          <i class="fa-solid fa-location-dot text-[#00529B]" aria-hidden="true"></i>
          <span>Lokasi utama perkuliahan: <strong class="text-slate-800">{{ program.building }}</strong></span>
        </div>

        <div>
          <h3 class="font-semibold text-slate-900">Ringkasan Bidang Studi</h3>
          <p class="mt-1 leading-relaxed text-slate-600">{{ program.summary }}</p>
        </div>

        <div>
          <h3 class="font-semibold text-slate-900">Prospek Karier Lulusan</h3>
          <ul class="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <li
              v-for="career in program.careers"
              :key="career"
              class="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-slate-700"
            >
              <i class="fa-solid fa-check text-xs text-emerald-600" aria-hidden="true"></i>
              <span>{{ career }}</span>
            </li>
          </ul>
        </div>

        <div class="rounded-lg border border-blue-100 bg-blue-50/70 p-4">
          <h3 class="flex items-center gap-2 font-semibold text-[#00529B]">
            <i class="fa-solid fa-compass" aria-hidden="true"></i>
            <span>Relevansi dengan Kalimantan & IKN</span>
          </h3>
          <p class="mt-1 leading-relaxed text-slate-700">{{ program.iknRelevance }}</p>
        </div>
      </div>

      <div class="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-3.5">
        <RouterLink
          to="/kontak"
          class="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          @click="$emit('close')"
        >
          Tanya Prodi Ini
        </RouterLink>
        <button
          type="button"
          class="rounded-lg bg-[#00529B] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900"
          @click="$emit('close')"
        >
          Tutup
        </button>
      </div>
    </div>
  </div>
</template>
