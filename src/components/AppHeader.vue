<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { NAV_LINKS } from '../data/itkData'
import { useTheme } from '../composables/useTheme'

const route = useRoute()
const mobileMenuOpen = ref(false)
const { isDark, toggleTheme } = useTheme()

watch(
  () => route.path,
  () => {
    mobileMenuOpen.value = false
  }
)
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900/95"
  >
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <!-- Brand / Logo -->
      <RouterLink to="/" class="flex items-center gap-3 text-left">
        <img
          src="/logo.svg"
          alt="Logo Campus Guide ITK"
          class="h-10 w-10 shrink-0 rounded-xl shadow-sm"
        />
        <div class="leading-tight">
          <p class="text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
            Campus Guide ITK
          </p>
          <p class="text-xs text-slate-500 dark:text-slate-400">Institut Teknologi Kalimantan</p>
        </div>
      </RouterLink>

      <!-- Desktop Navigation & Theme Toggle -->
      <div class="hidden items-center gap-2 lg:flex">
        <nav class="flex items-center gap-1" aria-label="Navigasi Utama">
          <RouterLink
            v-for="item in NAV_LINKS"
            :key="item.to"
            :to="item.to"
            class="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
            :class="
              route.path === item.to
                ? 'bg-blue-50 text-[#00529B] dark:bg-sky-950/70 dark:text-sky-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
            "
          >
            <i :class="item.icon" class="text-xs" aria-hidden="true"></i>
            <span>{{ item.label }}</span>
          </RouterLink>
        </nav>

        <button
          type="button"
          class="ml-1 inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          :aria-label="isDark ? 'Ubah ke mode terang' : 'Ubah ke mode gelap'"
          :title="isDark ? 'Mode Terang' : 'Mode Gelap'"
          @click="toggleTheme"
        >
          <i
            :class="isDark ? 'fa-solid fa-sun text-amber-400' : 'fa-solid fa-moon text-[#00529B]'"
            aria-hidden="true"
          ></i>
          <span>{{ isDark ? 'Terang' : 'Gelap' }}</span>
        </button>
      </div>

      <!-- Mobile Actions (Theme Toggle + Menu Button) -->
      <div class="flex items-center gap-2 lg:hidden">
        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          :aria-label="isDark ? 'Ubah ke mode terang' : 'Ubah ke mode gelap'"
          :title="isDark ? 'Mode Terang' : 'Mode Gelap'"
          @click="toggleTheme"
        >
          <i
            :class="isDark ? 'fa-solid fa-sun text-amber-400' : 'fa-solid fa-moon text-[#00529B]'"
            class="text-base"
            aria-hidden="true"
          ></i>
        </button>

        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          :aria-expanded="mobileMenuOpen"
          aria-label="Buka menu navigasi"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <i :class="mobileMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" class="text-lg"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Dropdown -->
    <nav
      v-if="mobileMenuOpen"
      class="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 lg:hidden"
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
              ? 'bg-blue-50 text-[#00529B] dark:bg-sky-950/70 dark:text-sky-300'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
          "
        >
          <i :class="item.icon" class="w-4 text-center text-xs" aria-hidden="true"></i>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </nav>
  </header>
</template>
