<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { MapPin, Keyboard, ArrowUp } from 'lucide-vue-next'
import { CAMPUS_META, NAV_SECTIONS } from './data/itkData'

import NavbarHero from './components/NavbarHero.vue'
import QuickSearchModal from './components/QuickSearchModal.vue'
import CampusMapViz from './components/CampusMapViz.vue'
import FacultySunburstViz from './components/FacultySunburstViz.vue'
import InterestRadarViz from './components/InterestRadarViz.vue'
import RouteSimulatorViz from './components/RouteSimulatorViz.vue'
import DailyRhythmViz from './components/DailyRhythmViz.vue'
import CampusLifeBubbleViz from './components/CampusLifeBubbleViz.vue'
import AdaptationTimelineViz from './components/AdaptationTimelineViz.vue'
import LivingCostChartViz from './components/LivingCostChartViz.vue'

const THEME_KEY = 'campus_guide_itk_theme_v1'
const PERSONA_KEY = 'campus_guide_itk_persona_v1'

const theme = ref('dark')
const activePersona = ref('calon')
const searchOpen = ref(false)
const activeSection = ref('campus-map')

// Cross-component deep-link triggers
const focusedBuildingId = ref('')
const focusedProgramId = ref('')
const focusedUkmId = ref('')
const routeTargetBuildingId = ref('')

let observer = null

function applyTheme(nextTheme) {
  theme.value = nextTheme
  document.documentElement.setAttribute('data-theme', nextTheme)
  try {
    localStorage.setItem(THEME_KEY, nextTheme)
  } catch {
    // ignore storage errors
  }
}

function toggleTheme() {
  applyTheme(theme.value === 'dark' ? 'light' : 'dark')
}

function setPersona(nextPersona) {
  activePersona.value = nextPersona
  try {
    localStorage.setItem(PERSONA_KEY, nextPersona)
  } catch {
    // ignore storage errors
  }
}

function jumpToSection(sectionId) {
  if (sectionId === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(sectionId)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    activeSection.value = sectionId
  }
}

async function handleSearchSelect(item) {
  if (item.type === 'building') {
    focusedBuildingId.value = ''
    await nextTick()
    focusedBuildingId.value = item.payload
  } else if (item.type === 'program') {
    focusedProgramId.value = ''
    await nextTick()
    focusedProgramId.value = item.payload
  } else if (item.type === 'ukm') {
    focusedUkmId.value = ''
    await nextTick()
    focusedUkmId.value = item.payload
  }
  jumpToSection(item.targetSection)
}

async function handleFocusBuilding(buildingId) {
  focusedBuildingId.value = ''
  await nextTick()
  focusedBuildingId.value = buildingId
  jumpToSection('campus-map')
}

async function handleRouteToBuilding(buildingId) {
  routeTargetBuildingId.value = ''
  await nextTick()
  routeTargetBuildingId.value = buildingId
  jumpToSection('route-simulator')
}

async function handleOpenProgram(programId) {
  focusedProgramId.value = ''
  await nextTick()
  focusedProgramId.value = programId
  jumpToSection('faculty-sunburst')
}

function onGlobalKeydown(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    searchOpen.value = !searchOpen.value
  }
}

onMounted(() => {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY)
    if (savedTheme === 'light' || savedTheme === 'dark') {
      applyTheme(savedTheme)
    } else {
      applyTheme('dark')
    }
    const savedPersona = localStorage.getItem(PERSONA_KEY)
    if (savedPersona === 'calon' || savedPersona === 'mahasiswa' || savedPersona === 'umum') {
      activePersona.value = savedPersona
    }
  } catch {
    applyTheme('dark')
  }

  window.addEventListener('keydown', onGlobalKeydown)

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible[0]?.target?.id) {
        activeSection.value = visible[0].target.id
      }
    },
    { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
  )

  NAV_SECTIONS.forEach((sec) => {
    const el = document.getElementById(sec.id)
    if (el) observer.observe(el)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKeydown)
  observer?.disconnect()
})
</script>

<template>
  <div class="app-shell">
    <NavbarHero
      :active-persona="activePersona"
      :theme="theme"
      :active-section="activeSection"
      @update:persona="setPersona"
      @toggle-theme="toggleTheme"
      @open-search="searchOpen = true"
      @jump-section="jumpToSection"
    />

    <main class="container main-dashboard">
      <!-- 1. Peta Kampus Interaktif 2.5D -->
      <CampusMapViz
        :active-persona="activePersona"
        :focused-building-id="focusedBuildingId"
        @route-to-building="handleRouteToBuilding"
      />

      <!-- 2. Diagram Sunburst / Orbital Fakultas & 24 Program Studi -->
      <FacultySunburstViz
        :focused-program-id="focusedProgramId"
        @focus-building="handleFocusBuilding"
      />

      <!-- 3. Radar Kecocokan Minat & Rekomendasi Prodi -->
      <InterestRadarViz @open-program="handleOpenProgram" />

      <!-- 4. Simulator Rute & Waktu Tempuh Antar Gedung (Dijkstra) -->
      <RouteSimulatorViz :target-building-id="routeTargetBuildingId" />

      <!-- 5. Ritme Harian & Kepadatan Lokasi Kampus -->
      <DailyRhythmViz :active-persona="activePersona" />

      <!-- 6. Peta Gelembung Ekosistem UKM, Ormawa & Event -->
      <CampusLifeBubbleViz :focused-ukm-id="focusedUkmId" />

      <!-- 7. Linimasa & Checklist Adaptasi Mahasiswa Baru -->
      <AdaptationTimelineViz />

      <!-- 8. Analitik Estimasi Biaya Hidup & Hunian Sekitar Karang Joang -->
      <LivingCostChartViz />
    </main>

    <footer class="container site-footer">
      <div class="footer-bento bento-card">
        <div class="footer-left">
          <strong>Campus Guide ITK — Institut Teknologi Kalimantan</strong>
          <p class="footer-addr">
            <MapPin :size="14" />
            <span>{{ CAMPUS_META.address }}</span>
          </p>
          <small class="footer-note">
            Aplikasi frontend-only lokal (Vue 3 + Vite). Seluruh data kampus bersifat panduan informatif terstruktur di sisi klien dengan penyimpanan progres lokal via <code class="mono">localStorage</code>.
          </small>
        </div>

        <div class="footer-actions">
          <button type="button" class="pill-btn" @click="searchOpen = true">
            <Keyboard :size="14" />
            <span>Quick Search (Ctrl+K)</span>
          </button>
          <button type="button" class="pill-btn" @click="jumpToSection('top')">
            <ArrowUp :size="14" />
            <span>Kembali ke Atas</span>
          </button>
        </div>
      </div>
    </footer>

    <QuickSearchModal
      :open="searchOpen"
      @close="searchOpen = false"
      @select-result="handleSearchSelect"
    />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 12px;
  padding-bottom: 36px;
}

.site-footer {
  padding-bottom: 36px;
}

.footer-bento {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 20px 24px;
}

.footer-left {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.footer-left strong {
  font-family: var(--font-display);
  font-size: 1rem;
  color: var(--text-primary);
}

.footer-addr {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.84rem;
  color: var(--accent-emerald);
}

.footer-note {
  font-size: 0.78rem;
  color: var(--text-muted);
  max-width: 72ch;
}

.footer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
