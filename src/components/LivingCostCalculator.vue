<script setup>
import { ref, computed } from 'vue'
import { HOUSING_SCENARIOS, MEAL_STYLES } from '../data/itkData'

const selectedHousingId = ref(HOUSING_SCENARIOS[0].id)
const selectedMealId = ref(MEAL_STYLES[1].id)
const extraSavings = ref(150000)

const currentHousing = computed(
  () => HOUSING_SCENARIOS.find((item) => item.id === selectedHousingId.value) || HOUSING_SCENARIOS[0]
)

const currentMeal = computed(
  () => MEAL_STYLES.find((item) => item.id === selectedMealId.value) || MEAL_STYLES[1]
)

const mealMonthly = computed(() => currentMeal.value.dailyCost * 30)

const totalMonthly = computed(() => {
  const h = currentHousing.value
  return (
    h.rentMonthly +
    h.utilitiesMonthly +
    h.transportMonthly +
    h.studyMiscMonthly +
    mealMonthly.value +
    Number(extraSavings.value || 0)
  )
})

function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount)
}
</script>

<template>
  <section
    class="rounded-xl border border-slate-200 bg-white p-6 transition-colors dark:border-slate-800 dark:bg-slate-900"
  >
    <div class="mb-6">
      <h2 class="text-xl font-bold text-slate-900 dark:text-slate-100">
        Kalkulator Estimasi Biaya Hidup per Bulan
      </h2>
      <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
        Pilih tipe hunian dan pola makan untuk melihat perkiraan kebutuhan bulanan mahasiswa ITK di
        sekitar Karang Joang, Balikpapan.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <!-- Form Input -->
      <div class="space-y-5 lg:col-span-7">
        <div>
          <label class="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
            1. Pilih Lokasi Hunian
          </label>
          <div class="space-y-2">
            <label
              v-for="item in HOUSING_SCENARIOS"
              :key="item.id"
              class="flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-colors"
              :class="
                selectedHousingId === item.id
                  ? 'border-[#00529B] bg-blue-50/50 dark:border-sky-500 dark:bg-sky-950/40'
                  : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/70'
              "
            >
              <input
                v-model="selectedHousingId"
                type="radio"
                name="housing"
                :value="item.id"
                class="mt-1 accent-[#00529B] dark:accent-sky-500"
              />
              <div class="flex-1 text-sm">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="font-semibold text-slate-900 dark:text-slate-100">
                    {{ item.name }}
                  </span>
                  <span class="font-semibold text-[#00529B] dark:text-sky-400">
                    {{ formatRupiah(item.rentMonthly) }}/bln
                  </span>
                </div>
                <p class="text-xs text-slate-500 dark:text-slate-400">{{ item.distanceLabel }}</p>
              </div>
            </label>
          </div>
        </div>

        <div>
          <label
            for="meal-style"
            class="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            2. Pola Makan Harian
          </label>
          <select
            id="meal-style"
            v-model="selectedMealId"
            class="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#00529B] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-sky-500"
          >
            <option v-for="meal in MEAL_STYLES" :key="meal.id" :value="meal.id">
              {{ meal.label }} — {{ formatRupiah(meal.dailyCost) }}/hari
            </option>
          </select>
        </div>

        <div>
          <div class="mb-1.5 flex items-center justify-between text-sm">
            <label for="extra-cost" class="font-semibold text-slate-800 dark:text-slate-200">
              3. Dana Cadangan & Keperluan Pribadi
            </label>
            <span class="font-semibold text-[#00529B] dark:text-sky-400">
              {{ formatRupiah(extraSavings) }}
            </span>
          </div>
          <input
            id="extra-cost"
            v-model.number="extraSavings"
            type="range"
            min="0"
            max="600000"
            step="50000"
            class="w-full accent-[#00529B] dark:accent-sky-500"
          />
          <div class="flex justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Rp0</span>
            <span>Rp300.000</span>
            <span>Rp600.000</span>
          </div>
        </div>
      </div>

      <!-- Ringkasan Hasil -->
      <div
        class="flex flex-col justify-between rounded-xl bg-slate-50 p-5 dark:bg-slate-800/60 lg:col-span-5"
      >
        <div>
          <p
            class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
          >
            Rincian Perkiraan Bulanan
          </p>
          <p class="mt-1 text-3xl font-extrabold text-[#00529B] dark:text-sky-400">
            {{ formatRupiah(totalMonthly) }}
          </p>
          <p class="text-xs text-slate-500 dark:text-slate-400">
            Estimasi per bulan (di luar UKT semester)
          </p>

          <ul
            class="mt-5 space-y-2.5 border-t border-slate-200 pt-4 text-sm dark:border-slate-700"
          >
            <li class="flex justify-between text-slate-700 dark:text-slate-200">
              <span>Sewa Hunian</span>
              <span class="font-semibold">{{ formatRupiah(currentHousing.rentMonthly) }}</span>
            </li>
            <li class="flex justify-between text-slate-700 dark:text-slate-200">
              <span>Makan (30 hari)</span>
              <span class="font-semibold">{{ formatRupiah(mealMonthly) }}</span>
            </li>
            <li class="flex justify-between text-slate-700 dark:text-slate-200">
              <span>Listrik, Internet & Laundry</span>
              <span class="font-semibold">{{ formatRupiah(currentHousing.utilitiesMonthly) }}</span>
            </li>
            <li class="flex justify-between text-slate-700 dark:text-slate-200">
              <span>Transportasi Harian</span>
              <span class="font-semibold">{{ formatRupiah(currentHousing.transportMonthly) }}</span>
            </li>
            <li class="flex justify-between text-slate-700 dark:text-slate-200">
              <span>Kebutuhan Kuliah & Fotokopi</span>
              <span class="font-semibold">{{ formatRupiah(currentHousing.studyMiscMonthly) }}</span>
            </li>
            <li class="flex justify-between text-slate-700 dark:text-slate-200">
              <span>Dana Cadangan</span>
              <span class="font-semibold">{{ formatRupiah(extraSavings) }}</span>
            </li>
          </ul>
        </div>

        <p
          class="mt-5 rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
        >
          <i
            class="fa-solid fa-circle-info mr-1 text-[#00529B] dark:text-sky-400"
            aria-hidden="true"
          ></i>
          {{ currentHousing.note }}
        </p>
      </div>
    </div>
  </section>
</template>
