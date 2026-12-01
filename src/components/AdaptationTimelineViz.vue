<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { Milestone, Check, RotateCcw, Save, CheckCircle2 } from 'lucide-vue-next'
import { ADAPTATION_STAGES } from '../data/itkData'

const STORAGE_KEY = 'campus_guide_itk_adaptation_v1'

const activeStageId = ref(ADAPTATION_STAGES[0].id)
const completedIds = ref([])
const savedPulse = ref(false)

onMounted(() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        completedIds.value = parsed
      }
    }
  } catch {
    completedIds.value = []
  }
})

watch(
  completedIds,
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
      savedPulse.value = true
      setTimeout(() => {
        savedPulse.value = false
      }, 900)
    } catch {
      // Abaikan bila mode private browser membatasi storage
    }
  },
  { deep: true }
)

const allTasksCount = computed(() =>
  ADAPTATION_STAGES.reduce((acc, st) => acc + st.tasks.length, 0)
)

const completedCount = computed(() => completedIds.value.length)

const progressPct = computed(() =>
  allTasksCount.value ? Math.round((completedCount.value / allTasksCount.value) * 100) : 0
)

const activeStage = computed(
  () => ADAPTATION_STAGES.find((s) => s.id === activeStageId.value) || ADAPTATION_STAGES[0]
)

function stageProgress(stage) {
  const done = stage.tasks.filter((t) => completedIds.value.includes(t.id)).length
  return {
    done,
    total: stage.tasks.length,
    pct: Math.round((done / stage.tasks.length) * 100)
  }
}

function toggleTask(taskId) {
  if (completedIds.value.includes(taskId)) {
    completedIds.value = completedIds.value.filter((id) => id !== taskId)
  } else {
    completedIds.value = [...completedIds.value, taskId]
  }
}

function completeCurrentStage() {
  const stageTaskIds = activeStage.value.tasks.map((t) => t.id)
  const merged = new Set([...completedIds.value, ...stageTaskIds])
  completedIds.value = Array.from(merged)
}

function resetChecklist() {
  completedIds.value = []
}

// Ring Gauge SVG Math
const RING_R = 54
const RING_CIRC = 2 * Math.PI * RING_R
const ringOffset = computed(() => RING_CIRC * (1 - progressPct.value / 100))

const readinessLabel = computed(() => {
  if (progressPct.value === 100) return 'Siap Total Jadi Mahasiswa ITK!'
  if (progressPct.value >= 75) return 'Hampir Siap — Tinggal Pemantapan'
  if (progressPct.value >= 40) return 'Progres Bagus — Lanjutkan Tahap Berikutnya'
  if (progressPct.value > 0) return 'Langkah Awal Dimulai'
  return 'Centang Checklist untuk Menyimpan Progres'
})
</script>

<template>
  <section id="adaptation-timeline" class="section-anchor bento-card">
    <div class="section-header">
      <div>
        <span class="section-eyebrow"><Milestone :size="13" /> Visualisasi 07 • Roadmap 4 Tahap &amp; LocalStorage</span>
        <h2 class="section-title">Linimasa &amp; Checklist Adaptasi Mahasiswa Baru</h2>
        <p class="section-subtitle">
          Panduan langkah demi langkah dari Pra-Masuk hingga bulan ke-3 praktikum &amp; UKM. Setiap centang tersimpan otomatis di browser lokalmu.
        </p>
      </div>

      <div class="timeline-actions">
        <span class="save-indicator" :class="{ pulsed: savedPulse }">
          <Save :size="13" />
          <span>{{ savedPulse ? 'Tersimpan ke LocalStorage' : 'Auto-Save Lokal Aktif' }}</span>
        </span>
        <button type="button" class="pill-btn" @click="resetChecklist">
          <RotateCcw :size="14" />
          <span>Reset</span>
        </button>
      </div>
    </div>

    <!-- Visual Roadmap 4 Tahap Horizontal -->
    <div class="roadmap-track">
      <button
        v-for="(stage, idx) in ADAPTATION_STAGES"
        :key="stage.id"
        type="button"
        class="stage-node"
        :class="{
          active: activeStageId === stage.id,
          done: stageProgress(stage).pct === 100
        }"
        :style="{ '--st-col': stage.accent }"
        @click="activeStageId = stage.id"
      >
        <div class="stage-node-top">
          <span class="stage-num mono">0{{ idx + 1 }}</span>
          <span class="stage-count mono">
            {{ stageProgress(stage).done }}/{{ stageProgress(stage).total }}
          </span>
        </div>
        <strong>{{ stage.title }}</strong>
        <small>{{ stage.timeframe }}</small>
        <div class="stage-mini-bar">
          <div :style="{ width: `${stageProgress(stage).pct}%`, background: stage.accent }"></div>
        </div>
      </button>
    </div>

    <div class="adaptation-body">
      <!-- Ring Gauge Progres Keseluruhan -->
      <div class="gauge-card">
        <svg viewBox="0 0 144 144" class="ring-svg" role="img" :aria-label="`Progres checklist ${progressPct} persen`">
          <defs>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#22d3ee" />
              <stop offset="55%" stop-color="#10b981" />
              <stop offset="100%" stop-color="#fbbf24" />
            </linearGradient>
          </defs>
          <circle
            cx="72"
            cy="72"
            :r="RING_R"
            fill="none"
            stroke="var(--bg-card-solid)"
            stroke-width="12"
          />
          <circle
            cx="72"
            cy="72"
            :r="RING_R"
            fill="none"
            stroke="url(#ringGrad)"
            stroke-width="12"
            stroke-linecap="round"
            :stroke-dasharray="RING_CIRC"
            :stroke-dashoffset="ringOffset"
            transform="rotate(-90 72 72)"
            class="ring-progress"
          />
          <text x="72" y="69" text-anchor="middle" class="ring-pct mono">{{ progressPct }}%</text>
          <text x="72" y="88" text-anchor="middle" class="ring-sub mono">
            {{ completedCount }}/{{ allTasksCount }} Selesai
          </text>
        </svg>

        <div class="gauge-caption">
          <h4>{{ readinessLabel }}</h4>
          <p>
            Progresmu tetap tersimpan meski halaman di-refresh karena disimpan lokal memakai
            <code class="mono">localStorage</code>.
          </p>
        </div>
      </div>

      <!-- Checklist Interaktif Tahap Aktif -->
      <div class="checklist-panel">
        <transition name="fade-slide" mode="out-in">
          <div :key="activeStage.id" class="checklist-inner">
            <div class="checklist-head">
              <div>
                <span class="stage-pill mono" :style="{ color: activeStage.accent }">
                  {{ activeStage.step }} • {{ activeStage.timeframe }}
                </span>
                <h3>{{ activeStage.title }}</h3>
                <p>{{ activeStage.summary }}</p>
              </div>
              <button type="button" class="pill-btn" @click="completeCurrentStage">
                <CheckCircle2 :size="14" />
                <span>Tandai Tahap Ini Selesai</span>
              </button>
            </div>

            <div class="task-list">
              <button
                v-for="task in activeStage.tasks"
                :key="task.id"
                type="button"
                class="task-row"
                :class="{ checked: completedIds.includes(task.id) }"
                @click="toggleTask(task.id)"
              >
                <span class="checkbox-box" :aria-checked="completedIds.includes(task.id)">
                  <Check v-if="completedIds.includes(task.id)" :size="14" />
                </span>
                <span class="task-title">{{ task.title }}</span>
                <span class="task-tag mono">{{ task.tag }}</span>
              </button>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timeline-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.save-indicator {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 600;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  transition: all 220ms ease;
}

