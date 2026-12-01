<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { Clock, Play, Pause, Sparkles, Activity } from 'lucide-vue-next'
import { RHYTHM_ZONES, DAILY_RHYTHM_SLOTS, PERSONAS } from '../data/itkData'

const props = defineProps({
  activePersona: { type: String, required: true }
})

const slotIndex = ref(6) // Default 10:00 WITA
const isPlaying = ref(false)
let timer = null

const currentSlot = computed(() => DAILY_RHYTHM_SLOTS[slotIndex.value])

function statusMeta(val) {
  if (val <= 40) return { label: 'Lengang', color: '#10b981', bg: 'rgba(16, 185, 129, 0.16)' }
  if (val <= 74) return { label: 'Cukup Ramai', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.16)' }
  return { label: 'Sangat Ramai', color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.16)' }
}

const zoneBars = computed(() =>
  RHYTHM_ZONES.map((z) => {
    const val = currentSlot.value.levels[z.id]
    return {
      ...z,
      value: val,
      status: statusMeta(val)
    }
  })
)

const avgLoad = computed(() => {
  const sum = zoneBars.value.reduce((acc, z) => acc + z.value, 0)
  return Math.round(sum / zoneBars.value.length)
})

const personaBestTime = computed(() => {
  if (props.activePersona === 'calon') {
    return {
      window: '08:00 – 10:00 WITA atau 13:30 – 15:30 WITA',
      tip: 'Datang pagi saat ULT Gedung A baru buka untuk konsultasi PMB, lalu keliling Gedung E–G dan Kantin sebelum puncak makan siang pukul 12:00.'
    }
  }
  if (props.activePersona === 'mahasiswa') {
    return {
      window: 'ULT: 08:00–09:30 • Kantin: 11:15 / 13:15 • Lapangan: 16:30 WITA',
      tip: 'Hindari antrean panjang Kantin pada 12:00–12:45 WITA. Sore pukul 16:30–17:30 adalah waktu paling pas untuk olahraga dan rapat UKM.'
    }
  }
  return {
    window: '08:30 – 10:30 WITA atau 13:30 – 15:00 WITA',
    tip: 'Tamu dan orang tua paling nyaman mengunjungi Gedung A (ULT) di luar jam istirahat siang (12:00–13:00 WITA). Parkir utama relatif lega di pagi hari.'
  }
})

const personaLabel = computed(
  () => PERSONAS.find((p) => p.id === props.activePersona)?.label || 'Pengunjung'
)

function togglePlay() {
  if (isPlaying.value) {
    stopPlay()
  } else {
    isPlaying.value = true
    timer = setInterval(() => {
      slotIndex.value = (slotIndex.value + 1) % DAILY_RHYTHM_SLOTS.length
    }, 850)
  }
}

