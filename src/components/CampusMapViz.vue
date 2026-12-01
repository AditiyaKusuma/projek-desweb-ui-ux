<script setup>
import { ref, computed, watch } from 'vue'
import {
  Map,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Bus,
  Footprints,
  Clock,
  CheckCircle2,
  Sparkles,
  Navigation,
  Building2
} from 'lucide-vue-next'
import { CAMPUS_BUILDINGS, BUILDING_CATEGORIES, PERSONAS } from '../data/itkData'

const props = defineProps({
  activePersona: { type: String, required: true },
  focusedBuildingId: { type: String, default: '' }
})

const emit = defineEmits(['route-to-building'])

const selectedId = ref('gedung-a')
const activeCategory = ref('all')
const showShuttle = ref(true)
const zoom = ref(1)

watch(
  () => props.focusedBuildingId,
  (val) => {
    if (val && CAMPUS_BUILDINGS.some((b) => b.id === val)) {
      selectedId.value = val
      activeCategory.value = 'all'
    }
  }
)

const selectedBuilding = computed(
  () => CAMPUS_BUILDINGS.find((b) => b.id === selectedId.value) || CAMPUS_BUILDINGS[0]
)

const personaLabel = computed(
  () => PERSONAS.find((p) => p.id === props.activePersona)?.label || 'Pengunjung'
)

function isVisible(building) {
  return activeCategory.value === 'all' || building.category === activeCategory.value
}

function zoomIn() {
  zoom.value = Math.min(1.45, +(zoom.value + 0.15).toFixed(2))
}

function zoomOut() {
  zoom.value = Math.max(0.85, +(zoom.value - 0.15).toFixed(2))
}

function resetView() {
  zoom.value = 1
  activeCategory.value = 'all'
}

// Helper untuk menghasilkan titik poligon blok isometrik 2.5D
function isoFaces(b) {
  const { x, y, w, d, h } = b.mapPos
  // Diamond isometric footprint centered around (x, y)
  const hw = w / 2
  const hd = d / 2
  // Top face shifted upward by h
  const tTop = [x, y - hd - h]
  const tRight = [x + hw, y - h]
  const tBottom = [x, y + hd - h]
  const tLeft = [x - hw, y - h]
  // Base points
  const bRight = [x + hw, y]
  const bBottom = [x, y + hd]
  const bLeft = [x - hw, y]

  const pts = (arr) => arr.map((p) => p.join(',')).join(' ')
  return {
    top: pts([tTop, tRight, tBottom, tLeft]),
    left: pts([tLeft, tBottom, bBottom, bLeft]),
    right: pts([tRight, tBottom, bBottom, bRight]),
    shadow: pts([
      [x - hw - 8, y + 6],
      [x, y + hd + 10],
      [x + hw + 10, y + 4],
      [x + 6, y - hd + 6]
    ]),
    labelY: y - hd - h - 10,
    centerX: x,
    centerY: y - h
  }
}

const shuttlePathD =
  'M 130 390 L 270 315 L 425 245 L 595 210 L 705 318 L 755 462 L 465 405 L 270 315'
</script>

