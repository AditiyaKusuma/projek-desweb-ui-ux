<script setup>
import { ref, computed } from 'vue'
import { Wallet, Home, Utensils, Bike, CheckCircle2, TrendingDown } from 'lucide-vue-next'
import { HOUSING_SCENARIOS, MEAL_STYLES } from '../data/itkData'

const selectedScenarioId = ref('karang-joang')
const mealLevel = ref(2) // 1 = Hemat, 2 = Seimbang, 3 = Nyaman
const commuteDaysPerWeek = ref(5) // 2..7 hari per minggu
const hoveredSlice = ref('')

const activeMeal = computed(
  () => MEAL_STYLES.find((m) => m.level === mealLevel.value) || MEAL_STYLES[1]
)

function computeScenarioBreakdown(sc) {
  const rent = sc.rentMonthly
  const food = activeMeal.value.dailyCost * 30
  // 4 minggu/bulan: asrama sebagian besar jalan kaki, hanya sesekali keluar area Km. 15
  const transport =
    sc.id === 'asrama'
      ? Math.round(commuteDaysPerWeek.value * 4 * sc.transportFallbackTrip * 0.45)
      : commuteDaysPerWeek.value * 4 * sc.transportBasePerTrip
  const utilities = sc.utilitiesMonthly
  const studyMisc = sc.studyMiscMonthly
  const total = rent + food + transport + utilities + studyMisc

  return {
    ...sc,
    items: [
      { id: 'rent', label: 'Hunian / Sewa', value: rent, color: '#22d3ee' },
      { id: 'food', label: 'Makan & Minum', value: food, color: '#10b981' },
      { id: 'transport', label: 'Transportasi', value: transport, color: '#fbbf24' },
      { id: 'utilities', label: 'Listrik, Wi-Fi & Laundry', value: utilities, color: '#a78bfa' },
      { id: 'study', label: 'Kebutuhan Kuliah & Harian', value: studyMisc, color: '#f472b6' }
    ],
    total
  }
}

const allComputed = computed(() => HOUSING_SCENARIOS.map(computeScenarioBreakdown))

const activeComputed = computed(
  () => allComputed.value.find((s) => s.id === selectedScenarioId.value) || allComputed.value[0]
)

const maxScenarioTotal = computed(() =>
  Math.max(...allComputed.value.map((s) => s.total))
)

const savingsVsCity = computed(() => {
  const city = allComputed.value.find((s) => s.id === 'balikpapan-kota')
  if (!city) return 0
  return Math.max(0, city.total - activeComputed.value.total)
})

function formatRp(num) {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID')
}

// Donut Chart SVG segments (r = 76, circumference = 2πr)
const DONUT_R = 76
const DONUT_CIRC = 2 * Math.PI * DONUT_R

const donutSegments = computed(() => {
  const total = activeComputed.value.total || 1
  let offset = 0
  return activeComputed.value.items.map((item) => {
    const frac = item.value / total
    const len = frac * DONUT_CIRC
    const seg = {
      ...item,
      pct: Math.round(frac * 100),
      dashArray: `${Math.max(0, len - 2.5)} ${DONUT_CIRC}`,
      dashOffset: -offset
    }
    offset += len
    return seg
  })
})
</script>