function stopPlay() {
  isPlaying.value = false
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

onBeforeUnmount(stopPlay)

// Geometri Jam Radial SVG (07:00 hingga 19:30 sepanjang busur 280 derajat)
const CX = 190
const CY = 190
const START_ANGLE = -140
const END_ANGLE = 140
const TOTAL_SPAN = END_ANGLE - START_ANGLE

function slotAngle(idx) {
  return START_ANGLE + (idx / (DAILY_RHYTHM_SLOTS.length - 1)) * TOTAL_SPAN
}

function polar(r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180
  return {
    x: CX + r * Math.cos(rad),
    y: CY + r * Math.sin(rad)
  }
}

const radialBars = computed(() =>
  DAILY_RHYTHM_SLOTS.map((slot, idx) => {
    const vals = Object.values(slot.levels)
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length
    const deg = slotAngle(idx)
    const inner = polar(96, deg)
    const outer = polar(96 + (avg / 100) * 56, deg)
    const labelPos = polar(170, deg)
    const st = statusMeta(avg)
    return {
      idx,
      time: slot.time,
      avg: Math.round(avg),
      deg,
      inner,
      outer,
      labelPos,
      color: st.color,
      showLabel: idx % 4 === 0 || idx === DAILY_RHYTHM_SLOTS.length - 1
    }
  })
)

const handTip = computed(() => polar(88, slotAngle(slotIndex.value)))
</script>

<template>
  <section id="daily-rhythm" class="section-anchor bento-card">
    <div class="section-header">
      <div>
        <span class="section-eyebrow"><Clock :size="13" /> Visualisasi 05 • 07.00 – 19.30 WITA</span>
        <h2 class="section-title">Ritme Harian &amp; Kepadatan Lokasi Kampus</h2>
        <p class="section-subtitle">
          Putar jam radial interaktif atau klik segmen waktu untuk memantau dinamika kepadatan 5 zona utama ITK sepanjang hari dalam waktu WITA.
        </p>
      </div>

      <div class="rhythm-controls">
        <button type="button" class="pill-btn" :class="{ active: isPlaying }" @click="togglePlay">
          <Pause v-if="isPlaying" :size="14" />
          <Play v-else :size="14" />
          <span>{{ isPlaying ? 'Jeda Simulasi' : 'Putar 1 Hari' }}</span>
        </button>
      </div>
    </div>

    <div class="rhythm-layout">
      <!-- Jam Radial Interaktif SVG -->
      <div class="clock-stage">
        <svg viewBox="0 0 380 355" class="radial-svg" role="img" aria-label="Jam Radial Kepadatan Kampus ITK 07:00 hingga 19:30 WITA">
          <!-- Lingkaran Referensi -->
          <circle :cx="CX" :cy="CY" r="152" fill="none" stroke="var(--svg-grid)" stroke-dasharray="3 5" />
          <circle :cx="CX" :cy="CY" r="124" fill="none" stroke="var(--svg-grid)" />
          <circle :cx="CX" :cy="CY" r="96" fill="var(--bg-card-solid)" stroke="var(--border-subtle)" stroke-width="1.5" />

          <!-- Batang Radial 26 Slot Waktu -->
          <g
            v-for="bar in radialBars"
            :key="bar.time"
            class="radial-bar-hit"
            role="button"
            tabindex="0"
            :aria-label="`Pukul ${bar.time} WITA, kepadatan rata-rata ${bar.avg}%`"
            @click="slotIndex = bar.idx"
            @keydown.enter.prevent="slotIndex = bar.idx"
          >
            <line
              :x1="bar.inner.x"
              :y1="bar.inner.y"
              :x2="bar.outer.x"
              :y2="bar.outer.y"
              :stroke="bar.idx === slotIndex ? '#22d3ee' : bar.color"
              :stroke-width="bar.idx === slotIndex ? 9 : 6"
              stroke-linecap="round"
              :opacity="bar.idx === slotIndex ? 1 : 0.72"
            />
            <text
              v-if="bar.showLabel"
              :x="bar.labelPos.x"
              :y="bar.labelPos.y"
              text-anchor="middle"
              dominant-baseline="middle"
              class="clock-tick-label mono"
              :class="{ active: bar.idx === slotIndex }"
            >
              {{ bar.time }}
            </text>
          </g>

          <!-- Jarum Penunjuk Waktu -->
          <line
            :x1="CX"
            :y1="CY"
            :x2="handTip.x"
            :y2="handTip.y"
            stroke="#22d3ee"
            stroke-width="3"
            stroke-linecap="round"
            class="clock-hand"
          />
          <circle :cx="handTip.x" :cy="handTip.y" r="5" fill="#fbbf24" class="clock-hand" />

          <!-- Display Digital Tengah -->
          <circle :cx="CX" :cy="CY" r="64" fill="var(--svg-surface)" stroke="var(--border-strong)" stroke-width="1.6" />
          <text :x="CX" :y="CY - 14" text-anchor="middle" class="clock-kicker mono">WITA (UTC+8)</text>
          <text :x="CX" :y="CY + 14" text-anchor="middle" class="clock-time mono">{{ currentSlot.time }}</text>
          <text :x="CX" :y="CY + 34" text-anchor="middle" class="clock-status" :fill="statusMeta(avgLoad).color">
            Rata-rata {{ avgLoad }}% • {{ statusMeta(avgLoad).label }}
          </text>
        </svg>

        <!-- Slider Cepat Waktu -->
        <div class="time-scrubber">
          <div class="scrub-labels mono">
            <span>07:00</span>
            <span>12:00 (Puncak)</span>
            <span>16:30 (UKM)</span>
            <span>19:30</span>
          </div>
          <input
            v-model.number="slotIndex"
            type="range"
            min="0"
            :max="DAILY_RHYTHM_SLOTS.length - 1"
            step="1"
            class="itk-slider"
            aria-label="Pilih Waktu WITA"
          />
        </div>
      </div>

      <!-- Heatmap 5 Zona & Rekomendasi -->
      <div class="heatmap-panel">
        <div class="slot-narrative">
          <Activity :size="16" />
          <div>
            <small class="mono">SITUASI PUKUL {{ currentSlot.time }} WITA</small>
            <p>{{ currentSlot.note }}</p>
          </div>
        </div>

        <div class="zone-bars-list">
          <div v-for="z in zoneBars" :key="z.id" class="zone-row">
            <div class="zone-row-top">
              <strong>{{ z.label }}</strong>
              <div class="zone-badges">
                <span class="mono zone-pct">{{ z.value }}%</span>
                <span
                  class="status-pill"
                  :style="{ color: z.status.color, background: z.status.bg }"
                >
                  {{ z.status.label }}
                </span>
              </div>
            </div>
            <div class="heat-track">
              <div
                class="heat-fill"
                :style="{ width: `${z.value}%`, background: z.status.color }"
              ></div>
            </div>
          </div>
        </div>

        <!-- Legenda Status -->
        <div class="heat-legend">
          <span><i style="background:#10b981"></i> Lengang (0–40%)</span>
          <span><i style="background:#f59e0b"></i> Cukup Ramai (41–74%)</span>
          <span><i style="background:#f43f5e"></i> Sangat Ramai (75–100%)</span>
        </div>

        <!-- Rekomendasi Waktu Terbaik Sesuai Persona -->
        <div class="persona-callout">
          <Sparkles :size="16" class="callout-icon" />
          <div>
            <strong>Waktu Terbaik untuk {{ personaLabel }} ({{ personaBestTime.window }}):</strong>
            {{ personaBestTime.tip }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rhythm-layout {
  display: grid;
  grid-template-columns: 0.95fr 1.15fr;
  gap: 20px;
  align-items: stretch;
}

.clock-stage {
  background: var(--svg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 14px 18px 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.radial-svg {
  width: 100%;
  max-width: 375px;
  height: auto;
}

.radial-bar-hit {
  cursor: pointer;
}

.radial-bar-hit line {
  transition: all 220ms ease;
}

.radial-bar-hit:hover line {
  opacity: 1;
}

.clock-tick-label {
  font-size: 9.5px;
  fill: var(--text-muted);
  font-weight: 600;
}

.clock-tick-label.active {
  fill: var(--accent-cyan);
  font-weight: 800;
}

.clock-hand {
  transition: all 260ms cubic-bezier(0.22, 1, 0.36, 1);
}

.clock-kicker {
  font-size: 9px;
  fill: var(--text-muted);
  letter-spacing: 0.08em;
}

.clock-time {
  font-size: 24px;
  font-weight: 800;
  fill: var(--text-primary);
}

.clock-status {
  font-size: 9.4px;
  font-weight: 700;
}

.time-scrubber {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.scrub-labels {
  display: flex;
  justify-content: space-between;
  font-size: 0.7rem;
  color: var(--text-muted);
}

/* Heatmap Panel */
.heatmap-panel {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 15px;
}

.slot-narrative {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 14px;
  background: var(--bg-card-solid);
  border: 1px solid var(--border-subtle);
  color: var(--accent-cyan);
}

.slot-narrative small {
  display: block;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--accent-cyan);
  margin-bottom: 3px;
}

.slot-narrative p {
  font-size: 0.86rem;
  color: var(--text-primary);
}

.zone-bars-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.zone-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.zone-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.zone-row-top strong {
  font-size: 0.88rem;
  color: var(--text-primary);
}

.zone-badges {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.zone-pct {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-secondary);
}

.status-pill {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
}

.heat-track {
  height: 10px;
  border-radius: 999px;
  background: var(--bg-card-solid);
  border: 1px solid var(--border-subtle);
  overflow: hidden;
}

.heat-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 340ms cubic-bezier(0.22, 1, 0.36, 1), background-color 280ms ease;
}

.heat-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.heat-legend span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.heat-legend i {
  width: 9px;
  height: 9px;
  border-radius: 3px;
}

.callout-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
  margin-top: 2px;
}

@media (max-width: 980px) {
  .rhythm-layout {
    grid-template-columns: 1fr;
  }
}
</style>
