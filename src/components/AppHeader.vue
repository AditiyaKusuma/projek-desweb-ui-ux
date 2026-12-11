<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { NAV_LINKS } from '../data/itkData'

const route = useRoute()
const mobileMenuOpen = ref(false)

watch(
  () => route.path,
  () => {
    mobileMenuOpen.value = false
  }
)
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
      <!-- Brand / Logo -->
      <RouterLink to="/" class="flex items-center gap-3 text-left">
        <div
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#00529B] font-bold text-white"
        >
          ITK
        </div>
        <div class="leading-tight">
          <p class="text-sm font-bold text-slate-900 sm:text-base">Panduan Kampus ITK</p>
          <p class="text-xs text-slate-500">Institut Teknologi Kalimantan</p>
        </div>
      </RouterLink>

      <!-- Desktop Navigation -->
      <nav class="hidden items-center gap-1 lg:flex" aria-label="Navigasi Utama">
        <RouterLink
          v-for="item in NAV_LINKS"
          :key="item.to"
          :to="item.to"
          class="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          :class="
            route.path === item.to
              ? 'bg-blue-50 text-[#00529B]'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          "
        >
          <i :class="item.icon" class="text-xs" aria-hidden="true"></i>
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>

      <!-- Mobile Menu Button -->
      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden"
        :aria-expanded="mobileMenuOpen"
        aria-label="Buka menu navigasi"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <i :class="mobileMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" class="text-lg"></i>
      </button>
    </div>

    <!-- Mobile Navigation Dropdown -->
    <nav
      v-if="mobileMenuOpen"
      class="border-t border-slate-200 bg-white px-4 py-3 lg:hidden"
      aria-label="Navigasi Mobile"
    >
      <div class="flex flex-col gap-1">
        <RouterLink
          v-for="item in NAV_LINKS"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
          :class="
            route.path === item.to
              ? 'bg-blue-50 text-[#00529B]'
              : 'text-slate-700 hover:bg-slate-100'
          "
        >
          <i :class="item.icon" class="w-4 text-center text-xs" aria-hidden="true"></i>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </nav>
  </header>
</template>