<template>
  <section id="living-cost" class="section-anchor bento-card">
    <div class="section-header">
      <div>
        <span class="section-eyebrow"><Wallet :size="13" /> Visualisasi 08 • Analitik Finansial Mahasiswa</span>
        <h2 class="section-title">Estimasi Biaya Hidup &amp; Hunian Sekitar Karang Joang</h2>
        <p class="section-subtitle">
          Bandingkan estimasi pengeluaran bulanan di Asrama ITK, Kos Karang Joang Km. 13–15, dan Pusat Kota Balikpapan. Sesuaikan gaya makan dan frekuensi mobilitas untuk menghitung ulang secara real-time.
        </p>
      </div>

      <div class="pill-group">
        <button
          v-for="sc in allComputed"
          :key="sc.id"
          type="button"
          class="pill-btn"
          :class="{ active: selectedScenarioId === sc.id }"
          @click="selectedScenarioId = sc.id"
        >
          <Home :size="14" />
          <span>{{ sc.shortName }}</span>
        </button>
      </div>
    </div>

    <!-- Kontrol Slider Gaya Makan & Transportasi -->
    <div class="sim-controls-grid">
      <div class="sim-ctrl-box">
        <div class="ctrl-top">
          <span class="ctrl-label"><Utensils :size="15" /> Gaya Makan Harian</span>
          <strong class="ctrl-val">{{ activeMeal.label }}</strong>
        </div>
        <input
          v-model.number="mealLevel"
          type="range"
          min="1"
          max="3"
          step="1"
          class="itk-slider"
          aria-label="Gaya Makan Harian"
        />
        <div class="ctrl-scale">
          <span>Hemat (Rp34rb/hr)</span>
          <span>Seimbang (Rp48rb/hr)</span>
          <span>Fleksibel (Rp68rb/hr)</span>
        </div>
      </div>

      <div class="sim-ctrl-box">
        <div class="ctrl-top">
          <span class="ctrl-label"><Bike :size="15" /> Frekuensi Transportasi / Komuter</span>
          <strong class="ctrl-val mono">{{ commuteDaysPerWeek }} hari / minggu</strong>
        </div>
        <input
          v-model.number="commuteDaysPerWeek"
          type="range"
          min="2"
          max="7"
          step="1"
          class="itk-slider"
          aria-label="Frekuensi Transportasi per Minggu"
        />
        <div class="ctrl-scale">
          <span>2 hr (Jarang keluar)</span>
          <span>5 hr (Kuliah penuh)</span>
          <span>7 hr (Aktif tiap hari)</span>
        </div>
      </div>
    </div>

    <div class="cost-grid">
      <!-- Kiri: Donut Chart SVG + Breakdown -->
      <div class="donut-panel">
        <div class="donut-header">
          <div>
            <small class="mono">{{ activeComputed.distanceLabel }}</small>
            <h3>{{ activeComputed.name }}</h3>
          </div>
          <span v-if="savingsVsCity > 0" class="savings-pill">
            <TrendingDown :size="14" />
            Hemat {{ formatRp(savingsVsCity) }}/bln vs Pusat Kota
          </span>
        </div>

        <div class="donut-body">
          <svg viewBox="0 0 210 210" class="donut-svg" role="img" aria-label="Donut Chart Rincian Biaya Bulanan">
            <circle
              cx="105"
              cy="105"
              :r="DONUT_R"
              fill="none"
              stroke="var(--bg-card-solid)"
              stroke-width="24"
            />
            <circle
              v-for="seg in donutSegments"
              :key="seg.id"
              cx="105"
              cy="105"
              :r="DONUT_R"
              fill="none"
              :stroke="seg.color"
              :stroke-width="hoveredSlice === seg.id ? 28 : 23"
              :stroke-dasharray="seg.dashArray"
              :stroke-dashoffset="seg.dashOffset"
              transform="rotate(-90 105 105)"
              class="donut-seg"
              @mouseenter="hoveredSlice = seg.id"
              @mouseleave="hoveredSlice = ''"
            />
            <text x="105" y="96" text-anchor="middle" class="donut-kicker mono">ESTIMASI / BULAN</text>
            <text x="105" y="118" text-anchor="middle" class="donut-total mono">
              {{ formatRp(activeComputed.total) }}
            </text>
          </svg>

          <div class="breakdown-list">
            <div
              v-for="seg in donutSegments"
              :key="seg.id"
              class="breakdown-row"
              :class="{ highlighted: hoveredSlice === seg.id }"
              @mouseenter="hoveredSlice = seg.id"
              @mouseleave="hoveredSlice = ''"
            >
              <span class="br-dot" :style="{ background: seg.color }"></span>
              <span class="br-name">{{ seg.label }}</span>
              <span class="br-pct mono">{{ seg.pct }}%</span>
              <strong class="br-val mono">{{ formatRp(seg.value) }}</strong>
            </div>
          </div>
        </div>
      </div>

      <!-- Kanan: Grafik Batang Komparasi 3 Skenario + Keunggulan -->
      <div class="compare-panel">
        <div class="compare-card">
          <h4>Komparasi Total Bulanan (3 Skenario Hunian)</h4>
          <div class="compare-bars">
            <button
              v-for="sc in allComputed"
              :key="sc.id"
              type="button"
              class="comp-row"
              :class="{ active: selectedScenarioId === sc.id }"
              @click="selectedScenarioId = sc.id"
            >
              <div class="comp-top">
                <span class="comp-name">{{ sc.name }}</span>
                <strong class="mono" :style="{ color: sc.accent }">{{ formatRp(sc.total) }}</strong>
              </div>
              <div class="comp-track">
                <div
                  class="comp-fill"
                  :style="{
                    width: `${Math.round((sc.total / maxScenarioTotal) * 100)}%`,
                    background: sc.accent
                  }"
                ></div>
              </div>
              <small class="comp-dist">{{ sc.distanceLabel }}</small>
            </button>
          </div>
        </div>

        <div class="pros-card">
          <h4>Keunggulan {{ activeComputed.shortName }}</h4>
          <ul>
            <li v-for="p in activeComputed.pros" :key="p">
              <CheckCircle2 :size="14" />
              <span>{{ p }}</span>
            </li>
          </ul>
          <p class="disclaimer">{{ activeComputed.note }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sim-controls-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 18px;
}

