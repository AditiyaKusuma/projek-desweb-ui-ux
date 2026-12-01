<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { Search, X, MapPin, GraduationCap, Sparkles, Compass, ArrowRight } from 'lucide-vue-next'
import {
  NAV_SECTIONS,
  CAMPUS_BUILDINGS,
  ALL_PROGRAMS,
  CAMPUS_LIFE_BUBBLES
} from '../data/itkData'

const props = defineProps({
  open: { type: Boolean, required: true }
})

const emit = defineEmits(['close', 'select-result'])

const query = ref('')
const activeIndex = ref(0)
const inputEl = ref(null)

const allItems = computed(() => {
  const sections = NAV_SECTIONS.map((s) => ({
    uid: `sec-${s.id}`,
    type: 'section',
    group: 'Visualisasi',
    title: `${s.num} • ${s.fullTitle}`,
    subtitle: 'Lompat langsung ke panel interaktif',
    targetSection: s.id,
    payload: s.id,
    keywords: `${s.label} ${s.fullTitle} visualisasi`
  }))

  const buildings = CAMPUS_BUILDINGS.map((b) => ({
    uid: `bld-${b.id}`,
    type: 'building',
    group: 'Gedung & Zona',
    title: b.name,
    subtitle: `${b.categoryLabel} • ${b.walkFromGateMin} mnt jalan dari Gerbang Km. 15`,
    targetSection: 'campus-map',
    payload: b.id,
    keywords: `${b.name} ${b.code} ${b.categoryLabel} ${b.facilities.join(' ')}`
  }))

  const programs = ALL_PROGRAMS.map((p) => ({
    uid: `prg-${p.id}`,
    type: 'program',
    group: 'Program Studi S1',
    title: `${p.name} (${p.facultyCode})`,
    subtitle: `${p.building} • ${p.careers.slice(0, 2).join(', ')}`,
    targetSection: 'faculty-sunburst',
    payload: p.id,
    keywords: `${p.name} ${p.facultyCode} ${p.facultyName} ${p.careers.join(' ')} ${p.iknRelevance}`
  }))

  const life = CAMPUS_LIFE_BUBBLES.map((u) => ({
    uid: `ukm-${u.id}`,
    type: 'ukm',
    group: 'UKM, Ormawa & Event',
    title: u.name,
    subtitle: `${u.category} • ${u.location}`,
    targetSection: 'campus-life',
    payload: u.id,
    keywords: `${u.name} ${u.category} ${u.skills.join(' ')} ${u.summary}`
  }))

  return [...sections, ...buildings, ...programs, ...life]
})

const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return allItems.value.slice(0, 14)
  return allItems.value
    .filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    )
    .slice(0, 18)
})

watch(
  () => props.open,
  async (val) => {
    if (val) {
      query.value = ''
      activeIndex.value = 0
      await nextTick()
      inputEl.value?.focus()
    }
  }
)

watch(filteredItems, () => {
  activeIndex.value = 0
})

function onKeydown(e) {
  if (e.key === 'Escape') {
    emit('close')
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (filteredItems.value.length) {
      activeIndex.value = (activeIndex.value + 1) % filteredItems.value.length
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (filteredItems.value.length) {
      activeIndex.value =
        (activeIndex.value - 1 + filteredItems.value.length) % filteredItems.value.length
    }
  } else if (e.key === 'Enter' && filteredItems.value[activeIndex.value]) {
    e.preventDefault()
    choose(filteredItems.value[activeIndex.value])
  }
}

function choose(item) {
  emit('select-result', item)
  emit('close')
}

function iconFor(type) {
  if (type === 'building') return MapPin
  if (type === 'program') return GraduationCap
  if (type === 'ukm') return Sparkles
  return Compass
}
</script>

<template>
  <Teleport to="body">
    <transition name="fade-slide">
      <div
        v-if="open"
        class="modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Quick Search Kampus ITK"
        @click.self="$emit('close')"
        @keydown="onKeydown"
      >
        <div class="modal-sheet">
          <div class="modal-input-row">
            <Search :size="18" class="search-icon" />
            <input
              ref="inputEl"
              v-model="query"
              type="text"
              placeholder="Cari gedung (mis. ULT, Lab Terpadu), prodi (mis. Informatika, Kelautan), UKM, atau visualisasi..."
              autocomplete="off"
            />
            <button type="button" class="close-btn" aria-label="Tutup pencarian" @click="$emit('close')">
              <X :size="16" />
            </button>
          </div>

          <div class="modal-results">
            <div v-if="!filteredItems.length" class="empty-state">
              Tidak ditemukan hasil untuk "<strong>{{ query }}</strong>". Coba kata kunci seperti
              <em>Gedung A</em>, <em>Arsitektur</em>, <em>SPEKTA</em>, atau <em>Dijkstra</em>.
            </div>

            <button
              v-for="(item, idx) in filteredItems"
              :key="item.uid"
              type="button"
              class="result-row"
              :class="{ active: idx === activeIndex }"
              @mouseenter="activeIndex = idx"
              @click="choose(item)"
            >
              <span class="result-icon" :class="`type-${item.type}`">
                <component :is="iconFor(item.type)" :size="16" />
              </span>
              <span class="result-body">
                <strong>{{ item.title }}</strong>
                <small>{{ item.subtitle }}</small>
              </span>
              <span class="result-group mono">{{ item.group }}</span>
              <ArrowRight :size="14" class="result-arrow" />
            </button>
          </div>

          <div class="modal-footer">
            <span><kbd class="mono">↑↓</kbd> Navigasi</span>
            <span><kbd class="mono">Enter</kbd> Buka</span>
            <span><kbd class="mono">Esc</kbd> Tutup</span>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(4, 11, 24, 0.72);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 10vh 16px 24px;
}

.modal-sheet {
  width: min(680px, 100%);
  background: var(--bg-card-solid);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-xl);
  box-shadow: 0 30px 70px -20px rgba(0, 0, 0, 0.75);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-input-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border-subtle);
}

.search-icon {
  color: var(--accent-cyan);
  flex-shrink: 0;
}

.modal-input-row input {
  flex: 1;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-size: 0.96rem;
  outline: none;
}

.modal-input-row input::placeholder {
  color: var(--text-muted);
}

.close-btn {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-subtle);
  color: var(--text-secondary);
  display: grid;
  place-items: center;
}

.modal-results {
  max-height: 56vh;
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.empty-state {
  padding: 28px 18px;
  text-align: center;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.result-row {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  text-align: left;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-primary);
  transition: all 140ms ease;
}

.result-row.active {
  background: var(--bg-subtle);
  border-color: var(--border-strong);
}

.result-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: var(--bg-subtle);
  color: var(--accent-cyan);
}

.result-icon.type-building {
  color: var(--accent-gold);
}
.result-icon.type-program {
  color: var(--accent-emerald);
}
.result-icon.type-ukm {
  color: #f472b6;
}

.result-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.result-body strong {
  font-size: 0.88rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.result-body small {
  font-size: 0.76rem;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.result-group {
  font-size: 0.68rem;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--bg-subtle);
  color: var(--text-secondary);
  flex-shrink: 0;
}

.result-arrow {
  color: var(--text-muted);
  flex-shrink: 0;
}

.modal-footer {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 18px;
  border-top: 1px solid var(--border-subtle);
  font-size: 0.74rem;
  color: var(--text-muted);
}

.modal-footer kbd {
  padding: 2px 5px;
  border-radius: 5px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  margin-right: 4px;
}
</style>
