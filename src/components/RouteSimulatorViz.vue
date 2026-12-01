<script setup>
import { ref, computed, watch } from 'vue'
import {
  Route,
  Footprints,
  Bike,
  Bus,
  ArrowLeftRight,
  Clock,
  Ruler,
  Compass,
  Info
} from 'lucide-vue-next'
import { CAMPUS_BUILDINGS, CAMPUS_GRAPH_EDGES } from '../data/itkData'

const props = defineProps({
  targetBuildingId: { type: String, default: '' }
})

const startId = ref('gerbang')
const endId = ref('lab-terpadu')
const mode = ref('walk') // 'walk' | 'bike' | 'shuttle'
const pickNext = ref('end') // klik node langsung di graf

watch(
  () => props.targetBuildingId,
  (val) => {
    if (val && CAMPUS_BUILDINGS.some((b) => b.id === val)) {
      if (val === startId.value) {
        startId.value = val === 'gerbang' ? 'gedung-a' : 'gerbang'
      }
      endId.value = val
    }
  }
)

const MODES = [
  { id: 'walk', label: 'Jalan Kaki', speedMPerMin: 74, icon: Footprints, desc: 'Kecepatan santai ~4,4 km/jam' },
  { id: 'bike', label: 'Sepeda / Motor', speedMPerMin: 260, icon: Bike, desc: 'Kecepatan rata-rata kawasan kampus' },
  { id: 'shuttle', label: 'Shuttle Kampus', speedMPerMin: 310, icon: Bus, desc: 'Memprioritaskan jalur shuttle (+2 mnt tunggu halte)' }
]

const buildingById = computed(() => {
  const map = {}
  CAMPUS_BUILDINGS.forEach((b) => {
    map[b.id] = b
  })
  return map
})

// Implementasi Dijkstra Shortest Path berdasarkan moda mobilitas
const dijkstraResult = computed(() => {
  const start = startId.value
  const end = endId.value
  if (start === end) {
    return {
      nodes: [start],
      segments: [],
      totalDistanceM: 0,
      totalMinutes: 0,
      usedShuttle: false
    }
  }

  // Bangun adjacency list tak berarah
  const adj = {}
  CAMPUS_BUILDINGS.forEach((b) => {
    adj[b.id] = []
  })
  CAMPUS_GRAPH_EDGES.forEach((e) => {
    const costWeight = (edge) => {
      if (mode.value === 'walk') return edge.distanceM / 74
      if (mode.value === 'bike') return edge.distanceM / 260
      // Shuttle: jalur shuttle jauh lebih cepat; non-shuttle ditempuh jalan kaki
      return edge.shuttle ? edge.distanceM / 310 : edge.distanceM / 74
    }
    const w = costWeight(e)
    adj[e.from].push({ to: e.to, edge: e, weight: w })
    adj[e.to].push({ to: e.from, edge: e, weight: w })
  })

  const dist = {}
  const prev = {}
  const visited = new Set()

  CAMPUS_BUILDINGS.forEach((b) => {
    dist[b.id] = Infinity
    prev[b.id] = null
  })
  dist[start] = 0

  while (visited.size < CAMPUS_BUILDINGS.length) {
    let u = null
    let best = Infinity
    for (const b of CAMPUS_BUILDINGS) {
      if (!visited.has(b.id) && dist[b.id] < best) {
        best = dist[b.id]
        u = b.id
      }
    }
    if (!u || u === end) break
    visited.add(u)

    for (const nb of adj[u]) {
      if (visited.has(nb.to)) continue
      const alt = dist[u] + nb.weight
      if (alt < dist[nb.to]) {
        dist[nb.to] = alt
        prev[nb.to] = { node: u, edge: nb.edge }
      }
    }
  }

  const nodes = []
  const segments = []
  let curr = end
  while (curr) {
    nodes.unshift(curr)
    const p = prev[curr]
    if (p) {
      segments.unshift({
        from: p.node,
        to: curr,
        distanceM: p.edge.distanceM,
        shuttle: p.edge.shuttle,
        terrain: p.edge.terrain
      })
      curr = p.node
    } else {
      curr = null
    }
  }

  const totalDistanceM = segments.reduce((s, seg) => s + seg.distanceM, 0)
  const usedShuttle = mode.value === 'shuttle' && segments.some((s) => s.shuttle)
  const waitPenalty = usedShuttle ? 2 : 0
  const rawMinutes = dist[end] + waitPenalty

  return {
    nodes,
    segments,
    totalDistanceM,
    totalMinutes: Math.max(1, Math.round(rawMinutes)),
    usedShuttle
  }
})

