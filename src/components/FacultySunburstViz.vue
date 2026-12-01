<script setup>
import { ref, computed, watch } from 'vue'
import {
  Orbit,
  Search,
  Briefcase,
  Building2,
  Landmark,
  ArrowUpRight
} from 'lucide-vue-next'
import { FACULTIES, ALL_PROGRAMS, INTEREST_AXES } from '../data/itkData'

const props = defineProps({
  focusedProgramId: { type: String, default: '' }
})

const emit = defineEmits(['focus-building'])

const searchQuery = ref('')
const activeFaculty = ref('all')
const selectedProgramId = ref('informatika')
const hoveredProgramId = ref('')

watch(
  () => props.focusedProgramId,
  (val) => {
    if (val && ALL_PROGRAMS.some((p) => p.id === val)) {
      selectedProgramId.value = val
      activeFaculty.value = 'all'
      searchQuery.value = ''
    }
  }
)

const selectedProgram = computed(
  () => ALL_PROGRAMS.find((p) => p.id === selectedProgramId.value) || ALL_PROGRAMS[0]
)

const matchingIds = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return new Set(
    ALL_PROGRAMS.filter((p) => {
      const facOk = activeFaculty.value === 'all' || p.facultyId === activeFaculty.value
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.facultyCode.toLowerCase().includes(q) ||
        p.careers.some((c) => c.toLowerCase().includes(q)) ||
        p.iknRelevance.toLowerCase().includes(q)
      return facOk && qOk
    }).map((p) => p.id)
  )
})

const filteredList = computed(() =>
  ALL_PROGRAMS.filter((p) => matchingIds.value.has(p.id))
)

// Geometri Sunburst / Orbital SVG (Center 270, 270)
const CX = 270
const CY = 270

function polar(r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: CX + r * Math.cos(rad),
    y: CY + r * Math.sin(rad)
  }
}

function arcPath(rInner, rOuter, startDeg, endDeg) {
  const p1 = polar(rOuter, startDeg)
  const p2 = polar(rOuter, endDeg)
  const p3 = polar(rInner, endDeg)
  const p4 = polar(rInner, startDeg)
  const largeArc = endDeg - startDeg > 180 ? 1 : 0
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z'
  ].join(' ')
}

const orbitalGeometry = computed(() => {
  const total = ALL_PROGRAMS.length // 24
  const gapFac = 3.2
  const usableDeg = 360 - gapFac * FACULTIES.length
  const degPerProg = usableDeg / total

  let cursor = 0
  const facultyArcs = []
  const programArcs = []

  FACULTIES.forEach((fac) => {
    const span = fac.programs.length * degPerProg
    const facStart = cursor
    const facEnd = cursor + span
    const facMid = (facStart + facEnd) / 2
    const labelPos = polar(112, facMid)

    facultyArcs.push({
      ...fac,
      startDeg: facStart,
      endDeg: facEnd,
      path: arcPath(78, 144, facStart, facEnd),
      labelPos
    })

    fac.programs.forEach((prog, idx) => {
      const pStart = facStart + idx * degPerProg + 0.55
      const pEnd = facStart + (idx + 1) * degPerProg - 0.55
      const pMid = (pStart + pEnd) / 2
      const nodePos = polar(236, pMid)
      const textPos = polar(188, pMid)
      const rotate = pMid > 180 ? pMid - 270 : pMid - 90

      programArcs.push({
        ...prog,
        facultyId: fac.id,
        facultyCode: fac.code,
        facultyColor: fac.color,
        startDeg: pStart,
        endDeg: pEnd,
        midDeg: pMid,
        path: arcPath(152, 224, pStart, pEnd),
        nodePos,
        textPos,
        rotate
      })
    })

    cursor = facEnd + gapFac
  })

  return { facultyArcs, programArcs }
})

function selectFaculty(facId) {
  activeFaculty.value = activeFaculty.value === facId ? 'all' : facId
  if (activeFaculty.value !== 'all') {
    const first = ALL_PROGRAMS.find((p) => p.facultyId === facId)
    if (first) selectedProgramId.value = first.id
  }
}
</script>

