<script setup>
import { computed } from 'vue'
import {
  Search,
  Sun,
  Moon,
  MapPin,
  GraduationCap,
  Users,
  Compass,
  Sparkles,
  ArrowUpRight,
  Building2,
  Layers
} from 'lucide-vue-next'
import { CAMPUS_META, PERSONAS, NAV_SECTIONS } from '../data/itkData'

const props = defineProps({
  activePersona: { type: String, required: true },
  theme: { type: String, required: true },
  activeSection: { type: String, default: 'campus-map' }
})

const emit = defineEmits(['update:persona', 'toggle-theme', 'open-search', 'jump-section'])

const currentPersona = computed(
  () => PERSONAS.find((p) => p.id === props.activePersona) || PERSONAS[0]
)

const recommendedNavItems = computed(() => {
  const ids = currentPersona.value.recommendedSections
  return ids.map((id) => NAV_SECTIONS.find((s) => s.id === id)).filter(Boolean)
})

function personaIcon(id) {
  if (id === 'calon') return GraduationCap
  if (id === 'mahasiswa') return Compass
  return Users
}
</script>

<template>
  <header class="top-nav">
    <div class="container top-nav-inner">
      <a href="#top" class="brand" @click.prevent="$emit('jump-section', 'top')">
        <span class="brand-emblem" aria-hidden="true">
          <svg viewBox="0 0 40 40" width="34" height="34" fill="none">
            <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#itkGrad)" />
            <path
              d="M11 26V14h3.2v12H11zm5.8-9.3V14h9.6v2.7h-3.2V26H20v-9.3h-3.2zm11.2 9.3V14h3v4.8L34.7 14h3.5l-4.5 5.6L38.5 26h-3.7l-3.8-5.1V26h-3z"
              fill="#041322"
            />
            <defs>
              <linearGradient id="itkGrad" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                <stop stop-color="#22d3ee" />
                <stop offset="0.55" stop-color="#10b981" />
                <stop offset="1" stop-color="#fbbf24" />
              </linearGradient>
            </defs>
          </svg>
        </span>
        <span class="brand-text">
          <strong>Campus Guide ITK</strong>
          <small>Karang Joang • Km. 15 Balikpapan</small>
        </span>
      </a>

      <nav class="nav-links" aria-label="Navigasi Visualisasi">
        <button
          v-for="item in NAV_SECTIONS"
          :key="item.id"
          type="button"
          class="nav-link-btn"
          :class="{ active: activeSection === item.id }"
          @click="$emit('jump-section', item.id)"
        >
          <span class="nav-num mono">{{ item.num }}</span>
          <span>{{ item.label }}</span>
        </button>
      </nav>

      <div class="nav-actions">
        <button
          type="button"
          class="search-trigger"
          title="Cari cepat (Ctrl+K)"
          @click="$emit('open-search')"
        >
          <Search :size="15" />
          <span class="search-placeholder">Cari gedung, prodi, UKM...</span>
          <kbd class="mono">Ctrl K</kbd>
        </button>

        <button
          type="button"
          class="theme-toggle"
          :title="theme === 'dark' ? 'Beralih ke Mode Siang (Light Blueprint)' : 'Beralih ke Mode Malam (Dark Blueprint)'"
          @click="$emit('toggle-theme')"
        >
          <Sun v-if="theme === 'dark'" :size="16" />
          <Moon v-else :size="16" />
          <span class="theme-label">{{ theme === 'dark' ? 'Siang' : 'Malam' }}</span>
        </button>
      </div>
    </div>
  </header>

  <section id="top" class="hero-wrap container">
    <div class="hero-bento bento-card">
      <div class="hero-ambient" aria-hidden="true"></div>

      <div class="hero-top-row">
        <div class="location-pill">
          <MapPin :size="14" />
          <span>{{ CAMPUS_META.address }}</span>
        </div>
        <div class="telemetry-row">
          <span class="kpi-chip"><Layers :size="13" /> 300 Ha Kawasan Hijau</span>
          <span class="kpi-chip"><Building2 :size="13" /> 3 Fakultas • 24 Prodi S1</span>
          <span class="kpi-chip mono">{{ CAMPUS_META.timezone }}</span>
        </div>
      </div>

      <div class="hero-grid">
        <div class="hero-copy">
          <div class="persona-badge" :style="{ '--persona-accent': currentPersona.accent }">
            <Sparkles :size="14" />
            <span>{{ currentPersona.badge }}</span>
          </div>

          <transition name="fade-slide" mode="out-in">
            <div :key="currentPersona.id">
              <h1 class="hero-title">{{ currentPersona.heroTitle }}</h1>
              <p class="hero-subtitle">{{ currentPersona.heroSubtitle }}</p>
            </div>
          </transition>

          <div class="hero-highlights">
            <div
              v-for="item in currentPersona.highlights"
              :key="item.label"
              class="highlight-chip"
            >
              <small>{{ item.label }}</small>
              <strong>{{ item.value }}</strong>
            </div>
          </div>
        </div>

        <div class="persona-switcher-panel">
          <div class="switcher-head">
            <span class="mono switcher-kicker">PERSONA SWITCHER</span>
            <p>Pilih peranmu untuk menyesuaikan tips, sorotan gedung & rekomendasi fitur:</p>
          </div>

          <div class="persona-cards" role="tablist" aria-label="Pilih Peran Pengguna">
            <button
              v-for="p in PERSONAS"
              :key="p.id"
              type="button"
              role="tab"
              :aria-selected="activePersona === p.id"
              class="persona-card-btn"
              :class="{ active: activePersona === p.id }"
              :style="{ '--p-color': p.accent }"
              @click="$emit('update:persona', p.id)"
            >
              <span class="persona-icon-box">
                <component :is="personaIcon(p.id)" :size="18" />
              </span>
              <span class="persona-meta">
                <strong>{{ p.label }}</strong>
                <small>{{ p.shortLabel }}</small>
              </span>
              <span class="active-dot" aria-hidden="true"></span>
            </button>
          </div>

          <div class="recommended-jump">
            <span class="jump-label">Rekomendasi untuk {{ currentPersona.label }}:</span>
            <div class="jump-chips">
              <button
                v-for="sec in recommendedNavItems"
                :key="sec.id"
                type="button"
                class="jump-chip"
                @click="$emit('jump-section', sec.id)"
              >
                <span class="mono">{{ sec.num }}</span>
                <span>{{ sec.label }}</span>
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
.top-nav {
  position: sticky;
  top: 0;
  z-index: 60;
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border-subtle);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.top-nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  min-height: 66px;
  padding-block: 8px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--text-primary);
  flex-shrink: 0;
}