const activeEdgeKeys = computed(() => {
  const set = new Set()
  dijkstraResult.value.segments.forEach((seg) => {
    set.add(`${seg.from}|${seg.to}`)
    set.add(`${seg.to}|${seg.from}`)
  })
  return set
})

function isEdgeActive(e) {
  return activeEdgeKeys.value.has(`${e.from}|${e.to}`)
}

const animatedPathD = computed(() => {
  const pts = dijkstraResult.value.nodes.map((id) => buildingById.value[id].graphPos)
  if (pts.length < 2) return ''
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
})

function swapPoints() {
  const tmp = startId.value
  startId.value = endId.value
  endId.value = tmp
}

function clickNode(id) {
  if (pickNext.value === 'start') {
    startId.value = id
    pickNext.value = 'end'
  } else {
    endId.value = id
    pickNext.value = 'start'
  }
}
</script>

<template>
  <section id="route-simulator" class="section-anchor bento-card">
    <div class="section-header">
      <div>
        <span class="section-eyebrow"><Route :size="13" /> Visualisasi 04 • Algoritma Jalur Terpendek Dijkstra</span>
        <h2 class="section-title">Simulator Rute &amp; Waktu Tempuh Antar Gedung</h2>
        <p class="section-subtitle">
          Pilih titik asal dan tujuan (atau klik langsung node pada graf jaringan kampus) lalu ubah moda mobilitas untuk menghitung jalur tercepat secara otomatis.
        </p>
      </div>

      <div class="pill-group">
        <button
          v-for="m in MODES"
          :key="m.id"
          type="button"
          class="pill-btn"
          :class="{ active: mode === m.id }"
          @click="mode = m.id"
        >
          <component :is="m.icon" :size="14" />
          <span>{{ m.label }}</span>
        </button>
      </div>
    </div>

    <!-- Kontrol Pilihan Titik Asal & Tujuan -->
    <div class="route-controls">
      <div class="select-field">
        <label for="route-start">Titik Asal (A)</label>
        <select id="route-start" v-model="startId">
          <option v-for="b in CAMPUS_BUILDINGS" :key="b.id" :value="b.id">
            {{ b.name }}
          </option>
        </select>
      </div>

      <button type="button" class="swap-btn" title="Tukar Asal & Tujuan" @click="swapPoints">
        <ArrowLeftRight :size="16" />
      </button>

      <div class="select-field">
        <label for="route-end">Titik Tujuan (B)</label>
        <select id="route-end" v-model="endId">
          <option v-for="b in CAMPUS_BUILDINGS" :key="b.id" :value="b.id">
            {{ b.name }}
          </option>
        </select>
      </div>

      <div class="click-hint">
        <Compass :size="15" />
        <span>
          Klik node di graf untuk memilih
          <strong>{{ pickNext === 'start' ? 'Titik Asal' : 'Titik Tujuan' }}</strong>
        </span>
      </div>
    </div>

    <div class="route-layout">
      <!-- Graf Jaringan SVG -->
      <div class="graph-stage">
        <svg viewBox="0 0 770 430" class="graph-svg" role="img" aria-label="Graf Jalur Dijkstra Antar Gedung Kampus ITK">
          <!-- Semua Edge Graf -->
          <g v-for="edge in CAMPUS_GRAPH_EDGES" :key="`${edge.from}-${edge.to}`">
            <line
              :x1="buildingById[edge.from].graphPos.x"
              :y1="buildingById[edge.from].graphPos.y"
              :x2="buildingById[edge.to].graphPos.x"
              :y2="buildingById[edge.to].graphPos.y"
              :stroke="isEdgeActive(edge) ? '#22d3ee' : 'var(--border-subtle)'"
              :stroke-width="isEdgeActive(edge) ? 5 : edge.shuttle ? 2.4 : 1.8"
              :stroke-dasharray="edge.shuttle ? 'none' : '5 5'"
              :opacity="isEdgeActive(edge) ? 0.35 : 0.9"
            />
            <!-- Label jarak meter di titik tengah edge -->
            <g
              :transform="`translate(${
                (buildingById[edge.from].graphPos.x + buildingById[edge.to].graphPos.x) / 2
              }, ${
                (buildingById[edge.from].graphPos.y + buildingById[edge.to].graphPos.y) / 2
              })`"
            >
              <rect
                x="-21"
                y="-10"
                width="42"
                height="18"
                rx="7"
                :fill="isEdgeActive(edge) ? '#061326' : 'var(--bg-card-solid)'"
                :stroke="isEdgeActive(edge) ? '#22d3ee' : 'var(--border-subtle)'"
              />
              <text
                x="0"
                y="3"
                text-anchor="middle"
                class="edge-dist mono"
                :class="{ 'is-active': isEdgeActive(edge) }"
              >
                {{ edge.distanceM }}m
              </text>
            </g>
          </g>

          <!-- Jalur Terpendek Teranimasi -->
          <path
            v-if="animatedPathD"
            :d="animatedPathD"
            fill="none"
            stroke="#22d3ee"
            stroke-width="4.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-dasharray="12 8"
            class="animate-dash"
          />

          <!-- Titik Bergerak Mengikuti Jalur -->
          <circle
            v-if="animatedPathD"
            r="6.5"
            fill="#fbbf24"
            stroke="#041322"
            stroke-width="2"
          >
            <animateMotion :key="animatedPathD + mode" dur="3.4s" repeatCount="indefinite" :path="animatedPathD" />
          </circle>

          <!-- Node Gedung -->
          <g
            v-for="b in CAMPUS_BUILDINGS"
            :key="b.id"
            class="graph-node"
            role="button"
            tabindex="0"
            :aria-label="`Node ${b.name}`"
            @click="clickNode(b.id)"
            @keydown.enter.prevent="clickNode(b.id)"
          >
            <circle
              v-if="b.id === startId || b.id === endId"
              :cx="b.graphPos.x"
              :cy="b.graphPos.y"
              r="28"
              fill="none"
              :stroke="b.id === startId ? '#34d399' : '#fbbf24'"
              stroke-width="2"
              stroke-dasharray="5 4"
            />
            <circle
              :cx="b.graphPos.x"
              :cy="b.graphPos.y"
              r="21"
              :fill="
                b.id === startId
                  ? '#10b981'
                  : b.id === endId
                  ? '#f59e0b'
                  : dijkstraResult.nodes.includes(b.id)
                  ? '#0284c7'
                  : 'var(--bg-card-solid)'
              "
              :stroke="
                dijkstraResult.nodes.includes(b.id) ? '#ffffff' : 'var(--border-strong)'
              "
              stroke-width="2"
            />
            <text
              :x="b.graphPos.x"
              :y="b.graphPos.y + 4"
              text-anchor="middle"
              class="node-code mono"
              :class="{ 'is-solid': dijkstraResult.nodes.includes(b.id) }"
            >
              {{ b.id === startId ? 'ASAL' : b.id === endId ? 'TUJ' : b.code.slice(0, 4) }}
            </text>
            <text
              :x="b.graphPos.x"
              :y="b.graphPos.y + 38"
              text-anchor="middle"
              class="node-name"
            >
              {{ b.shortName }}
            </text>
          </g>
        </svg>

        <div class="graph-legend">
          <span><i class="dot-leg" style="background:#10b981"></i> Titik Asal</span>
          <span><i class="dot-leg" style="background:#f59e0b"></i> Titik Tujuan</span>
          <span><i class="line-leg solid"></i> Dilalui Shuttle</span>
          <span><i class="line-leg dashed"></i> Jalur Pedestrian / Pintas</span>
        </div>
      </div>

      <!-- Ringkasan Hasil Dijkstra -->
      <aside class="route-summary">
        <div class="summary-kpis">
          <div class="kpi-tile">
            <Ruler :size="18" />
            <div>
              <small>Total Jarak</small>
              <strong class="mono">{{ dijkstraResult.totalDistanceM }} m</strong>
            </div>
          </div>

          <div class="kpi-tile gold">
            <Clock :size="18" />
            <div>
              <small>Estimasi Tiba</small>
              <strong class="mono">~{{ dijkstraResult.totalMinutes }} menit</strong>
            </div>
          </div>
        </div>

        <div class="mode-note">
          <Info :size="15" />
          <span>
            {{ MODES.find((m) => m.id === mode)?.desc }}.
            <template v-if="mode === 'shuttle' && !dijkstraResult.usedShuttle && dijkstraResult.segments.length">
              Rute ini tidak melewati jalur shuttle sehingga dihitung dengan jalan kaki.
            </template>
          </span>
        </div>

        <div class="steps-block">
          <h4>Urutan Lintasan &amp; Catatan Medan</h4>
          <div v-if="!dijkstraResult.segments.length" class="same-point">
            Titik asal dan tujuan sama. Pilih dua gedung berbeda untuk melihat lintasan terpendek.
          </div>

          <ol v-else class="segment-list">
            <li v-for="(seg, idx) in dijkstraResult.segments" :key="`${seg.from}-${seg.to}-${idx}`">
              <div class="seg-head">
                <span class="seg-step mono">{{ idx + 1 }}</span>
                <strong>
                  {{ buildingById[seg.from].shortName }} → {{ buildingById[seg.to].shortName }}
                </strong>
                <span class="seg-dist mono">{{ seg.distanceM }} m</span>
              </div>
              <p class="seg-terrain">{{ seg.terrain }}</p>
              <span class="seg-tag" :class="{ shuttle: seg.shuttle }">
                {{ seg.shuttle ? 'Akses Shuttle & Kendaraan' : 'Jalur Pejalan Kaki / Pintas' }}
              </span>
            </li>
          </ol>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.route-controls {
  display: grid;
  grid-template-columns: 1fr auto 1fr auto;
  gap: 12px;
  align-items: end;
  margin-bottom: 18px;
}

.select-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.select-field label {
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}

.select-field select {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-input);
  color: var(--text-primary);
  font-size: 0.87rem;
  font-weight: 600;
}

.swap-btn {
  height: 40px;
  width: 40px;
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-subtle);
  color: var(--accent-cyan);
  display: grid;
  place-items: center;
  transition: all var(--transition-fast);
}

.swap-btn:hover {
  border-color: var(--accent-cyan);
  transform: rotate(180deg);
}

.click-hint {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--badge-bg);
  border: 1px solid var(--badge-border);
  font-size: 0.78rem;
  color: var(--text-secondary);
}

.click-hint strong {
  color: var(--accent-cyan);
}

.route-layout {
  display: grid;
  grid-template-columns: 1.35fr 0.95fr;
  gap: 18px;
}

.graph-stage {
  background: var(--svg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}

.graph-svg {
  width: 100%;
  height: auto;
}

.edge-dist {
  font-size: 9.2px;
  font-weight: 700;
  fill: var(--text-muted);
}

.edge-dist.is-active {
  fill: #22d3ee;
}

.graph-node {
  cursor: pointer;
}

.graph-node circle {
  transition: all 200ms ease;
}

.graph-node:hover circle {
  filter: brightness(1.15);
}

.node-code {
  font-size: 9.5px;
  font-weight: 800;
  fill: var(--text-primary);
  pointer-events: none;
}

.node-code.is-solid {
  fill: #041322;
}

.node-name {
  font-size: 11px;
  font-weight: 700;
  fill: var(--text-primary);
  pointer-events: none;
}

.graph-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 0.76rem;
  color: var(--text-secondary);
  padding: 4px 6px 0;
}

.graph-legend span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dot-leg {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.line-leg {
  width: 18px;
  height: 0;
  border-top: 2px solid var(--text-secondary);
}

.line-leg.dashed {
  border-top-style: dashed;
}

/* Summary */
.route-summary {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.summary-kpis {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.kpi-tile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 14px;
  background: var(--bg-card-solid);
  border: 1px solid var(--border-subtle);
  color: var(--accent-cyan);
}

.kpi-tile.gold {
  color: var(--accent-gold);
}

.kpi-tile small {
  display: block;
  font-size: 0.72rem;
  color: var(--text-muted);
}

.kpi-tile strong {
  font-size: 1.18rem;
  color: var(--text-primary);
}

.mode-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-secondary);
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--bg-card-solid);
  border: 1px solid var(--border-subtle);
}

.mode-note svg {
  color: var(--accent-cyan);
  flex-shrink: 0;
  margin-top: 2px;
}

.steps-block h4 {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  margin-bottom: 10px;
}

.same-point {
  font-size: 0.86rem;
  color: var(--text-secondary);
  padding: 14px;
  border-radius: 12px;
  background: var(--bg-card-solid);
}

.segment-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.segment-list li {
  background: var(--bg-card-solid);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.seg-head {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.84rem;
}

.seg-step {
  width: 21px;
  height: 21px;
  border-radius: 6px;
  background: var(--badge-bg);
  color: var(--accent-cyan);
  display: grid;
  place-items: center;
  font-size: 0.72rem;
  font-weight: 700;
  flex-shrink: 0;
}

.seg-head strong {
  flex: 1;
  color: var(--text-primary);
}

.seg-dist {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--accent-emerald);
}

.seg-terrain {
  font-size: 0.78rem;
  color: var(--text-secondary);
}

.seg-tag {
  align-self: flex-start;
  font-size: 0.69rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--bg-subtle);
  color: var(--text-muted);
}

.seg-tag.shuttle {
  background: rgba(34, 211, 238, 0.14);
  color: var(--accent-cyan);
}

@media (max-width: 1020px) {
  .route-controls {
    grid-template-columns: 1fr;
  }
  .swap-btn {
    justify-self: start;
  }
  .route-layout {
    grid-template-columns: 1fr;
  }
}
</style>
