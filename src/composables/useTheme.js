import { ref } from 'vue'

const STORAGE_KEY = 'itk_theme'

function getInitialDark() {
  if (typeof document === 'undefined') return false
  return document.documentElement.classList.contains('dark')
}

const isDark = ref(getInitialDark())

function applyTheme(dark, persist = true) {
  isDark.value = dark
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', dark)
  }
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
    } catch {
      // ignore storage errors
    }
  }
}

export function useTheme() {
  function toggleTheme() {
    applyTheme(!isDark.value, true)
  }

  function setTheme(mode) {
    applyTheme(mode === 'dark', true)
  }

  return {
    isDark,
    toggleTheme,
    setTheme
  }
}