<template>
  <section id="faculty-sunburst" class="section-anchor bento-card">
    <div class="section-header">
      <div>
        <span class="section-eyebrow"><Orbit :size="13" /> Visualisasi 02 • 3 Fakultas • 24 Prodi S1</span>
        <h2 class="section-title">Diagram Sunburst / Orbital Fakultas &amp; Program Studi</h2>
        <p class="section-subtitle">
          Eksplorasi seluruh program studi S1 di FSTI, FRTI, dan FPB. Klik segmen orbital atau cari prodi untuk melihat prospek karier, relevansi IKN, dan gedung kuliahnya.
        </p>
      </div>

      <div class="search-controls">
        <div class="search-box">
          <Search :size="15" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari prodi atau karier (mis. AI, IKN, Kapal)..."
          />
        </div>
        <div class="pill-group">
          <button
            type="button"
            class="pill-btn"
            :class="{ active: activeFaculty === 'all' }"
            @click="activeFaculty = 'all'"
          >
            Semua (24)
          </button>
          <button
            v-for="fac in FACULTIES"
            :key="fac.id"
            type="button"
            class="pill-btn"
            :class="{ active: activeFaculty === fac.id }"
            @click="selectFaculty(fac.id)"
          >
            <span class="dot" :style="{ background: fac.color }"></span>
            <span>{{ fac.code }} ({{ fac.programs.length }})</span>
          </button>
        </div>
      </div>
    </div>

    <div class="sunburst-layout">
      <!-- Diagram SVG Sunburst Orbital -->
      <div class="sunburst-stage">
        <svg
          viewBox="0 0 540 540"
          class="sunburst-svg"
          role="img"
          aria-label="Diagram Sunburst 3 Fakultas dan 24 Program Studi S1 ITK"
        >
          <!-- Cincin orbital dekoratif -->
          <circle :cx="CX" :cy="CY" r="248" fill="none" stroke="var(--svg-grid)" stroke-dasharray="4 6" />
          <circle :cx="CX" :cy="CY" r="148" fill="none" stroke="var(--svg-grid)" />

          <!-- Cincin Dalam: 3 Fakultas -->
          <g v-for="fac in orbitalGeometry.facultyArcs" :key="fac.id">
            <path
              :d="fac.path"
              :fill="fac.color"
              :fill-opacity="activeFaculty === 'all' || activeFaculty === fac.id ? 0.28 : 0.08"
              :stroke="fac.color"
              :stroke-width="activeFaculty === fac.id ? 2.4 : 1.2"
              class="fac-arc"
              @click="selectFaculty(fac.id)"
            />
            <text
              :x="fac.labelPos.x"
              :y="fac.labelPos.y - 3"
              text-anchor="middle"
              class="fac-label"
              :fill="fac.color"
            >
              {{ fac.code }}
            </text>
            <text
              :x="fac.labelPos.x"
              :y="fac.labelPos.y + 11"
              text-anchor="middle"
              class="fac-sub mono"
            >
              {{ fac.programs.length }} Prodi
            </text>
          </g>

          <!-- Cincin Luar: 24 Program Studi -->
          <g
            v-for="prog in orbitalGeometry.programArcs"
            :key="prog.id"
            class="prog-wedge-group"
            :class="{
              selected: selectedProgramId === prog.id,
              dimmed: !matchingIds.has(prog.id)
            }"
            role="button"
            tabindex="0"
            :aria-label="`${prog.name} (${prog.facultyCode})`"
            @mouseenter="hoveredProgramId = prog.id"
            @mouseleave="hoveredProgramId = ''"
            @click="selectedProgramId = prog.id"
            @keydown.enter.prevent="selectedProgramId = prog.id"
          >
            <path
              :d="prog.path"
              :fill="prog.facultyColor"
              :fill-opacity="
                selectedProgramId === prog.id
                  ? 0.92
                  : hoveredProgramId === prog.id
                  ? 0.62
                  : 0.22
              "
              :stroke="prog.facultyColor"
              :stroke-width="selectedProgramId === prog.id ? 2.2 : 0.9"
              class="prog-arc"
            />
            <circle
              :cx="prog.nodePos.x"
              :cy="prog.nodePos.y"
              :r="selectedProgramId === prog.id ? 6 : 3.4"
              :fill="selectedProgramId === prog.id ? '#ffffff' : prog.facultyColor"
              :stroke="prog.facultyColor"
              stroke-width="1.5"
            />
            <text
              :x="prog.textPos.x"
              :y="prog.textPos.y"
              text-anchor="middle"
              dominant-baseline="middle"
              :transform="`rotate(${prog.rotate} ${prog.textPos.x} ${prog.textPos.y})`"
              class="prog-arc-label"
              :class="{ 'is-dark-ink': selectedProgramId === prog.id }"
            >
              {{ prog.shortName.length > 13 ? prog.shortName.slice(0, 12) + '…' : prog.shortName }}
            </text>
          </g>

          <!-- Inti Tengah ITK -->
          <circle
            :cx="CX"
            :cy="CY"
            r="70"
            fill="var(--bg-card-solid)"
            stroke="var(--border-strong)"
            stroke-width="2"
          />
          <text :x="CX" :y="CY - 18" text-anchor="middle" class="center-kicker mono">
            {{ selectedProgram.facultyCode }}
          </text>
          <text :x="CX" :y="CY + 4" text-anchor="middle" class="center-title">
            {{ selectedProgram.shortName.length > 14 ? selectedProgram.shortName.slice(0, 14) + '…' : selectedProgram.shortName }}
          </text>
          <text :x="CX" :y="CY + 24" text-anchor="middle" class="center-sub mono">
            {{ filteredList.length }} / 24 Prodi
          </text>
        </svg>
      </div>

      <!-- Panel Detail Prodi & Daftar Cepat -->
      <div class="program-panel">
        <transition name="fade-slide" mode="out-in">
          <div :key="selectedProgram.id" class="program-card">
            <div class="program-head">
              <span
                class="fac-badge mono"
                :style="{ borderColor: selectedProgram.facultyColor, color: selectedProgram.facultyColor }"
              >
                {{ selectedProgram.facultyCode }} • {{ selectedProgram.facultyName }}
              </span>
              <span class="degree-chip mono">Sarjana (S1)</span>
            </div>

            <h3 class="program-title">{{ selectedProgram.name }}</h3>
            <p class="program-desc">{{ selectedProgram.summary }}</p>

            <div class="info-row">
              <div class="info-box">
                <div class="info-box-head">
                  <Building2 :size="15" />
                  <span>Lokasi Gedung Kuliah</span>
                </div>
                <strong>{{ selectedProgram.building }}</strong>
                <button
                  type="button"
                  class="link-map-btn"
                  @click="$emit('focus-building', selectedProgram.buildingId)"
                >
                  <span>Lihat di Peta 2.5D</span>
                  <ArrowUpRight :size="13" />
                </button>
              </div>

              <div class="info-box ikn-box">
                <div class="info-box-head">
                  <Landmark :size="15" />
                  <span>Relevansi IKN &amp; Kalimantan</span>
                </div>
                <p>{{ selectedProgram.iknRelevance }}</p>
              </div>
            </div>

            <div class="careers-section">
              <h4><Briefcase :size="14" /> Prospek Karier Utama</h4>
              <div class="career-chips">
                <span v-for="c in selectedProgram.careers" :key="c" class="career-chip">
                  {{ c }}
                </span>
              </div>
            </div>

            <!-- Profil Kekuatan 6 Dimensi Prodi -->
            <div class="mini-vector">
              <h4>Profil Fokus Keilmuan</h4>
              <div class="vector-bars">
                <div v-for="ax in INTEREST_AXES" :key="ax.key" class="vec-row">
                  <span class="vec-label">{{ ax.short }}</span>
                  <div class="vec-track">
                    <div
                      class="vec-fill"
                      :style="{
                        width: `${selectedProgram.interestVector[ax.key]}%`,
                        background: selectedProgram.facultyColor
                      }"
                    ></div>
                  </div>
                  <span class="vec-val mono">{{ selectedProgram.interestVector[ax.key] }}</span>
                </div>
              </div>
            </div>
          </div>
        </transition>

        <!-- Daftar Chip Prodi Hasil Filter -->
        <div class="program-chip-list">
          <div class="list-head">
            <span>Pilih Cepat Program Studi ({{ filteredList.length }})</span>
          </div>
          <div class="chips-scroll">
            <button
              v-for="p in filteredList"
              :key="p.id"
              type="button"
              class="prodi-chip"
              :class="{ active: selectedProgramId === p.id }"
              :style="{ '--f-col': p.facultyColor }"
              @click="selectedProgramId = p.id"
            >
              <span class="chip-dot"></span>
              <span>{{ p.name }}</span>
            </button>
            <p v-if="!filteredList.length" class="no-prodi">
              Tidak ada prodi yang cocok dengan kata kunci "{{ searchQuery }}".
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.search-controls {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  width: min(330px, 100%);
  border-radius: 12px;
  background: var(--bg-input);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
}

