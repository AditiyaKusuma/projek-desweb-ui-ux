<script setup>
import { ref, computed, watch } from 'vue'
import { Sparkles, Calendar, MapPin, Users, Award } from 'lucide-vue-next'
import { CAMPUS_LIFE_CATEGORIES, CAMPUS_LIFE_BUBBLES } from '../data/itkData'

const props = defineProps({
  focusedUkmId: { type: String, default: '' }
})

const activeCategory = ref('all')
const selectedId = ref('spekta')

watch(
  () => props.focusedUkmId,
  (val) => {
    if (val && CAMPUS_LIFE_BUBBLES.some((b) => b.id === val)) {
      selectedId.value = val
      activeCategory.value = 'all'
    }
  }
)

const selectedBubble = computed(
  () => CAMPUS_LIFE_BUBBLES.find((b) => b.id === selectedId.value) || CAMPUS_LIFE_BUBBLES[0]
)

function isMatched(b) {
  return activeCategory.value === 'all' || b.category === activeCategory.value
}

// Garis penghubung konstelasi antar ekosistem kampus
const constellationLinks = [
  ['spekta', 'km-himpunan'],
  ['spekta', 'riset-robotika'],
  ['spekta', 'olahraga-esports'],
  ['km-himpunan', 'seni-borneo'],
  ['olahraga-esports', 'kerohanian-sosial'],
  ['olahraga-esports', 'inkubator-startup'],
  ['riset-robotika', 'kerohanian-sosial'],
  ['seni-borneo', 'inkubator-startup']
]

const byId = computed(() => {
  const m = {}
  CAMPUS_LIFE_BUBBLES.forEach((b) => {
    m[b.id] = b
  })
  return m
})
</script>

<template>
  <section id="campus-life" class="section-anchor bento-card">
    <div class="section-header">
      <div>
        <span class="section-eyebrow"><Sparkles :size="13" /> Visualisasi 06 • Ekosistem Mahasiswa</span>
        <h2 class="section-title">Peta Gelembung UKM, Ormawa &amp; Event ITK</h2>
        <p class="section-subtitle">
          Jelajahi konstelasi kegiatan mahasiswa di luar kelas — mulai dari festival SPEKTA ITK, KM &amp; Himpunan, riset robotika, olahraga, seni Borneo, hingga inkubator startup.
        </p>
      </div>

      <div class="pill-group">
        <button
          v-for="cat in CAMPUS_LIFE_CATEGORIES"
          :key="cat.id"
          type="button"
          class="pill-btn"
          :class="{ active: activeCategory === cat.id }"
          @click="activeCategory = cat.id"
        >
          {{ cat.label }}
        </button>
      </div>
    </div>

    <div class="bubble-layout">
      <!-- Kanvas Bubble Chart SVG -->
      <div class="bubble-stage">
        <svg viewBox="0 0 700 440" class="bubble-svg" role="img" aria-label="Peta Gelembung UKM Ormawa dan Event ITK">
          <defs>
            <radialGradient
              v-for="b in CAMPUS_LIFE_BUBBLES"
              :id="`bgrad-${b.id}`"
              :key="b.id + '-grad'"
              cx="35%"
              cy="30%"
              r="70%"
            >
              <stop offset="0%" :stop-color="b.color" stop-opacity="0.92" />
              <stop offset="100%" :stop-color="b.color" stop-opacity="0.32" />
            </radialGradient>
          </defs>

          <!-- Garis Konstelasi -->
          <g stroke="var(--svg-grid)" stroke-width="1.4" stroke-dasharray="4 5">
            <line
              v-for="[a, b] in constellationLinks"
              :key="`${a}-${b}`"
              :x1="byId[a].cx"
              :y1="byId[a].cy"
              :x2="byId[b].cx"
              :y2="byId[b].cy"
            />
          </g>

          <!-- Gelembung Interaktif -->
          <g
            v-for="b in CAMPUS_LIFE_BUBBLES"
            :key="b.id"
            class="bubble-node"
            :class="{
              selected: selectedId === b.id,
              dimmed: !isMatched(b)
            }"
            role="button"
            tabindex="0"
            :aria-label="`${b.name} (${b.category})`"
            @click="selectedId = b.id"
            @keydown.enter.prevent="selectedId = b.id"
          >
            <!-- Halo luar jika aktif -->
            <circle
              v-if="selectedId === b.id"
              :cx="b.cx"
              :cy="b.cy"
              :r="b.r + 10"
              fill="none"
              :stroke="b.color"
              stroke-width="2"
              stroke-dasharray="6 5"
              class="animate-dash"
            />

            <circle
              :cx="b.cx"
              :cy="b.cy"
              :r="b.r"
              :fill="`url(#bgrad-${b.id})`"
              :stroke="selectedId === b.id ? '#ffffff' : b.color"
              :stroke-width="selectedId === b.id ? 2.5 : 1.5"
              class="bubble-circle"
            />

            <!-- Label 2 Baris -->
            <text
              :x="b.cx"
              :y="b.cy - 5"
              text-anchor="middle"
              class="bubble-title"
            >
              {{ b.shortLines[0] }}
            </text>
            <text
              :x="b.cx"
              :y="b.cy + 12"
              text-anchor="middle"
              class="bubble-title"
            >
              {{ b.shortLines[1] }}
            </text>
            <text
              :x="b.cx"
              :y="b.cy + 28"
              text-anchor="middle"
              class="bubble-cat mono"
            >
              {{ b.category }}
            </text>
          </g>
        </svg>
      </div>

      <!-- Detail Ekosistem Terpilih -->
      <aside class="bubble-detail">
        <transition name="fade-slide" mode="out-in">
          <div :key="selectedBubble.id" class="bubble-detail-inner">
            <div class="detail-header-row">
              <span
                class="cat-tag mono"
                :style="{ color: selectedBubble.color, borderColor: selectedBubble.color }"
              >
                {{ selectedBubble.category }}
              </span>
              <span class="member-tag">
                <Users :size="13" /> {{ selectedBubble.members }}
              </span>
            </div>

            <h3>{{ selectedBubble.name }}</h3>
            <p class="bubble-summary">{{ selectedBubble.summary }}</p>

            <div class="meta-stack">
              <div class="meta-line">
                <Calendar :size="15" />
                <div>
                  <small>Jadwal Kegiatan</small>
                  <strong>{{ selectedBubble.schedule }}</strong>
                </div>
              </div>
              <div class="meta-line">
                <MapPin :size="15" />
                <div>
                  <small>Basis Lokasi Kampus</small>
                  <strong>{{ selectedBubble.location }}</strong>
                </div>
              </div>
            </div>

            <div class="skills-box">
              <h4><Award :size="14" /> Skill yang Diperoleh</h4>
              <div class="skills-wrap">
                <span
                  v-for="sk in selectedBubble.skills"
                  :key="sk"
                  class="skill-pill"
                  :style="{ borderColor: selectedBubble.color }"
                >
                  {{ sk }}
                </span>
              </div>
            </div>

            <div class="highlight-note">
              <strong>Sorotan Kampus:</strong> {{ selectedBubble.highlight }}
            </div>
          </div>
        </transition>

        <div class="bubble-quick-row">
          <button
            v-for="b in CAMPUS_LIFE_BUBBLES"
            :key="b.id"
            type="button"
            class="mini-chip"
            :class="{ active: selectedId === b.id }"
            @click="selectedId = b.id"
          >
            {{ b.shortLines.join(' ') }}
          </button>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.bubble-layout {
  display: grid;
  grid-template-columns: 1.25fr 0.95fr;
  gap: 18px;
  align-items: stretch;
}