.sim-ctrl-box {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ctrl-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.ctrl-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-secondary);
}

.ctrl-val {
  font-size: 0.84rem;
  color: var(--accent-cyan);
}

.ctrl-scale {
  display: flex;
  justify-content: space-between;
  font-size: 0.71rem;
  color: var(--text-muted);
}

.cost-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 18px;
  align-items: stretch;
}

.donut-panel {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.donut-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.donut-header small {
  font-size: 0.72rem;
  color: var(--accent-cyan);
}

.donut-header h3 {
  font-size: 1.2rem;
  margin-top: 2px;
}

.savings-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accent-emerald);
  background: rgba(16, 185, 129, 0.14);
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.donut-body {
  display: grid;
  grid-template-columns: 210px 1fr;
  gap: 16px;
  align-items: center;
}

.donut-svg {
  width: 210px;
  height: 210px;
  justify-self: center;
}

.donut-seg {
  cursor: pointer;
  transition: stroke-dasharray 360ms ease, stroke-dashoffset 360ms ease, stroke-width 180ms ease;
}

.donut-kicker {
  font-size: 8.5px;
  fill: var(--text-muted);
  letter-spacing: 0.06em;
}

.donut-total {
  font-size: 14.5px;
  font-weight: 800;
  fill: var(--text-primary);
}

.breakdown-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.breakdown-row {
  display: grid;
  grid-template-columns: 10px 1fr auto auto;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--bg-card-solid);
  border: 1px solid var(--border-subtle);
  font-size: 0.81rem;
  transition: border-color var(--transition-fast);
}

.breakdown-row.highlighted {
  border-color: var(--accent-cyan);
}

.br-dot {
  width: 10px;
  height: 10px;
  border-radius: 3px;
}

.br-name {
  color: var(--text-secondary);
}

.br-pct {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.br-val {
  font-size: 0.8rem;
  color: var(--text-primary);
}

/* Comparison Panel */
.compare-panel {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.compare-card,
.pros-card {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 16px;
}

.compare-card h4,
.pros-card h4 {
  font-size: 0.84rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  margin-bottom: 12px;
}

.compare-bars {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.comp-row {
  width: 100%;
  text-align: left;
  padding: 11px 12px;
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-card-solid);
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: all var(--transition-fast);
}

.comp-row:hover {
  border-color: var(--border-strong);
}

.comp-row.active {
  border-color: var(--accent-cyan);
  box-shadow: 0 0 0 1px var(--accent-cyan);
}

.comp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.85rem;
}

.comp-name {
  font-weight: 700;
}

.comp-track {
  height: 9px;
  border-radius: 999px;
  background: var(--bg-subtle);
  overflow: hidden;
}

.comp-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 360ms cubic-bezier(0.22, 1, 0.36, 1);
}

.comp-dist {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.pros-card ul {
  list-style: none;
  padding: 0;
  margin: 0 0 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.pros-card li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.83rem;
  color: var(--text-primary);
}

.pros-card li svg {
  color: var(--accent-emerald);
  flex-shrink: 0;
  margin-top: 2px;
}

.disclaimer {
  font-size: 0.76rem;
  color: var(--text-muted);
  border-top: 1px solid var(--border-subtle);
  padding-top: 9px;
}

@media (max-width: 1040px) {
  .cost-grid,
  .sim-controls-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .donut-body {
    grid-template-columns: 1fr;
  }
}
</style>
