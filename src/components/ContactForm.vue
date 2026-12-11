<script setup>
import { ref, reactive } from 'vue'
import { VISIT_TOPICS } from '../data/itkData'

const form = reactive({
  name: '',
  email: '',
  role: 'Calon Mahasiswa',
  topic: VISIT_TOPICS[0],
  visitDate: '',
  message: ''
})

const errors = reactive({
  name: '',
  email: '',
  message: ''
})

const submittedList = ref([])
const successBanner = ref('')

function validate() {
  errors.name = ''
  errors.email = ''
  errors.message = ''

  let valid = true

  if (form.name.trim().length < 3) {
    errors.name = 'Nama lengkap minimal 3 karakter.'
    valid = false
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(form.email.trim())) {
    errors.email = 'Masukkan alamat email yang valid.'
    valid = false
  }

  if (form.message.trim().length < 10) {
    errors.message = 'Tuliskan pertanyaan atau rencana kunjungan minimal 10 karakter.'
    valid = false
  }

  return valid
}

function handleSubmit() {
  successBanner.value = ''
  if (!validate()) return

  const record = {
    id: Date.now(),
    name: form.name.trim(),
    email: form.email.trim(),
    role: form.role,
    topic: form.topic,
    visitDate: form.visitDate || 'Belum ditentukan',
    message: form.message.trim(),
    createdAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  }

  submittedList.value = [record, ...submittedList.value]
  successBanner.value = `Terima kasih, ${record.name}. Pesan untuk topik "${record.topic}" berhasil dicatat.`

  form.name = ''
  form.email = ''
  form.visitDate = ''
  form.message = ''
}
</script>

<template>
  <div
    class="rounded-xl border border-slate-200 bg-white p-6 transition-colors dark:border-slate-800 dark:bg-slate-900"
  >
    <h2 class="text-xl font-bold text-slate-900 dark:text-slate-100">
      Formulir Pertanyaan & Kunjungan Kampus
    </h2>
    <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
      Gunakan formulir berikut untuk mengajukan pertanyaan akademik atau menjadwalkan kunjungan ke
      ULT Gedung A ITK.
    </p>

    <div
      v-if="successBanner"
      class="mt-4 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300"
      role="status"
    >
      <i
        class="fa-solid fa-circle-check mt-0.5 text-emerald-600 dark:text-emerald-400"
        aria-hidden="true"
      ></i>
      <span>{{ successBanner }}</span>
    </div>

    <form class="mt-5 space-y-4" novalidate @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            for="contact-name"
            class="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Nama Lengkap <span class="text-red-500">*</span>
          </label>
          <input
            id="contact-name"
            v-model="form.name"
            type="text"
            placeholder="Contoh: Ahmad Pratama"
            class="w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
            :class="
              errors.name
                ? 'border-red-400 focus:border-red-500 dark:border-red-500'
                : 'border-slate-300 focus:border-[#00529B] dark:border-slate-700 dark:focus:border-sky-500'
            "
          />
          <p v-if="errors.name" class="mt-1 text-xs text-red-600 dark:text-red-400">
            {{ errors.name }}
          </p>
        </div>

        <div>
          <label
            for="contact-email"
            class="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Alamat Email <span class="text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            v-model="form.email"
            type="email"
            placeholder="nama@email.com"
            class="w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
            :class="
              errors.email
                ? 'border-red-400 focus:border-red-500 dark:border-red-500'
                : 'border-slate-300 focus:border-[#00529B] dark:border-slate-700 dark:focus:border-sky-500'
            "
          />
          <p v-if="errors.email" class="mt-1 text-xs text-red-600 dark:text-red-400">
            {{ errors.email }}
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            for="contact-role"
            class="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Status Pengunjung
          </label>
          <select
            id="contact-role"
            v-model="form.role"
            class="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00529B] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-sky-500"
          >
            <option>Calon Mahasiswa</option>
            <option>Mahasiswa ITK</option>
            <option>Orang Tua / Wali</option>
            <option>Guru / Sekolah</option>
            <option>Masyarakat Umum</option>
          </select>
        </div>

        <div>
          <label
            for="contact-topic"
            class="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Topik Keperluan
          </label>
          <select
            id="contact-topic"
            v-model="form.topic"
            class="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00529B] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-sky-500"
          >
            <option v-for="topic in VISIT_TOPICS" :key="topic" :value="topic">
              {{ topic }}
            </option>
          </select>
        </div>

        <div>
          <label
            for="contact-date"
            class="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Rencana Tanggal (Opsional)
          </label>
          <input
            id="contact-date"
            v-model="form.visitDate"
            type="date"
            class="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00529B] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-sky-500"
          />
        </div>
      </div>

      <div>
        <label
          for="contact-message"
          class="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200"
        >
          Pesan atau Pertanyaan <span class="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          v-model="form.message"
          rows="4"
          placeholder="Tuliskan pertanyaan mengenai prodi, fasilitas, asrama, atau rencana kunjungan Anda..."
          class="w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
          :class="
            errors.message
              ? 'border-red-400 focus:border-red-500 dark:border-red-500'
              : 'border-slate-300 focus:border-[#00529B] dark:border-slate-700 dark:focus:border-sky-500'
          "
        ></textarea>
        <p v-if="errors.message" class="mt-1 text-xs text-red-600 dark:text-red-400">
          {{ errors.message }}
        </p>
      </div>

      <button
        type="submit"
        class="inline-flex items-center gap-2 rounded-lg bg-[#00529B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-900 dark:bg-[#0066C0] dark:hover:bg-[#00529B]"
      >
        <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
        <span>Kirim Pesan</span>
      </button>
    </form>

    <!-- Riwayat pesan pada sesi ini -->
    <div
      v-if="submittedList.length > 0"
      class="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800"
    >
      <h3 class="text-sm font-bold text-slate-900 dark:text-slate-100">
        Pesan Terkirim ({{ submittedList.length }})
      </h3>
      <div class="mt-3 space-y-2.5">
        <div
          v-for="item in submittedList"
          :key="item.id"
          class="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm dark:border-slate-700 dark:bg-slate-800/70"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <p class="font-semibold text-slate-900 dark:text-slate-100">
              {{ item.name }}
              <span class="font-normal text-slate-500 dark:text-slate-400">({{ item.role }})</span>
            </p>
            <span class="text-xs text-slate-500 dark:text-slate-400">{{ item.createdAt }} WITA</span>
          </div>
          <p class="mt-0.5 text-xs font-medium text-[#00529B] dark:text-sky-400">
            {{ item.topic }} • Tanggal: {{ item.visitDate }}
          </p>
          <p class="mt-1.5 text-slate-700 dark:text-slate-300">{{ item.message }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
