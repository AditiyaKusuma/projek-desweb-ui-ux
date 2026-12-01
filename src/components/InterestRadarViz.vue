<script setup>
import { ref, reactive, computed } from 'vue'
import { Radar, Sparkles, RotateCcw, Trophy, ArrowUpRight } from 'lucide-vue-next'
import { INTEREST_AXES, INTEREST_PRESETS, ALL_PROGRAMS } from '../data/itkData'

const emit = defineEmits(['open-program'])

const userScores = reactive({
  logicCoding: 82,
  physicsMech: 58,
  designSpace: 65,
  maritimeNature: 52,
  businessData: 76,
  industrySystem: 70
})

const activePresetId = ref('')
const comparedRankIndex = ref(0)

function applyPreset(preset) {
  activePresetId.value = preset.id
  INTEREST_AXES.forEach((ax) => {
    userScores[ax.key] = preset.values[ax.key]
  })
  comparedRankIndex.value = 0
}

function resetNeutral() {
  activePresetId.value = ''
  INTEREST_AXES.forEach((ax) => {
    userScores[ax.key] = 60
  })
  comparedRankIndex.value = 0
}

function onSliderChange() {
  activePresetId.value = ''
}

// Hitung kecocokan terhadap seluruh 24 Prodi ITK (Cosine + Proximity blend)
const rankedPrograms = computed(() => {
  const uVec = INTEREST_AXES.map((a) => userScores[a.key])
  const uNorm = Math.sqrt(uVec.reduce((s, v) => s + v * v, 0)) || 1

  return ALL_PROGRAMS.map((prog) => {
    const pVec = INTEREST_AXES.map((a) => prog.interestVector[a.key])
    const pNorm = Math.sqrt(pVec.reduce((s, v) => s + v * v, 0)) || 1

    const dot = uVec.reduce((s, v, i) => s + v * pVec[i], 0)
    const cosine = dot / (uNorm * pNorm)

    const mae = uVec.reduce((s, v, i) => s + Math.abs(v - pVec[i]), 0) / uVec.length
    const proximity = Math.max(0, 1 - mae / 100)

    const match = Math.min(99, Math.max(42, Math.round((cosine * 0.62 + proximity * 0.38) * 100)))
    return { ...prog, match }
  }).sort((a, b) => b.match - a.match)
})

const top3 = computed(() => rankedPrograms.value.slice(0, 3))

const comparedProgram = computed(
  () => top3.value[comparedRankIndex.value] || top3.value[0]
)

// Geometri Radar Chart SVG (Center 200, 185, Max R 128)
const CX = 200
const CY = 185
const MAX_R = 128
const GRID_LEVELS = [20, 40, 60, 80, 100]

function axisPoint(index, pct) {
  const angle = ((index * 60 - 90) * Math.PI) / 180
  const r = (pct / 100) * MAX_R
  return {
    x: CX + r * Math.cos(angle),
    y: CY + r * Math.sin(angle)
  }
}

function polygonString(scoreObj) {
  return INTEREST_AXES.map((ax, i) => {
    const p = axisPoint(i, scoreObj[ax.key])
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
  }).join(' ')
}

function gridRingPoints(level) {
  return INTEREST_AXES.map((_, i) => {
    const p = axisPoint(i, level)
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
  }).join(' ')
}

const userPolygon = computed(() => polygonString(userScores))
const comparedPolygon = computed(() =>
  comparedProgram.value ? polygonString(comparedProgram.value.interestVector) : ''
)
</script>