<template>
  <section id="campus-map" class="section-anchor bento-card">
    <div class="section-header">
      <div>
        <span class="section-eyebrow"><Map :size="13" /> Visualisasi 01 • 300 Ha Kawasan Karang Joang</span>
        <h2 class="section-title">Peta Kampus Interaktif 2.5D ITK</h2>
        <p class="section-subtitle">
          Klik gedung di peta isometrik untuk melihat fasilitas, estimasi waktu jalan kaki dari Gerbang Km. 15, dan tips khusus sesuai peran aktifmu.
        </p>
      </div>

      <div class="map-toolbar">
        <button
          type="button"
          class="pill-btn"
          :class="{ active: showShuttle }"
          @click="showShuttle = !showShuttle"
        >
          <Bus :size="14" />
          <span>Jalur Shuttle</span>
        </button>

        <div class="zoom-group" role="group" aria-label="Kontrol Zoom Peta">
          <button type="button" class="icon-ctrl" title="Perbesar" @click="zoomIn">
            <ZoomIn :size="15" />
          </button>
          <span class="zoom-readout mono">{{ Math.round(zoom * 100) }}%</span>
          <button type="button" class="icon-ctrl" title="Perkecil" @click="zoomOut">
            <ZoomOut :size="15" />
          </button>
          <button type="button" class="icon-ctrl" title="Reset Peta" @click="resetView">
            <RotateCcw :size="14" />
          </button>
        </div>
      </div>
    </div>

    <!-- Filter Kategori -->
    <div class="pill-group filter-bar">
      <button
        v-for="cat in BUILDING_CATEGORIES"
        :key="cat.id"
        type="button"
        class="pill-btn"
        :class="{ active: activeCategory === cat.id }"
        @click="activeCategory = cat.id"
      >
        <span class="cat-dot" :style="{ background: cat.color }"></span>
        <span>{{ cat.label }}</span>
      </button>
    </div>

    <div class="map-layout">
      <!-- Kanvas Peta 2.5D SVG -->
      <div class="map-stage">
        <div class="map-svg-viewport">
          <svg
            viewBox="0 0 920 560"
            class="campus-svg"
            role="img"
            aria-label="Peta Isometrik 2.5D Kampus Institut Teknologi Kalimantan Karang Joang"
          >
            <defs>
              <pattern id="isoGrid" width="46" height="26.5" patternUnits="userSpaceOnUse">
                <path
                  d="M 23 0 L 46 13.25 L 23 26.5 L 0 13.25 Z"
                  fill="none"
                  stroke="var(--svg-grid)"
                  stroke-width="0.9"
                />
              </pattern>
              <linearGradient id="forestZone" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#10b981" stop-opacity="0.22" />
                <stop offset="100%" stop-color="#059669" stop-opacity="0.06" />
              </linearGradient>
              <linearGradient id="roadMain" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stop-color="#1e3a5f" />
                <stop offset="100%" stop-color="#284b7a" />
              </linearGradient>
              <filter id="glowSoft" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g
              :transform="`translate(460, 280) scale(${zoom}) translate(-460, -280)`"
              class="zoom-group-svg"
            >
              <!-- Dasar Peta & Grid Isometrik -->
              <rect x="0" y="0" width="920" height="560" rx="20" fill="var(--svg-surface)" />
              <rect x="0" y="0" width="920" height="560" rx="20" fill="url(#isoGrid)" />

              <!-- Zona Hijau Penyangga Hutan Borneo / Karang Joang -->
              <path
                d="M 40 160 Q 170 40 430 65 Q 720 40 880 140 L 890 270 Q 750 185 570 155 Q 320 130 90 245 Z"
                fill="url(#forestZone)"
              />
              <path
                d="M 60 475 Q 250 535 510 520 Q 750 545 885 495 L 885 555 L 40 555 Z"
                fill="url(#forestZone)"
              />
              <text x="580" y="92" class="map-zone-watermark">
                SABUK HIJAU KARANG JOANG • KAWASAN 300 HA
              </text>

              <!-- Jalan Poros Jl. Soekarno-Hatta Km. 15 -->
              <path
                d="M 18 330 L 178 545"
                stroke="#334155"
                stroke-width="26"
                stroke-linecap="round"
                opacity="0.72"
              />
              <path
                d="M 18 330 L 178 545"
                stroke="#fbbf24"
                stroke-width="2"
                stroke-dasharray="10 8"
                opacity="0.85"
              />
              <text x="34" y="458" transform="rotate(53 34 458)" class="road-label">
                JL. SOEKARNO-HATTA KM. 15
              </text>

              <!-- Jaringan Jalan Internal Kampus -->
              <g stroke="url(#roadMain)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.82">
                <path d="M 92 422 L 130 390 L 270 315 L 425 245 L 595 210 L 705 318 L 755 462" />
                <path d="M 130 390 L 255 455 L 465 405 L 755 462" />
                <path d="M 270 315 L 255 455" />
                <path d="M 425 245 L 465 405 L 595 210" />
                <path d="M 465 405 L 705 318" />
              </g>

              <!-- Marka Tengah Jalan -->
              <g stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="6 6" fill="none" opacity="0.4">
                <path d="M 130 390 L 270 315 L 425 245 L 595 210 L 705 318 L 755 462" />
                <path d="M 255 455 L 465 405 L 755 462" />
              </g>

              <!-- Dekorasi Pohon & Embung Kecil -->
              <ellipse cx="355" cy="360" rx="34" ry="18" fill="#0ea5e9" fill-opacity="0.25" stroke="#38bdf8" stroke-opacity="0.4" />
              <text x="355" y="363" text-anchor="middle" class="pond-label">Taman &amp; Embung</text>

              <g opacity="0.72">
                <circle cx="192" cy="285" r="10" fill="#10b981" />
                <circle cx="206" cy="278" r="8" fill="#059669" />
                <circle cx="525" cy="170" r="11" fill="#10b981" />
                <circle cx="542" cy="176" r="8" fill="#34d399" />
                <circle cx="628" cy="368" r="11" fill="#059669" />
                <circle cx="645" cy="376" r="8" fill="#10b981" />
                <circle cx="350" cy="465" r="9" fill="#10b981" />
                <circle cx="170" cy="450" r="9" fill="#059669" />
              </g>

              <!-- Toggle Jalur Shuttle Kampus -->
              <g v-if="showShuttle" class="shuttle-layer">
                <path
                  :d="shuttlePathD"
                  fill="none"
                  stroke="#22d3ee"
                  stroke-width="4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-dasharray="10 8"
                  class="animate-dash"
                  filter="url(#glowSoft)"
                />
                <!-- Animasi Titik Shuttle Bergerak -->
                <circle r="6" fill="#fbbf24" stroke="#041322" stroke-width="2">
                  <animateMotion dur="13s" repeatCount="indefinite" :path="shuttlePathD" />
                </circle>
                <circle r="5" fill="#22d3ee" stroke="#041322" stroke-width="1.5">
                  <animateMotion dur="13s" begin="-6.5s" repeatCount="indefinite" :path="shuttlePathD" />
                </circle>
              </g>

              <!-- 8 Gedung Isometrik 2.5D -->
              <g
                v-for="b in CAMPUS_BUILDINGS"
                :key="b.id"
                class="iso-building"
                :class="{
                  selected: selectedId === b.id,
                  dimmed: !isVisible(b)
                }"
                role="button"
                tabindex="0"
                :aria-label="`Pilih ${b.name}`"
                @click="selectedId = b.id"
                @keydown.enter.prevent="selectedId = b.id"
              >
                <template v-for="geo in [isoFaces(b)]" :key="b.id + '-geo'">
                  <!-- Bayangan dasar -->
                  <polygon :points="geo.shadow" fill="#020817" opacity="0.35" />

                  <!-- Beacon Ring jika terpilih -->
                  <ellipse
                    v-if="selectedId === b.id"
                    :cx="b.mapPos.x"
                    :cy="b.mapPos.y + 4"
                    :rx="b.mapPos.w * 0.68"
                    :ry="b.mapPos.d * 0.72"
                    fill="none"
                    :stroke="b.color"
                    stroke-width="2.5"
                    stroke-dasharray="6 4"
                    class="animate-dash"
                  />

                  <!-- Sisi Kiri (Lebih Gelap) -->
                  <polygon
                    :points="geo.left"
                    :fill="b.color"
                    fill-opacity="0.58"
                    stroke="rgba(4,19,34,0.65)"
                    stroke-width="1.2"
                  />

                  <!-- Sisi Kanan (Medium) -->
                  <polygon
                    :points="geo.right"
                    :fill="b.color"
                    fill-opacity="0.82"
                    stroke="rgba(4,19,34,0.65)"
                    stroke-width="1.2"
                  />

                  <!-- Atap Gedung (Paling Terang) -->
                  <polygon
                    :points="geo.top"
                    :fill="b.color"
                    fill-opacity="0.98"
                    stroke="#ffffff"
                    :stroke-opacity="selectedId === b.id ? 0.95 : 0.45"
                    :stroke-width="selectedId === b.id ? 2.2 : 1.1"
                  />

                  <!-- Kubah kecil khusus Masjid Al-Fatih -->
                  <ellipse
                    v-if="b.id === 'masjid'"
                    :cx="geo.centerX"
                    :cy="geo.centerY - 5"
                    rx="18"
                    ry="11"
                    fill="#fef3c7"
                    stroke="#d97706"
                    stroke-width="1.5"
                  />

                  <!-- Lapangan hijau/oranye kecil di atas Kantin & Lapangan -->
                  <polygon
                    v-if="b.id === 'kantin-lapangan'"
                    :points="`${geo.centerX - 18},${geo.centerY} ${geo.centerX},${geo.centerY - 9} ${geo.centerX + 18},${geo.centerY} ${geo.centerX},${geo.centerY + 9}`"
                    fill="#047857"
                    stroke="#fef08a"
                    stroke-width="1"
                  />

                  <!-- Kode Gedung di Atap -->
                  <text
                    :x="geo.centerX"
                    :y="geo.centerY + 4"
                    text-anchor="middle"
                    class="building-code mono"
                  >
                    {{ b.code }}
                  </text>

                  <!-- Label Nama Pill -->
                  <g :transform="`translate(${geo.centerX}, ${geo.labelY})`">
                    <rect
                      x="-62"
                      y="-13"
                      width="124"
                      height="21"
                      rx="10"
                      class="map-pill-bg"
                      :class="{ 'is-selected': selectedId === b.id }"
                    />
                    <text x="0" y="1" text-anchor="middle" class="map-pill-text">
                      {{ b.shortName }}
                    </text>
                  </g>

                  <!-- Indikator Halte Shuttle -->
                  <g
                    v-if="showShuttle && b.shuttleStop"
                    :transform="`translate(${b.mapPos.x + b.mapPos.w / 2 + 6}, ${b.mapPos.y - 6})`"
                  >
                    <circle r="8" fill="#061326" stroke="#22d3ee" stroke-width="1.6" />
                    <text x="0" y="3" text-anchor="middle" font-size="8" font-weight="700" fill="#22d3ee">
                      S
                    </text>
                  </g>
                </template>
              </g>

              <!-- Kompas Utara -->
              <g transform="translate(855, 65)">
                <circle r="24" fill="var(--bg-card-solid)" stroke="var(--border-strong)" stroke-width="1.2" opacity="0.9" />
                <polygon points="0,-16 5,0 0,-4 -5,0" fill="#22d3ee" />
                <polygon points="0,16 5,0 0,4 -5,0" fill="var(--text-muted)" />
                <text x="0" y="-18" text-anchor="middle" font-size="9" font-weight="800" fill="var(--accent-cyan)">U</text>
              </g>
            </g>
          </svg>
        </div>

        <div class="map-legend">
          <span><i class="legend-dot" style="background:#38bdf8"></i> Kuliah &amp; ULT</span>
          <span><i class="legend-dot" style="background:#10b981"></i> Lab Terpadu</span>
          <span><i class="legend-dot" style="background:#fbbf24"></i> Fasilitas &amp; Asrama</span>
          <span><i class="legend-dot" style="background:#f472b6"></i> Gerbang Km. 15</span>
          <span v-if="showShuttle"><i class="legend-shuttle">S</i> Halte Shuttle Kampus</span>
        </div>
      </div>

      <!-- Panel Detail Gedung Terpilih -->
      <aside class="building-detail">
        <transition name="fade-slide" mode="out-in">
          <div :key="selectedBuilding.id" class="detail-inner">
            <div class="detail-top">
              <span
                class="cat-pill mono"
                :style="{ borderColor: selectedBuilding.color, color: selectedBuilding.color }"
              >
                {{ selectedBuilding.code }} • {{ selectedBuilding.categoryLabel }}
              </span>
              <span v-if="selectedBuilding.shuttleStop" class="shuttle-badge">
                <Bus :size="12" /> Halte Shuttle
              </span>
            </div>

            <h3 class="detail-name">{{ selectedBuilding.name }}</h3>
            <p class="detail-summary">{{ selectedBuilding.summary }}</p>

            <div class="detail-metrics">
              <div class="metric-box">
                <Footprints :size="15" />
                <div>
                  <small>Dari Gerbang Km. 15</small>
                  <strong>
                    {{
                      selectedBuilding.walkFromGateMin === 0
                        ? 'Titik Awal (0 m)'
                        : `${selectedBuilding.walkFromGateMin} mnt (${selectedBuilding.distanceFromGateM} m)`
                    }}
                  </strong>
                </div>
              </div>

              <div class="metric-box">
                <Clock :size="15" />
                <div>
                  <small>Jam Operasional</small>
                  <strong>{{ selectedBuilding.hours }}</strong>
                </div>
              </div>

              <div class="metric-box full-span">
                <Building2 :size="15" />
                <div>
                  <small>Struktur &amp; Zona</small>
                  <strong>{{ selectedBuilding.floors }}</strong>
                </div>
              </div>
            </div>

            <div class="facilities-block">
              <h4>Fasilitas Utama</h4>
              <ul>
                <li v-for="fac in selectedBuilding.facilities" :key="fac">
                  <CheckCircle2 :size="14" />
                  <span>{{ fac }}</span>
                </li>
              </ul>
            </div>

            <div class="persona-callout">
              <Sparkles :size="16" class="callout-icon" />
              <div>
                <strong>Tips untuk {{ personaLabel }}:</strong>
                {{ selectedBuilding.personaTips[activePersona] }}
              </div>
            </div>

            <button
              type="button"
              class="route-cta-btn"
              @click="$emit('route-to-building', selectedBuilding.id)"
            >
              <Navigation :size="15" />
              <span>Simulasikan Rute Dijkstra ke {{ selectedBuilding.shortName }}</span>
            </button>
          </div>
        </transition>

        <!-- Quick selector semua gedung -->
        <div class="quick-building-strip">
          <button
            v-for="b in CAMPUS_BUILDINGS"
            :key="b.id"
            type="button"
            class="mini-bld-btn"
            :class="{ active: selectedId === b.id }"
            @click="selectedId = b.id"
          >
            {{ b.code }}
          </button>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.map-toolbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.zoom-group {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 12px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
}

