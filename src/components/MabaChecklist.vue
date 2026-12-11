<script setup>
import { ref, computed, onMounted } from 'vue'
import { ADAPTATION_STAGES } from '../data/itkData'

const STORAGE_KEY = 'itk_maba_checklist_v2'

const activeStageId = ref(ADAPTATION_STAGES[0].id)
const completedIds = ref([])

const allTasks = ADAPTATION_STAGES.flatMap((stage) => stage.tasks)

const activeStage = computed(
  () => ADAPTATION_STAGES.find((s) => s.id === activeStageId.value) || ADAPTATION_STAGES[0]
)

const progressPercent = computed(() => {
  if (!allTasks.length) return 0
  return Math.round((completedIds.value.length / allTasks.length) * 100)
})

function saveChecklist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds.value))
  } catch {
    // ignore storage errors
  }
}

function toggleTask(taskId) {
  if (completedIds.value.includes(taskId)) {
    completedIds.value = completedIds.value.filter((id) => id !== taskId)
  } else {
    completedIds.value = [...completedIds.value, taskId]
  }
  saveChecklist()
}

function resetChecklist() {
  completedIds.value = []
  saveChecklist()
}

function stageCompletedCount(stage) {
  return stage.tasks.filter((task) => completedIds.value.includes(task.id)).length
}

onMounted(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) {
        completedIds.value = parsed
      }
    }
  } catch {
    completedIds.value = []
  }
})
</script>

<template>
  <section
    class="rounded-xl border border-slate-200 bg-white p-6 transition-colors dark:border-slate-800 dark:bg-slate-900"
  >
    <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h2 class="text-xl font-bold text-slate-900 dark:text-slate-100">
          Checklist Persiapan Mahasiswa Baru
        </h2>
        <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Tandai langkah yang sudah diselesaikan. Progres tersimpan otomatis di browser Anda.
        </p>
      </div>

      <div class="flex items-center gap-3">
        <span class="text-sm font-semibold text-[#00529B] dark:text-sky-400">
          {{ completedIds.length }}/{{ allTasks.length }} selesai ({{ progressPercent }}%)
        </span>
        <button
          v-if="completedIds.length > 0"
          type="button"
          class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          @click="resetChecklist"
        >
          Reset
        </button>
      </div>
    </div>

    <!-- Progress Bar -->
    <div class="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
      <div
        class="h-full rounded-full bg-[#00529B] transition-all duration-300 dark:bg-sky-500"
        :style="{ width: `${progressPercent}%` }"
      ></div>
    </div>

    <!-- Stage Tabs -->
    <div class="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
      <button
        v-for="stage in ADAPTATION_STAGES"
        :key="stage.id"
        type="button"
        class="rounded-lg border p-3 text-left transition-colors"
        :class="
          activeStageId === stage.id
            ? 'border-[#00529B] bg-blue-50/70 dark:border-sky-500 dark:bg-sky-950/50'
            : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/70'
        "
        @click="activeStageId = stage.id"
      >
        <div class="flex items-center justify-between text-xs font-semibold">
          <span
            :class="
              activeStageId === stage.id
                ? 'text-[#00529B] dark:text-sky-400'
                : 'text-slate-500 dark:text-slate-400'
            "
          >
            {{ stage.step }}
          </span>
          <span class="text-slate-500 dark:text-slate-400">
            {{ stageCompletedCount(stage) }}/{{ stage.tasks.length }}
          </span>
        </div>
        <p class="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">{{ stage.title }}</p>
      </button>
    </div>

    <!-- Active Stage Tasks -->
    <div class="mt-5 rounded-xl bg-slate-50 p-5 dark:bg-slate-800/60">
      <div class="mb-4">
        <p class="text-xs font-semibold uppercase tracking-wide text-[#00529B] dark:text-sky-400">
          {{ activeStage.timeframe }}
        </p>
        <h3 class="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-100">
          {{ activeStage.title }}
        </h3>
        <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">{{ activeStage.summary }}</p>
      </div>

      <div class="space-y-2.5">
        <label
          v-for="task in activeStage.tasks"
          :key="task.id"
          class="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5 transition-colors hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-600"
        >
          <input
            type="checkbox"
            :checked="completedIds.includes(task.id)"
            class="mt-0.5 h-4 w-4 rounded accent-[#00529B] dark:accent-sky-500"
            @change="toggleTask(task.id)"
          />
          <div class="flex flex-1 flex-wrap items-center justify-between gap-2 text-sm">
            <span
              :class="
                completedIds.includes(task.id)
                  ? 'text-slate-400 line-through dark:text-slate-500'
                  : 'font-medium text-slate-800 dark:text-slate-100'
              "
            >
              {{ task.title }}
            </span>
            <span
              class="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              {{ task.tag }}
            </span>
          </div>
        </label>
      </div>
    </div>
  </section>
</template>
