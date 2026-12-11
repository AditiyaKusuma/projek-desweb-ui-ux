<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  facility: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close'])
const activeTab = ref('calon')

watch(
  () => props.facility,
  () => {
    activeTab.value = 'calon'
  }
)

function handleKeydown(event) {
  if (event.key === 'Escape' && props.facility) {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

const visitorTabs = [
  { id: 'calon', label: 'Calon Mahasiswa' },
  { id: 'mahasiswa', label: 'Mahasiswa ITK' },
  { id: 'umum', label: 'Pengunjung Umum' }
]
</script>

<template>
  <div
    v-if="facility"
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
    role="dialog"
    aria-modal="true"
    :aria-label="`Detail Fasilitas ${facility.name}`"
    @click.self="$emit('close')"
  >
    <div class="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl">
      <div class="relative h-48 w-full bg-slate-100">
        <img
          :src="facility.image"
          :alt="facility.name"
          class="h-full w-full object-cover object-top"
        />
        <button
          type="button"
          class="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-slate-700 shadow hover:bg-white"
          aria-label="Tutup modal fasilitas"
          @click="$emit('close')"
        >
          <i class="fa-solid fa-xmark text-lg"></i>
        </button>
      </div>

      <div class="space-y-5 p-6 text-sm">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-[#00529B]">
            {{ facility.categoryLabel }} • {{ facility.floors }}
          </p>
          <h2 class="mt-1 text-xl font-bold text-slate-900">{{ facility.name }}</h2>
          <p class="mt-2 leading-relaxed text-slate-600">{{ facility.summary }}</p>
        </div>

        <div class="grid grid-cols-1 gap-3 rounded-lg bg-slate-50 p-4 sm:grid-cols-3">
          <div>
            <p class="text-xs text-slate-500">Jam Operasional</p>
            <p class="mt-0.5 font-semibold text-slate-800">{{ facility.hours }}</p>
          </div>
          <div>
            <p class="text-xs text-slate-500">Jarak dari Gerbang</p>
            <p class="mt-0.5 font-semibold text-slate-800">
              {{ facility.distanceFromGateM === 0 ? '0 m (Gerbang)' : `${facility.distanceFromGateM} m (~${facility.walkFromGateMin} mnt)` }}
            </p>
          </div>
          <div>
            <p class="text-xs text-slate-500">Halte Shuttle</p>
            <p class="mt-0.5 font-semibold text-slate-800">
              {{ facility.shuttleStop ? 'Tersedia Halte' : 'Akses Jalan Kaki' }}
            </p>
          </div>
        </div>

        <div>
          <h3 class="font-semibold text-slate-900">Fasilitas yang Tersedia</h3>
          <ul class="mt-2 space-y-1.5">
            <li
              v-for="item in facility.facilities"
              :key="item"
              class="flex items-start gap-2 text-slate-700"
            >
              <i class="fa-solid fa-circle-check mt-1 text-xs text-[#00529B]" aria-hidden="true"></i>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <div class="rounded-lg border border-slate-200 p-4">
          <p class="mb-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Tips Kunjungan Berdasarkan Kategori
          </p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="tab in visitorTabs"
              :key="tab.id"
              type="button"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
              :class="
                activeTab === tab.id
                  ? 'bg-[#00529B] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              "
              @click="activeTab = tab.id"
            >
              {{ tab.label }}
            </button>
          </div>
          <p class="mt-3 leading-relaxed text-slate-700">
            {{ facility.tips[activeTab] }}
          </p>
        </div>
      </div>

      <div class="flex justify-end border-t border-slate-200 bg-slate-50 px-6 py-3.5">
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