<template>
  <section id="interest-radar" class="section-anchor bento-card">
    <div class="section-header">
      <div>
        <span class="section-eyebrow"><Radar :size="13" /> Visualisasi 03 • Pencocokan 6 Dimensi Minat</span>
        <h2 class="section-title">Radar Kecocokan Minat &amp; Rekomendasi Prodi ITK</h2>
        <p class="section-subtitle">
          Geser 6 slider minat atau pilih preset di bawah untuk melihat poligon radar berubah secara real-time sekaligus membandingkannya dengan Top 3 Program Studi paling cocok.
        </p>
      </div>

      <button type="button" class="pill-btn" @click="resetNeutral">
        <RotateCcw :size="14" />
        <span>Reset Netral</span>
      </button>
    </div>

    <!-- Preset Minat -->
    <div class="preset-row">
      <span class="preset-label"><Sparkles :size="14" /> Preset Cepat:</span>
      <div class="pill-group">
        <button
          v-for="preset in INTEREST_PRESETS"
          :key="preset.id"
          type="button"
          class="pill-btn"
          :class="{ active: activePresetId === preset.id }"
          @click="applyPreset(preset)"
        >
          {{ preset.label }}
        </button>
      </div>
    </div>

    <div class="radar-grid">
      <!-- Kolom Kiri: 6 Slider Minat -->
      <div class="sliders-panel">
        <div v-for="ax in INTEREST_AXES" :key="ax.key" class="slider-item">
          <div class="slider-head">
            <label :for="`slider-${ax.key}`">{{ ax.label }}</label>
            <span class="slider-val mono">{{ userScores[ax.key] }}%</span>
          </div>
          <input
            :id="`slider-${ax.key}`"
            v-model.number="userScores[ax.key]"
            type="range"
            min="10"
            max="100"
            step="1"
            class="itk-slider"
            @input="onSliderChange"
          />
        </div>
      </div>

      <!-- Kolom Tengah: Radar SVG -->
      <div class="radar-stage">
        <svg viewBox="0 0 400 370" class="radar-svg" role="img" aria-label="Grafik Radar 6 Sumbu Minat Prodi ITK">
          <!-- Jaring Hexagonal -->
          <polygon
            v-for="lvl in GRID_LEVELS"
            :key="lvl"
            :points="gridRingPoints(lvl)"
            fill="none"
            stroke="var(--svg-grid)"
            :stroke-width="lvl === 100 ? 1.5 : 1"
          />

          <!-- Garis Sumbu -->
          <line
            v-for="(ax, i) in INTEREST_AXES"
            :key="ax.key + '-axis'"
            :x1="CX"
            :y1="CY"
            :x2="axisPoint(i, 100).x"
            :y2="axisPoint(i, 100).y"
            stroke="var(--svg-grid)"
            stroke-width="1"
          />

          <!-- Label Skala 50 & 100 -->
          <text :x="CX + 6" :y="CY - MAX_R * 0.5 + 4" class="scale-num mono">50</text>
          <text :x="CX + 6" :y="CY - MAX_R + 10" class="scale-num mono">100</text>

          <!-- Poligon Prodi Pembanding (Top Match) -->
          <polygon
            :points="comparedPolygon"
            :fill="comparedProgram.facultyColor"
            fill-opacity="0.16"
            :stroke="comparedProgram.facultyColor"
            stroke-width="2.2"
            stroke-dasharray="6 4"
            class="radar-poly"
          />

          <!-- Poligon Minat Pengguna -->
          <polygon
            :points="userPolygon"
            fill="#22d3ee"
            fill-opacity="0.24"
            stroke="#22d3ee"
            stroke-width="2.8"
            class="radar-poly"
          />

          <!-- Titik Vertex Minat Pengguna -->
          <circle
            v-for="(ax, i) in INTEREST_AXES"
            :key="ax.key + '-dot'"
            :cx="axisPoint(i, userScores[ax.key]).x"
            :cy="axisPoint(i, userScores[ax.key]).y"
            r="5"
            fill="#22d3ee"
            stroke="var(--bg-card-solid)"
            stroke-width="2"
            class="radar-dot"
          />

          <!-- Label Sumbu -->
          <g v-for="(ax, i) in INTEREST_AXES" :key="ax.key + '-lbl'">
            <text
              :x="axisPoint(i, 121).x"
              :y="axisPoint(i, 121).y"
              text-anchor="middle"
              dominant-baseline="middle"
              class="axis-label"
            >
              {{ ax.short }}
            </text>
          </g>
        </svg>

        <div class="radar-legend">
          <span><i class="swatch swatch-user"></i> Profil Minatmu</span>
          <span>
            <i class="swatch swatch-prodi" :style="{ borderColor: comparedProgram.facultyColor }"></i>
            Profil {{ comparedProgram.shortName }} ({{ comparedProgram.match }}%)
          </span>
        </div>
      </div>

      <!-- Kolom Kanan: Top 3 Rekomendasi Prodi -->
      <div class="top3-panel">
        <div class="top3-head">
          <Trophy :size="16" />
          <h3>Top 3 Rekomendasi Prodi</h3>
        </div>

        <div class="top3-list">
          <div
            v-for="(prog, idx) in top3"
            :key="prog.id"
            class="rank-card"
            :class="{ active: comparedRankIndex === idx }"
            role="button"
            tabindex="0"
            @click="comparedRankIndex = idx"
            @keydown.enter.prevent="comparedRankIndex = idx"
          >
            <div class="rank-top">
              <span class="rank-badge mono">#{{ idx + 1 }} • {{ prog.facultyCode }}</span>
              <span class="match-score mono" :style="{ color: prog.facultyColor }">
                {{ prog.match }}% Cocok
              </span>
            </div>

            <h4>{{ prog.name }}</h4>
            <p>{{ prog.summary }}</p>

            <div class="match-bar-track">
              <div
                class="match-bar-fill"
                :style="{ width: `${prog.match}%`, background: prog.facultyColor }"
              ></div>
            </div>

            <div class="rank-footer">
              <span class="building-tag">{{ prog.building }}</span>
              <button
                type="button"
                class="detail-link"
                @click.stop="$emit('open-program', prog.id)"
              >
                <span>Detail Prodi</span>
                <ArrowUpRight :size="13" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.preset-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
}