.bubble-stage {
  background: var(--svg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 10px;
  display: grid;
  place-items: center;
}

.bubble-svg {
  width: 100%;
  height: auto;
}

.bubble-node {
  cursor: pointer;
  transition: opacity 220ms ease, filter 220ms ease;
}

.bubble-node.dimmed {
  opacity: 0.2;
}

.bubble-node:hover {
  filter: brightness(1.12);
}

.bubble-circle {
  transition: all 220ms ease;
}

.bubble-title {
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 800;
  fill: #ffffff;
  paint-order: stroke;
  stroke: rgba(4, 15, 32, 0.72);
  stroke-width: 3px;
  pointer-events: none;
}

.bubble-cat {
  font-size: 8.5px;
  font-weight: 700;
  fill: #f8fafc;
  opacity: 0.9;
  pointer-events: none;
}

/* Detail panel */
.bubble-detail {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.bubble-detail-inner {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.detail-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.cat-tag {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid;
  background: var(--bg-card-solid);
}

.member-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.bubble-detail h3 {
  font-size: 1.28rem;
  font-weight: 800;
  color: var(--text-primary);
}

.bubble-summary {
  font-size: 0.88rem;
  color: var(--text-secondary);
}

.meta-stack {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}

.meta-line {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--bg-card-solid);
  border: 1px solid var(--border-subtle);
  color: var(--accent-cyan);
}

.meta-line small {
  display: block;
  font-size: 0.7rem;
  color: var(--text-muted);
}

.meta-line strong {
  font-size: 0.83rem;
  color: var(--text-primary);
}

.skills-box h4 {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.skills-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.skill-pill {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 999px;
  background: var(--bg-card-solid);
  border: 1px solid;
  color: var(--text-primary);
}

.highlight-note {
  font-size: 0.84rem;
  color: var(--text-secondary);
  padding: 11px 13px;
  border-radius: 12px;
  background: var(--bg-card-solid);
  border-left: 3px solid var(--accent-emerald);
}

.highlight-note strong {
  color: var(--accent-emerald);
}

.bubble-quick-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding-top: 10px;
  border-top: 1px solid var(--border-subtle);
}

.mini-chip {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 4px 9px;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-card-solid);
  color: var(--text-secondary);
}

.mini-chip.active,
.mini-chip:hover {
  border-color: var(--accent-cyan);
  color: var(--accent-cyan);
}

@media (max-width: 980px) {
  .bubble-layout {
    grid-template-columns: 1fr;
  }
}
</style>