.save-indicator.pulsed {
  border-color: var(--accent-emerald);
  color: var(--accent-emerald);
  background: rgba(16, 185, 129, 0.12);
}

/* Roadmap 4 Stages */
.roadmap-track {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 18px;
}

.stage-node {
  text-align: left;
  padding: 14px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-subtle);
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: all var(--transition-fast);
}

.stage-node:hover {
  border-color: var(--st-col);
  transform: translateY(-2px);
}

.stage-node.active {
  background: var(--bg-card-solid);
  border-color: var(--st-col);
  box-shadow: 0 0 0 1px var(--st-col);
}

.stage-node-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.stage-num {
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--st-col);
}

.stage-count {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--bg-card-solid);
  color: var(--text-secondary);
}

.stage-node strong {
  font-size: 0.94rem;
}

.stage-node small {
  font-size: 0.74rem;
  color: var(--text-muted);
}

.stage-mini-bar {
  margin-top: 8px;
  height: 5px;
  border-radius: 999px;
  background: var(--bg-card-solid);
  overflow: hidden;
}

.stage-mini-bar > div {
  height: 100%;
  border-radius: 999px;
  transition: width 300ms ease;
}

/* Body */
.adaptation-body {
  display: grid;
  grid-template-columns: 0.72fr 1.48fr;
  gap: 18px;
  align-items: stretch;
}

.gauge-card {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 14px;
}

.ring-svg {
  width: 156px;
  height: 156px;
}

.ring-progress {
  transition: stroke-dashoffset 420ms cubic-bezier(0.22, 1, 0.36, 1);
}

.ring-pct {
  font-size: 24px;
  font-weight: 800;
  fill: var(--text-primary);
}

.ring-sub {
  font-size: 10px;
  fill: var(--text-muted);
}

.gauge-caption h4 {
  font-size: 1rem;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.gauge-caption p {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.checklist-panel {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 18px;
}

.checklist-inner {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.checklist-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.stage-pill {
  font-size: 0.73rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.checklist-head h3 {
  font-size: 1.2rem;
  margin-top: 3px;
}

.checklist-head p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-top: 4px;
  max-width: 56ch;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.task-row {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  text-align: left;
  padding: 12px 14px;
  border-radius: 13px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-card-solid);
  color: var(--text-primary);
  transition: all var(--transition-fast);
}

.task-row:hover {
  border-color: var(--border-strong);
}

.task-row.checked {
  border-color: rgba(16, 185, 129, 0.45);
  background: rgba(16, 185, 129, 0.08);
}

.checkbox-box {
  width: 22px;
  height: 22px;
  border-radius: 7px;
  border: 2px solid var(--border-strong);
  display: grid;
  place-items: center;
  flex-shrink: 0;
  transition: all 160ms ease;
}

.task-row.checked .checkbox-box {
  background: var(--itk-emerald);
  border-color: var(--itk-emerald);
  color: #041322;
}

.task-title {
  flex: 1;
  font-size: 0.88rem;
  font-weight: 500;
}

.task-row.checked .task-title {
  text-decoration: line-through;
  color: var(--text-muted);
}

.task-tag {
  font-size: 0.7rem;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--bg-subtle);
  color: var(--text-secondary);
}

@media (max-width: 960px) {
  .roadmap-track {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .adaptation-body {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 540px) {
  .roadmap-track {
    grid-template-columns: 1fr;
  }
}
</style>