.preset-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--accent-gold);
}

.radar-grid {
  display: grid;
  grid-template-columns: 0.88fr 1.05fr 1.05fr;
  gap: 18px;
  align-items: stretch;
}

.sliders-panel {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.slider-item {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.slider-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--text-primary);
}

.slider-val {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--accent-cyan);
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--bg-card-solid);
}

.radar-stage {
  background: var(--svg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
}

.radar-svg {
  width: 100%;
  max-width: 390px;
  height: auto;
}

.radar-poly,
.radar-dot {
  transition: all 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.scale-num {
  font-size: 9px;
  fill: var(--text-muted);
}

.axis-label {
  font-size: 11px;
  font-weight: 700;
  fill: var(--text-primary);
}

.radar-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  font-size: 0.76rem;
  color: var(--text-secondary);
  padding-top: 6px;
}

.radar-legend span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.swatch {
  width: 12px;
  height: 12px;
  border-radius: 3px;
}

.swatch-user {
  background: rgba(34, 211, 238, 0.35);
  border: 2px solid #22d3ee;
}

.swatch-prodi {
  background: transparent;
  border: 2px dashed #34d399;
}

/* Top 3 Panel */
.top3-panel {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.top3-head {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--accent-gold);
}

.top3-head h3 {
  font-size: 0.98rem;
  color: var(--text-primary);
}

.top3-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.rank-card {
  background: var(--bg-card-solid);
  border: 1px solid var(--border-subtle);
  border-radius: 14px;
  padding: 12px 14px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: all var(--transition-fast);
}

.rank-card:hover {
  border-color: var(--border-strong);
}

.rank-card.active {
  border-color: var(--accent-cyan);
  box-shadow: 0 0 0 1px var(--accent-cyan);
}

.rank-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.rank-badge {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--text-muted);
}

.match-score {
  font-size: 0.84rem;
  font-weight: 800;
}

.rank-card h4 {
  font-size: 0.96rem;
  color: var(--text-primary);
}

.rank-card p {
  font-size: 0.78rem;
  color: var(--text-secondary);
  line-height: 1.42;
}

.match-bar-track {
  height: 5px;
  border-radius: 999px;
  background: var(--bg-subtle);
  overflow: hidden;
  margin-top: 2px;
}

.match-bar-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 280ms ease;
}

.rank-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 4px;
}

.building-tag {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.detail-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px 8px;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-subtle);
  color: var(--accent-cyan);
  font-size: 0.73rem;
  font-weight: 600;
}

@media (max-width: 1080px) {
  .radar-grid {
    grid-template-columns: 1fr;
  }
}
</style>