.brand-emblem {
  display: grid;
  place-items: center;
  filter: drop-shadow(0 4px 12px rgba(6, 182, 212, 0.35));
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand-text strong {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 800;
}

.brand-text small {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
  padding: 2px;
}

.nav-links::-webkit-scrollbar {
  display: none;
}

.nav-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.nav-link-btn:hover {
  background: var(--bg-subtle);
  color: var(--text-primary);
}

.nav-link-btn.active {
  background: var(--badge-bg);
  border-color: var(--badge-border);
  color: var(--accent-cyan);
}

.nav-num {
  font-size: 0.7rem;
  opacity: 0.72;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 11px;
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-input);
  color: var(--text-secondary);
  font-size: 0.8rem;
  transition: all var(--transition-fast);
}

.search-trigger:hover {
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.search-trigger kbd {
  font-size: 0.69rem;
  padding: 2px 6px;
  border-radius: 6px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  color: var(--accent-cyan);
}

.theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-subtle);
  color: var(--text-primary);
  font-size: 0.8rem;
  font-weight: 600;
  transition: all var(--transition-fast);
}

.theme-toggle:hover {
  border-color: var(--border-strong);
  color: var(--accent-gold);
}

/* Hero Bento */
.hero-wrap {
  padding-top: 22px;
  padding-bottom: 12px;
}

.hero-bento {
  padding: 26px 28px;
}

.hero-ambient {
  position: absolute;
  inset: -40% -10% auto auto;
  width: 460px;
  height: 460px;
  background: radial-gradient(circle, rgba(6, 182, 212, 0.2), rgba(16, 185, 129, 0.08) 48%, transparent 72%);
  pointer-events: none;
}

.hero-top-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-subtle);
}

.location-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--accent-emerald);
}

.telemetry-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.95fr;
  gap: 24px;
  align-items: stretch;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.persona-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--persona-accent);
  background: rgba(34, 211, 238, 0.1);
  border: 1px solid rgba(34, 211, 238, 0.3);
}

.hero-title {
  font-size: clamp(1.65rem, 3.1vw, 2.48rem);
  font-weight: 800;
  line-height: 1.15;
  background: linear-gradient(125deg, var(--text-primary) 25%, var(--accent-cyan) 70%, var(--accent-emerald) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-subtitle {
  margin-top: 12px;
  font-size: 0.97rem;
  color: var(--text-secondary);
  max-width: 60ch;
}

.hero-highlights {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 4px;
}

.highlight-chip {
  padding: 12px 14px;
  border-radius: var(--radius-md);
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.highlight-chip small {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  font-weight: 600;
}

.highlight-chip strong {
  font-size: 0.88rem;
  color: var(--text-primary);
}

/* Persona Switcher Panel */
.persona-switcher-panel {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  justify-content: space-between;
}

.switcher-kicker {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--accent-gold);
}

.switcher-head p {
  margin-top: 4px;
  font-size: 0.84rem;
  color: var(--text-secondary);
}

.persona-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.persona-card-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  text-align: left;
  padding: 11px 14px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-card-solid);
  color: var(--text-primary);
  transition: all var(--transition-fast);
}

.persona-card-btn:hover {
  border-color: var(--p-color);
  transform: translateX(3px);
}

.persona-card-btn.active {
  border-color: var(--p-color);
  box-shadow: 0 0 0 1px var(--p-color), 0 10px 24px -14px var(--p-color);
}

.persona-icon-box {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: var(--bg-subtle);
  color: var(--p-color);
  flex-shrink: 0;
}

.persona-card-btn.active .persona-icon-box {
  background: var(--p-color);
  color: #041322;
}

.persona-meta {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.persona-meta strong {
  font-size: 0.9rem;
}

.persona-meta small {
  font-size: 0.76rem;
  color: var(--text-muted);
}

.active-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: transparent;
  border: 2px solid var(--border-subtle);
  transition: all var(--transition-fast);
}

.persona-card-btn.active .active-dot {
  background: var(--p-color);
  border-color: var(--p-color);
  box-shadow: 0 0 10px var(--p-color);
}

.recommended-jump {
  border-top: 1px solid var(--border-subtle);
  padding-top: 12px;
}

.jump-label {
  display: block;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.jump-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.jump-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 10px;
  border-radius: 10px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-card-solid);
  color: var(--text-primary);
  font-size: 0.77rem;
  font-weight: 600;
  transition: all var(--transition-fast);
}

.jump-chip:hover {
  border-color: var(--accent-cyan);
  color: var(--accent-cyan);
  transform: translateY(-1px);
}

@media (max-width: 1120px) {
  .nav-links {
    display: none;
  }
}

@media (max-width: 920px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
  .hero-highlights {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .search-placeholder,
  .search-trigger kbd,
  .theme-label {
    display: none;
  }
  .hero-bento {
    padding: 18px;
  }
}
</style>