.icon-ctrl {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  border: none;
  background: transparent;
  color: var(--text-primary);
  display: grid;
  place-items: center;
  transition: background var(--transition-fast);
}

.icon-ctrl:hover {
  background: var(--bg-card-solid);
  color: var(--accent-cyan);
}

.zoom-readout {
  font-size: 0.74rem;
  min-width: 44px;
  text-align: center;
  color: var(--text-secondary);
}

.filter-bar {
  margin-bottom: 16px;
}

.cat-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.map-layout {
  display: grid;
  grid-template-columns: 1.38fr 0.92fr;
  gap: 18px;
  align-items: stretch;
}

.map-stage {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.map-svg-viewport {
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  overflow: hidden;
  background: var(--svg-surface);
}

.campus-svg {
  display: block;
  width: 100%;
  height: auto;
  user-select: none;
}

.zoom-group-svg {
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.map-zone-watermark {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.14em;
  fill: var(--accent-emerald);
  opacity: 0.72;
  font-weight: 600;
}

.road-label {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  fill: var(--accent-gold);
  letter-spacing: 0.08em;
}

.pond-label {
  font-size: 9px;
  font-weight: 600;
  fill: var(--text-secondary);
}

.iso-building {
  cursor: pointer;
  transition: opacity 220ms ease, filter 220ms ease;
}

.iso-building:hover {
  filter: brightness(1.12);
}

.iso-building.dimmed {
  opacity: 0.22;
}

.iso-building.selected {
  filter: drop-shadow(0 0 12px rgba(34, 211, 238, 0.45));
}

.building-code {
  font-size: 10px;
  font-weight: 700;
  fill: #041322;
  pointer-events: none;
}

.map-pill-bg {
  fill: var(--bg-card-solid);
  stroke: var(--border-subtle);
  stroke-width: 1;
  opacity: 0.94;
}

.map-pill-bg.is-selected {
  stroke: var(--accent-cyan);
  stroke-width: 1.8;
}

.map-pill-text {
  font-size: 10.2px;
  font-weight: 700;
  fill: var(--text-primary);
  pointer-events: none;
}

.map-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 0.77rem;
  color: var(--text-secondary);
  padding: 6px 4px 0;
}

.map-legend span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.legend-dot {
  width: 9px;
  height: 9px;
  border-radius: 3px;
}

.legend-shuttle {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: inline-grid;
  place-items: center;
  font-style: normal;
  font-size: 0.68rem;
  font-weight: 700;
  background: #061326;
  color: #22d3ee;
  border: 1px solid #22d3ee;
}

/* Panel Detail */
.building-detail {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.detail-inner {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.detail-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.cat-pill {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid;
  background: var(--bg-card-solid);
}

.shuttle-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(34, 211, 238, 0.14);
  color: var(--accent-cyan);
}

.detail-name {
  font-size: 1.24rem;
  font-weight: 800;
  color: var(--text-primary);
}

.detail-summary {
  font-size: 0.87rem;
  color: var(--text-secondary);
}

.detail-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.metric-box {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 11px;
  border-radius: 12px;
  background: var(--bg-card-solid);
  border: 1px solid var(--border-subtle);
  color: var(--accent-cyan);
}

.metric-box.full-span {
  grid-column: 1 / -1;
}

.metric-box small {
  display: block;
  font-size: 0.7rem;
  color: var(--text-muted);
}

.metric-box strong {
  font-size: 0.8rem;
  color: var(--text-primary);
}

.facilities-block h4 {
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.facilities-block ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.facilities-block li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.84rem;
  color: var(--text-secondary);
}

.facilities-block li svg {
  color: var(--accent-emerald);
  flex-shrink: 0;
  margin-top: 2px;
}

.callout-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
  margin-top: 2px;
}

.route-cta-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, var(--itk-cyan), var(--itk-emerald));
  color: #041322;
  font-size: 0.84rem;
  font-weight: 700;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.route-cta-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px -10px rgba(6, 182, 212, 0.65);
}

.quick-building-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding-top: 10px;
  border-top: 1px solid var(--border-subtle);
}

.mini-bld-btn {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-card-solid);
  color: var(--text-secondary);
  transition: all var(--transition-fast);
}

.mini-bld-btn.active,
.mini-bld-btn:hover {
  border-color: var(--accent-cyan);
  color: var(--accent-cyan);
}

@media (max-width: 1020px) {
  .map-layout {
    grid-template-columns: 1fr;
  }
}
</style>