.search-box input {
  flex: 1;
  border: none;
  background: transparent;
  color: var(--text-primary);
  font-size: 0.84rem;
  outline: none;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.sunburst-layout {
  display: grid;
  grid-template-columns: 1fr 1.12fr;
  gap: 20px;
  align-items: start;
}

.sunburst-stage {
  display: grid;
  place-items: center;
  padding: 10px;
  border-radius: var(--radius-lg);
  background: var(--svg-surface);
  border: 1px solid var(--border-subtle);
}

.sunburst-svg {
  width: 100%;
  max-width: 500px;
  height: auto;
  overflow: visible;
}

.fac-arc {
  cursor: pointer;
  transition: fill-opacity 200ms ease;
}

.fac-arc:hover {
  fill-opacity: 0.42;
}

.fac-label {
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 800;
  pointer-events: none;
}

.fac-sub {
  font-size: 9.5px;
  fill: var(--text-secondary);
  pointer-events: none;
}

.prog-wedge-group {
  cursor: pointer;
  transition: opacity 200ms ease;
}

.prog-wedge-group.dimmed {
  opacity: 0.16;
}

.prog-arc {
  transition: fill-opacity 180ms ease, stroke-width 180ms ease;
}

.prog-arc-label {
  font-size: 8.1px;
  font-weight: 700;
  fill: var(--text-primary);
  pointer-events: none;
}

.prog-arc-label.is-dark-ink {
  fill: #041322;
}

.center-kicker {
  font-size: 11px;
  font-weight: 700;
  fill: var(--accent-cyan);
}

.center-title {
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 800;
  fill: var(--text-primary);
}

.center-sub {
  font-size: 10px;
  fill: var(--text-muted);
}

/* Program Panel */
.program-panel {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.program-card {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.program-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.fac-badge {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid;
  background: var(--bg-card-solid);
}

.degree-chip {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 4px 9px;
  border-radius: 8px;
  background: var(--bg-card-solid);
  color: var(--text-secondary);
}

.program-title {
  font-size: 1.38rem;
  font-weight: 800;
  color: var(--text-primary);
}

.program-desc {
  font-size: 0.89rem;
  color: var(--text-secondary);
}

.info-row {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 10px;
}

.info-box {
  background: var(--bg-card-solid);
  border: 1px solid var(--border-subtle);
  border-radius: 14px;
  padding: 12px 13px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.info-box-head {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--accent-cyan);
}

.ikn-box .info-box-head {
  color: var(--accent-emerald);
}

.info-box strong {
  font-size: 0.88rem;
  color: var(--text-primary);
}

.info-box p {
  font-size: 0.82rem;
  color: var(--text-secondary);
  line-height: 1.48;
}

.link-map-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  align-self: flex-start;
  margin-top: 2px;
  padding: 4px 8px;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background: var(--badge-bg);
  color: var(--accent-cyan);
  font-size: 0.74rem;
  font-weight: 600;
}

.careers-section h4,
.mini-vector h4 {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.career-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.career-chip {
  font-size: 0.8rem;
  font-weight: 600;
  padding: 5px 11px;
  border-radius: 999px;
  background: var(--bg-card-solid);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
}

.vector-bars {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px 14px;
}

.vec-row {
  display: grid;
  grid-template-columns: 76px 1fr 26px;
  align-items: center;
  gap: 8px;
}

.vec-label {
  font-size: 0.74rem;
  color: var(--text-secondary);
}

.vec-track {
  height: 6px;
  border-radius: 999px;
  background: var(--bg-card-solid);
  overflow: hidden;
}

.vec-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 320ms ease;
}

.vec-val {
  font-size: 0.72rem;
  color: var(--text-muted);
  text-align: right;
}

.program-chip-list {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 12px 14px;
}

.list-head {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-muted);
  margin-bottom: 9px;
}

.chips-scroll {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  max-height: 145px;
  overflow-y: auto;
}

.prodi-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-card-solid);
  color: var(--text-secondary);
  font-size: 0.77rem;
  font-weight: 600;
  transition: all var(--transition-fast);
}

.prodi-chip:hover,
.prodi-chip.active {
  border-color: var(--f-col);
  color: var(--text-primary);
}

.prodi-chip.active {
  box-shadow: 0 0 0 1px var(--f-col);
}

.chip-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--f-col);
}

.no-prodi {
  font-size: 0.82rem;
  color: var(--text-muted);
}

@media (max-width: 1040px) {
  .sunburst-layout {
    grid-template-columns: 1fr;
  }
  .search-controls {
    align-items: flex-start;
  }
}

@media (max-width: 620px) {
  .info-row,
  .vector-bars {
    grid-template-columns: 1fr;
  }
}
</style>
