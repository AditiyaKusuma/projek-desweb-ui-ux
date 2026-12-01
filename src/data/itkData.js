// Data Terstruktur Kampus Institut Teknologi Kalimantan (ITK)
// Alamat: Jl. Soekarno-Hatta Km. 15, Karang Joang, Kec. Balikpapan Utara, Balikpapan

export const CAMPUS_META = {
  name: 'Institut Teknologi Kalimantan',
  shortName: 'ITK',
  tagline: 'Specta! — Unggul dalam Teknologi untuk Pembangunan Berkelanjutan Kalimantan & IKN',
  address: 'Jl. Soekarno-Hatta Km. 15, Karang Joang, Balikpapan Utara, Kalimantan Timur 76127',
  areaHa: 300,
  facultiesCount: 3,
  programsCount: 24,
  coordinates: '1.1502° S, 116.8617° E',
  timezone: 'WITA (UTC+8)'
}

export const PERSONAS = [
  {
    id: 'calon',
    label: 'Calon Mahasiswa',
    shortLabel: 'Siswa SMA/SMK',
    badge: 'Mode Eksplorasi Prodi & Karier',
    accent: '#22d3ee',
    heroTitle: 'Temukan Prodi Masa Depanmu di Jantung Inovasi Kalimantan',
    heroSubtitle:
      'Jelajahi 24 Program Studi S1 ITK yang selaras dengan pembangunan IKN Nusantara, uji kecocokan minatmu di Radar Prodi, dan intip kehidupan mahasiswa serta biaya hidup Karang Joang.',
    highlights: [
      { label: 'Fokus Utama', value: 'Radar Minat & 24 Prodi S1' },
      { label: 'Wajib Cek', value: 'Biaya Asrama vs Kos Km. 15' },
      { label: 'Koneksi Karier', value: 'IKN, Energi, Maritim & Tech' }
    ],
    recommendedSections: ['faculty-sunburst', 'interest-radar', 'living-cost', 'campus-life']
  },
  {
    id: 'mahasiswa',
    label: 'Mahasiswa ITK',
    shortLabel: 'Maba & Aktif',
    badge: 'Mode Navigasi & Adaptasi Kampus',
    accent: '#34d399',
    heroTitle: 'Navigasi Cerdas 300 Ha Kampus Karang Joang Setiap Hari',
    heroSubtitle:
      'Hitung rute tercepat antar Gedung E–G dan Lab Terpadu, hindari jam puncak kantin & ULT, pantau checklist adaptasi Maba (tersimpan otomatis), dan temukan UKM serta komunitas risetmu.',
    highlights: [
      { label: 'Fokus Utama', value: 'Rute Dijkstra & Jam Padat' },
      { label: 'Wajib Cek', value: 'Checklist Adaptasi 4 Tahap' },
      { label: 'Komunitas', value: 'SPEKTA, KM ITK & UKM Riset' }
    ],
    recommendedSections: ['campus-map', 'route-simulator', 'daily-rhythm', 'adaptation-timeline']
  },
  {
    id: 'umum',
    label: 'Masyarakat Umum',
    shortLabel: 'Tamu & Orang Tua',
    badge: 'Mode Kunjungan & Layanan Publik',
    accent: '#fbbf24',
    heroTitle: 'Selamat Datang di Kampus Hijau ITK Karang Joang, Balikpapan',
    heroSubtitle:
      'Panduan praktis akses dari Jl. Soekarno-Hatta Km. 15 menuju Unit Layanan Terpadu (Gedung A), Masjid Al-Fatih, jam kunjungan paling lengang, serta gambaran aman lingkungan hunian mahasiswa.',
    highlights: [
      { label: 'Tujuan Utama', value: 'ULT Gedung A & Masjid Al-Fatih' },
      { label: 'Jam Nyaman', value: '08:00–10:30 & 13:30–15:30 WITA' },
      { label: 'Info Orang Tua', value: 'Estimasi Biaya & Asrama ITK' }
    ],
    recommendedSections: ['campus-map', 'daily-rhythm', 'route-simulator', 'living-cost']
  }
]

export const NAV_SECTIONS = [
  { id: 'campus-map', num: '01', label: 'Peta 2.5D', fullTitle: 'Peta Kampus Interaktif 2.5D' },
  { id: 'faculty-sunburst', num: '02', label: 'Fakultas & Prodi', fullTitle: 'Diagram Orbital Fakultas & Prodi' },
  { id: 'interest-radar', num: '03', label: 'Radar Minat', fullTitle: 'Radar Kecocokan Minat & Rekomendasi Prodi' },
  { id: 'route-simulator', num: '04', label: 'Simulator Rute', fullTitle: 'Simulator Rute & Waktu Tempuh (Dijkstra)' },
  { id: 'daily-rhythm', num: '05', label: 'Ritme Harian', fullTitle: 'Ritme Harian & Kepadatan Lokasi' },
  { id: 'campus-life', num: '06', label: 'UKM & Ormawa', fullTitle: 'Peta Gelembung UKM, Ormawa & Event' },
  { id: 'adaptation-timeline', num: '07', label: 'Adaptasi Maba', fullTitle: 'Linimasa & Checklist Adaptasi Maba' },
  { id: 'living-cost', num: '08', label: 'Biaya Hidup', fullTitle: 'Analitik Biaya Hidup & Hunian Karang Joang' }
]

// =========================================================================
// 1. PETA KAMPUS 2.5D & 4. GRAF RUTE DIJKSTRA
// =========================================================================
export const BUILDING_CATEGORIES = [
  { id: 'all', label: 'Semua Zona', color: '#22d3ee' },
  { id: 'kuliah', label: 'Gedung Kuliah & ULT', color: '#38bdf8' },
  { id: 'lab', label: 'Laboratorium', color: '#34d399' },
  { id: 'fasilitas', label: 'Fasilitas & Asrama', color: '#fbbf24' },
  { id: 'akses', label: 'Gerbang & Akses', color: '#f472b6' }
]

export const CAMPUS_BUILDINGS = [
  {
    id: 'gerbang',
    code: 'GATE',
    name: 'Gerbang Utama Km. 15',
    shortName: 'Gerbang Km. 15',
    category: 'akses',
    categoryLabel: 'Gerbang & Akses',
    walkFromGateMin: 0,
    distanceFromGateM: 0,
    shuttleStop: true,
    hours: '24 Jam (Pos Keamanan Aktif)',
    floors: 'Pos Security & Halte Utama',
    mapPos: { x: 130, y: 390, w: 66, d: 34, h: 24 },
    graphPos: { x: 85, y: 260 },
    color: '#f472b6',
    summary:
      'Pintu masuk utama kawasan 300 Ha ITK dari jalur poros Jl. Soekarno-Hatta Km. 15 Balikpapan–Samarinda, lengkap dengan halte shuttle dan jalur hijau menuju inti kampus.',
    facilities: [
      'Pos Keamanan & Informasi Tamu',
      'Halte Shuttle Kampus & Drop-off Ojek Online',
      'Jalur Pedestrian Teduh & Area Parkir Tamu Awal',
      'Akses Langsung Angkutan Poros Balikpapan Utara'
    ],
    personaTips: {
      calon: 'Saat datang survei kampus atau ujian mandiri, sisakan waktu ekstra 15 menit karena lalu lintas truk logistik di Km. 15 cukup padat di jam pagi.',
      mahasiswa: 'Manfaatkan halte shuttle di dekat gerbang saat hujan atau ketika mengejar kelas pukul 07.30 di Gedung E–G.',
      umum: 'Pengunjung umum wajib melapor singkat di pos keamanan dan dapat langsung mengikuti penunjuk jalan menuju Gedung A (ULT).'
    }
  },
  {
    id: 'gedung-a',
    code: 'GD-A',
    name: 'Gedung A / ULT & Perpustakaan',
    shortName: 'Gedung A (ULT)',
    category: 'kuliah',
    categoryLabel: 'Gedung Kuliah & ULT',
    walkFromGateMin: 6,
    distanceFromGateM: 420,
    shuttleStop: true,
    hours: '07.30 – 16.30 WITA (Perpustakaan s.d. 18.00)',
    floors: '4 Lantai — Rektorat, ULT & Perpustakaan',
    mapPos: { x: 270, y: 315, w: 96, d: 52, h: 52 },
    graphPos: { x: 225, y: 215 },
    color: '#38bdf8',
    summary:
      'Ikon utama dan pusat administrasi ITK yang menaungi Rektorat, Unit Layanan Terpadu (ULT), ruang sidang utama, dan Perpustakaan ITK.',
    facilities: [
      'Unit Layanan Terpadu (Akademik, UKT, Beasiswa & Humas)',
      'Perpustakaan Pusat & Co-Working Space AC',
      'Auditorium & Ruang Rapat Pimpinan',
      'Area Parkir Utama & Plaza Bendera'
    ],
    personaTips: {
      calon: 'Ingin bertanya jalur masuk SNBP/SNBT/Mandiri atau melihat brosur resmi prodi? Kunjungi loket ULT di lantai dasar Gedung A.',
      mahasiswa: 'Datang ke ULT sebelum pukul 10.00 WITA agar antrean legalisir/surat aktif cepat. Perpustakaan lantai atas sangat nyaman untuk nugas & cari jurnal.',
      umum: 'Ini titik tujuan pertama untuk tamu instansi dan orang tua. Tersedia ruang tunggu ber-AC dan akses ramah pengunjung di lantai 1.'
    }
  },
  {
    id: 'gedung-bcd',
    code: 'B/C/D',
    name: 'Kompleks Gedung B, C & D',
    shortName: 'Gedung B/C/D',
    category: 'kuliah',
    categoryLabel: 'Gedung Kuliah & ULT',
    walkFromGateMin: 9,
    distanceFromGateM: 640,
    shuttleStop: true,
    hours: '07.00 – 19.00 WITA',
    floors: '3–4 Lantai per Gedung — Ruang Kelas & Studio',
    mapPos: { x: 425, y: 245, w: 112, d: 58, h: 48 },
    graphPos: { x: 390, y: 155 },
    color: '#06b6d4',
    summary:
      'Gugus gedung perkuliahan inti, ruang dosen jurusan, studio perancangan, serta ruang laboratorium komputer dasar bagi FSTI, FRTI, dan FPB.',
    facilities: [
      'Ruang Kelas Multimedia & Seminar Prodi',
      'Ruang Dosen & Sekretariat Jurusan',
      'Studio Gambar Arsitektur, PWK & DKV',
      'Koridor Penghubung Teduh & Dispenser Air Minum'
    ],
    personaTips: {
      calon: 'Di sini kamu bisa merasakan langsung atmosfer kuliah teknik dan melihat poster karya tugas akhir mahasiswa di koridor gedung.',
      mahasiswa: 'Cek kode ruang di SIAKAD (contoh: B-204 atau C-301) minimal H-1 agar tidak salah naik tangga saat perpindahan kelas 10 menit.',
      umum: 'Area ini aktif digunakan perkuliahan pada Senin–Jumat; mohon menjaga ketenangan saat melintas di sekitar koridor kelas.'
    }
  },
  {
    id: 'gedung-efg',
    code: 'E/F/G',
    name: 'Gedung Kuliah Terpadu E, F & G',
    shortName: 'Gedung E/F/G',
    category: 'kuliah',
    categoryLabel: 'Gedung Kuliah & ULT',
    walkFromGateMin: 12,
    distanceFromGateM: 860,
    shuttleStop: true,
    hours: '07.00 – 19.30 WITA',
    floors: '4 Lantai — Kuliah Bersama & Ruang Besar',
    mapPos: { x: 595, y: 210, w: 124, d: 62, h: 58 },
    graphPos: { x: 565, y: 120 },
    color: '#22d3ee',
    summary:
      'Kawasan gedung kuliah modern berkapasitas besar yang menjadi pusat Tahap Persiapan Bersama (TPB), kuliah umum lintas fakultas, dan ruang kelas komputasi.',
    facilities: [
      'Ruang Kuliah Kapasitas Besar (60–120 Kursi)',
      'Laboratorium Komputer & Jaringan',
      'Gazebo Diskusi & Wi-Fi Kampus Berkecepatan Tinggi',
      'Akses Lift & Jalur Difabel'
    ],
    personaTips: {
      calon: 'Mahasiswa baru di tahun pertama (semester 1–2) akan paling sering kuliah Kalkulus, Fisika Dasar, dan Pengantar Teknologi di kompleks ini.',
      mahasiswa: 'Pukul 09.30–11.30 WITA adalah jam tersibuk di E/F/G. Bawa botol tumbler dan berangkat 12 menit lebih awal dari gerbang.',
      umum: 'Sering menjadi lokasi seminar nasional, olimpiade SMA/SMK, dan acara SPEKTA ITK. Parkir luas tersedia di sisi selatan gedung.'
    }
  },
  {
    id: 'lab-terpadu',
    code: 'LAB 1&2',
    name: 'Laboratorium Terpadu 1 & 2',
    shortName: 'Lab Terpadu 1 & 2',
    category: 'lab',
    categoryLabel: 'Laboratorium',
    walkFromGateMin: 14,
    distanceFromGateM: 980,
    shuttleStop: true,
    hours: '07.30 – 18.30 WITA (Praktikum Terjadwal)',
    floors: '3 Lantai & Workshop Riset Terapan',
    mapPos: { x: 705, y: 318, w: 112, d: 60, h: 46 },
    graphPos: { x: 675, y: 255 },
    color: '#10b981',
    summary:
      'Pusat praktikum rekayasa, pengujian material, fluida, kimia, pangan, lingkungan, kelautan, hingga manufaktur & robotika berstandar K3 industri.',
    facilities: [
      'Lab Fisika, Kimia, Material & Metalurgi',
      'Workshop Teknik Mesin, Manufaktur & Robotika',
      'Lab Uji Struktur Sipil, Lingkungan & Pangan',
      'Ruang Safety Briefing K3 & Penyimpanan APD'
    ],
    personaTips: {
      calon: 'ITK sangat kuat di pembelajaran berbasis praktikum nyata! Banyak riset energi terbarukan, kapal, dan material IKN lahir di gedung ini.',
      mahasiswa: 'Wajib membawa jas lab, sepatu tertutup, dan modul praktikum. Datang 15 menit sebelum jadwal responsi agar tidak kena penalti.',
      umum: 'Kunjungan sekolah atau mitra industri ke Lab Terpadu memerlukan pendampingan Humas/Laboran demi keselamatan kerja (K3).'
    }
  },
  {
    id: 'masjid',
    code: 'MASJID',
    name: 'Masjid Al-Fatih ITK',
    shortName: 'Masjid Al-Fatih',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas & Asrama',
    walkFromGateMin: 7,
    distanceFromGateM: 490,
    shuttleStop: false,
    hours: '04.30 – 21.30 WITA',
    floors: '2 Lantai — Area Shalat Luas & Selasar Teduh',
    mapPos: { x: 255, y: 455, w: 86, d: 52, h: 40 },
    graphPos: { x: 240, y: 345 },
    color: '#f59e0b',
    summary:
      'Pusat ibadah dan kegiatan kerohanian yang asri dengan sirkulasi udara alami, dikelilingi pepohonan hijau Karang Joang.',
    facilities: [
      'Ruang Shalat Utama Berkapasitas Besar',
      'Area Wudhu Terpisah & Bersih',
      'Selasar Teduh untuk Istirahat & Kajian',
      'Sekretariat Kegiatan Kerohanian & Sosial'
    ],
    personaTips: {
      calon: 'Suasana tenang dan angin sepoi-sepoi di selasar Masjid Al-Fatih membuat tempat ini jadi titik rehat favorit saat berkunjung ke ITK.',
      mahasiswa: 'Ideal untuk shalat berjamaah, rehat antar kelas siang, dan ikut kajian atau kegiatan mentoring keagamaan.',
      umum: 'Orang tua dan tamu dapat beristirahat dengan nyaman di selasar masjid sambil menunggu jadwal kegiatan atau anak selesai ujian.'
    }
  },
  {
    id: 'kantin-lapangan',
    code: 'KANTIN',
    name: 'Kantin & Lapangan Outdoor',
    shortName: 'Kantin & Lapangan',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas & Asrama',
    walkFromGateMin: 10,
    distanceFromGateM: 710,
    shuttleStop: true,
    hours: '07.00 – 19.00 WITA',
    floors: 'Foodcourt Terbuka + Lapangan Multi-Olahraga',
    mapPos: { x: 465, y: 405, w: 108, d: 56, h: 28 },
    graphPos: { x: 445, y: 300 },
    color: '#fbbf24',
    summary:
      'Titik temu sosial terhangat mahasiswa ITK: deretan tenant kuliner terjangkau dengan pembayaran QRIS, bersebelahan dengan lapangan basket, futsal, dan voli.',
    facilities: [
      '20+ Tenant Makanan & Minuman Mahasiswa (Rp12rb–Rp22rb)',
      'Area Duduk Teduh & Colokan Listrik',
      'Lapangan Basket, Futsal & Voli Outdoor',
      'Titik Kumpul Latihan UKM Sore Hari'
    ],
    personaTips: {
      calon: 'Harga makanan di kantin ramah kantong mahasiswa dan hampir semua tenant sudah menerima QRIS.',
      mahasiswa: 'Hindari jam puncak 12.00–13.00 WITA jika jeda kuliahmu singkat; datang pukul 11.30 atau 13.15 jauh lebih lega. Sore hari ramai latihan UKM!',
      umum: 'Tempat terbaik mencicipi suasana hidup kampus dan menikmati makan siang santai tanpa harus keluar gerbang Km. 15.'
    }
  },
  {
    id: 'asrama',
    code: 'ASRAMA',
    name: 'Asrama Mahasiswa ITK',
    shortName: 'Asrama Mahasiswa',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas & Asrama',
    walkFromGateMin: 15,
    distanceFromGateM: 1090,
    shuttleStop: true,
    hours: '24 Jam (Akses Penghuni & Pembina Asrama)',
    floors: 'Gedung Hunian Putra & Putri Terpisah',
    mapPos: { x: 755, y: 462, w: 102, d: 54, h: 50 },
    graphPos: { x: 690, y: 370 },
    color: '#a78bfa',
    summary:
      'Kompleks hunian terpadu di dalam kawasan kampus bagi mahasiswa baru (khususnya penerima KIP-K dan perantau luar Balikpapan) yang aman dan hemat biaya.',
    facilities: [
      'Kamar Furnished (Kasur, Lemari & Meja Belajar)',
      'Ruang Belajar Bersama & Wi-Fi Asrama',
      'Keamanan 24 Jam & Pembinaan Karakter Maba',
      'Dekat Halte Shuttle Menuju Gedung Kuliah'
    ],
    personaTips: {
      calon: 'Pilihan hunian paling hemat dan aman untuk tahun pertama perantau! Kamu langsung punya teman lintas prodi sejak minggu pertama.',
      mahasiswa: 'Gunakan shuttle pagi dari Asrama ke Gedung E–G atau bersepeda 5 menit lewat jalur selatan melewati Kantin.',
      umum: 'Orang tua tidak perlu khawatir soal keamanan karena asrama berada di dalam area kampus dengan pengawasan pembina dan satpam 24 jam.'
    }
  }
]

// Graf jalur antar gedung untuk Dijkstra Shortest Path Simulator
export const CAMPUS_GRAPH_EDGES = [
  {
    from: 'gerbang',
    to: 'gedung-a',
    distanceM: 420,
    shuttle: true,
    terrain: 'Jalan aspal utama lebar & landai, teduh pepohonan di sisi trotoar.'
  },
  {
    from: 'gerbang',
    to: 'masjid',
    distanceM: 490,
    shuttle: false,
    terrain: 'Jalur selatan asri sedikit menanjak landai menuju selasar masjid.'
  },
  {
    from: 'gedung-a',
    to: 'gedung-bcd',
    distanceM: 250,
    shuttle: true,
    terrain: 'Koridor plaza utama datar dan rindang; rute pejalan kaki tersibuk.'
  },
  {
    from: 'gedung-a',
    to: 'masjid',
    distanceM: 240,
    shuttle: false,
    terrain: 'Jalur paving pintas melintasi taman tengah kampus.'
  },
  {
    from: 'gedung-a',
    to: 'kantin-lapangan',
    distanceM: 360,
    shuttle: false,
    terrain: 'Trotoar langsung menuju area foodcourt, cukup terik saat tengah hari.'
  },
  {
    from: 'gedung-bcd',
    to: 'gedung-efg',
    distanceM: 260,
    shuttle: true,
    terrain: 'Jalur boulevard akademik dengan kanopi sebagian dan halte shuttle.'
  },
  {
    from: 'gedung-bcd',
    to: 'kantin-lapangan',
    distanceM: 220,
    shuttle: false,
    terrain: 'Akses tangga & jalur pendek favorit mahasiswa saat istirahat siang.'
  },
  {
    from: 'gedung-efg',
    to: 'lab-terpadu',
    distanceM: 270,
    shuttle: true,
    terrain: 'Jalan beraspal mulus sedikit menurun ke zona workshop & lab.'
  },
  {
    from: 'gedung-efg',
    to: 'kantin-lapangan',
    distanceM: 310,
    shuttle: true,
    terrain: 'Jalur penghubung plaza olahraga dan gedung kuliah besar.'
  },
  {
    from: 'masjid',
    to: 'kantin-lapangan',
    distanceM: 280,
    shuttle: false,
    terrain: 'Jalur hijau santai melintasi tepi lapangan outdoor.'
  },
  {
    from: 'kantin-lapangan',
    to: 'lab-terpadu',
    distanceM: 330,
    shuttle: true,
    terrain: 'Jalan lingkar timur; cocok untuk sepeda, motor, dan shuttle.'
  },
  {
    from: 'kantin-lapangan',
    to: 'asrama',
    distanceM: 410,
    shuttle: true,
    terrain: 'Jalur selatan menuju hunian asrama dengan kontur sedikit berbukit.'
  },
  {
    from: 'lab-terpadu',
    to: 'asrama',
    distanceM: 290,
    shuttle: true,
    terrain: 'Rute ring-road timur yang langsung menghubungkan Lab Terpadu dan Asrama.'
  }
]

// =========================================================================
// 2. DIAGRAM ORBITAL FAKULTAS & 24 PRODI S1 + 3. RADAR MINAT
// =========================================================================
export const INTEREST_AXES = [
  { key: 'logicCoding', label: 'Logika & Coding', short: 'Logika/Code' },
  { key: 'physicsMech', label: 'Fisika & Mesin', short: 'Fisika/Mesin' },
  { key: 'designSpace', label: 'Desain & Ruang', short: 'Desain/Ruang' },
  { key: 'maritimeNature', label: 'Maritim & Alam', short: 'Maritim/Alam' },
  { key: 'businessData', label: 'Bisnis & Data', short: 'Bisnis/Data' },
  { key: 'industrySystem', label: 'Industri & Sistem', short: 'Industri/Sys' }
]

export const INTEREST_PRESETS = [
  {
    id: 'smart-city',
    label: 'Arsitek Smart City IKN',
    values: { logicCoding: 55, physicsMech: 50, designSpace: 95, maritimeNature: 75, businessData: 45, industrySystem: 60 }
  },
  {
    id: 'ai-software',
    label: 'Software & AI Builder',
    values: { logicCoding: 96, physicsMech: 35, designSpace: 45, maritimeNature: 25, businessData: 82, industrySystem: 65 }
  },
  {
    id: 'maritime-energy',
    label: 'Engineer Maritim & Energi',
    values: { logicCoding: 45, physicsMech: 90, designSpace: 45, maritimeNature: 95, businessData: 35, industrySystem: 72 }
  },
  {
    id: 'data-business',
    label: 'Data Scientist & Bisnis',
    values: { logicCoding: 80, physicsMech: 30, designSpace: 40, maritimeNature: 25, businessData: 96, industrySystem: 75 }
  },
  {
    id: 'industry-ops',
    label: 'Manufaktur, K3 & Logistik',
    values: { logicCoding: 50, physicsMech: 78, designSpace: 35, maritimeNature: 45, businessData: 72, industrySystem: 96 }
  }
]

export const FACULTIES = [
  {
    id: 'fsti',
    code: 'FSTI',
    name: 'Fakultas Sains dan Teknologi Informasi',
    shortName: 'Sains & Teknologi Informasi',
    color: '#22d3ee',
    secondaryColor: '#0284c7',
    description:
      'Memadukan fondasi sains murni, analitika data, komputasi cerdas, bisnis digital, dan rekayasa elektro untuk menopang transformasi digital Kalimantan & IKN.',
    programs: [
      {
        id: 'matematika',
        name: 'Matematika',
        shortName: 'Matematika',
        building: 'Gedung B/C & E/F/G',
        buildingId: 'gedung-bcd',
        summary: 'Pemodelan matematika terapan, optimasi, komputasi ilmiah, dan analisis kuantitatif industri.',
        careers: ['Quantitative Analyst', 'Operations Research Specialist', 'Data Modeler', 'Peneliti & Akademisi'],
        iknRelevance: 'Optimasi jaringan transportasi pintar, pemodelan hidrologi, dan simulasi sistem energi IKN.',
        interestVector: { logicCoding: 88, physicsMech: 55, designSpace: 25, maritimeNature: 30, businessData: 86, industrySystem: 68 }
      },
      {
        id: 'fisika',
        name: 'Fisika',
        shortName: 'Fisika',
        building: 'Gedung B/C & Lab Terpadu',
        buildingId: 'lab-terpadu',
        summary: 'Instrumentasi cerdas, fisika material, geofisika kebumian, serta energi baru dan terbarukan.',
        careers: ['Instrumentation Engineer', 'Geophysicist Energi', 'R&D Material Fungsional', 'Renewable Energy Analyst'],
        iknRelevance: 'Pengembangan sensor lingkungan pintar, solar cell, dan eksplorasi geofisika di Kalimantan Timur.',
        interestVector: { logicCoding: 62, physicsMech: 95, designSpace: 30, maritimeNature: 72, businessData: 40, industrySystem: 62 }
      },
      {
        id: 'statistika',
        name: 'Statistika',
        shortName: 'Statistika',
        building: 'Gedung B/C & E/F/G',
        buildingId: 'gedung-bcd',
        summary: 'Sains data, inferensi statistik, machine learning analitik, dan survei kebijakan berbasis bukti.',
        careers: ['Data Scientist', 'Statistician BPS/Pemerintah', 'BI & Risk Analyst', 'Machine Learning Analyst'],
        iknRelevance: 'Analitik demografi, evaluasi pembangunan sosial-ekonomi, dan big data tata kelola IKN.',
        interestVector: { logicCoding: 84, physicsMech: 30, designSpace: 25, maritimeNature: 30, businessData: 96, industrySystem: 65 }
      },
      {
        id: 'aktuaria',
        name: 'Ilmu Aktuaria',
        shortName: 'Ilmu Aktuaria',
        building: 'Gedung E/F/G',
        buildingId: 'gedung-efg',
        summary: 'Matematika keuangan, manajemen risiko asuransi, dana pensiun, dan valuasi proyek investasi.',
        careers: ['Aktuaris Profesional', 'Financial Risk Manager', 'Investment Analyst', 'Underwriting Specialist'],
        iknRelevance: 'Pemodelan risiko pembiayaan infrastruktur hijau dan jaminan sosial kawasan ekonomi baru Kalimantan.',
        interestVector: { logicCoding: 74, physicsMech: 22, designSpace: 20, maritimeNature: 20, businessData: 98, industrySystem: 66 }
      },
      {
        id: 'informatika',
        name: 'Informatika',
        shortName: 'Informatika',
        building: 'Gedung E/F/G & Lab Komputasi',
        buildingId: 'gedung-efg',
        summary: 'Rekayasa perangkat lunak, kecerdasan buatan (AI), keamanan siber, cloud computing, dan IoT.',
        careers: ['Software Engineer', 'AI / ML Engineer', 'Cybersecurity Specialist', 'Cloud & DevOps Architect'],
        iknRelevance: 'Pembangunan sistem Smart City IKN, e-government, dan digitalisasi industri migas/tambang Balikpapan.',
        interestVector: { logicCoding: 98, physicsMech: 40, designSpace: 45, maritimeNature: 22, businessData: 76, industrySystem: 72 }
      },
      {
        id: 'sistem-informasi',
        name: 'Sistem Informasi',
        shortName: 'Sistem Informasi',
        building: 'Gedung B/C & E/F/G',
        buildingId: 'gedung-bcd',
        summary: 'Integrasi teknologi informasi dengan proses bisnis, tata kelola TI, UX, dan sistem enterprise.',
        careers: ['System Analyst', 'Product Manager', 'ERP & IT Consultant', 'UI/UX Researcher'],
        iknRelevance: 'Integrasi layanan publik digital, transformasi ERP BUMN energi, dan manajemen data korporasi Kaltim.',
        interestVector: { logicCoding: 85, physicsMech: 25, designSpace: 58, maritimeNature: 22, businessData: 90, industrySystem: 80 }
      },
      {
        id: 'bisnis-digital',
        name: 'Bisnis Digital',
        shortName: 'Bisnis Digital',
        building: 'Gedung E/F/G',
        buildingId: 'gedung-efg',
        summary: 'Kewirausahaan teknologi, digital marketing, e-commerce, fintech, dan strategi produk digital.',
        careers: ['Digital Product Strategist', 'Startup Founder', 'Growth Marketer', 'Business Development Tech'],
        iknRelevance: 'Mendorong ekosistem UMKM digital Borneo, pariwisata cerdas, dan startup logistik regional.',
        interestVector: { logicCoding: 62, physicsMech: 18, designSpace: 64, maritimeNature: 25, businessData: 96, industrySystem: 70 }
      },
      {
        id: 'teknik-elektro',
        name: 'Teknik Elektro',
        shortName: 'Teknik Elektro',
        building: 'Gedung B/C & Lab Terpadu',
        buildingId: 'lab-terpadu',
        summary: 'Sistem tenaga listrik, otomasi kendali, robotika, telekomunikasi, dan mikrokontroler IoT.',
        careers: ['Electrical Power Engineer', 'Automation & PLC Engineer', 'IoT Hardware Engineer', 'Telecom Specialist'],
        iknRelevance: 'Pengembangan Smart Grid 100% energi terbarukan IKN serta otomasi kilang dan pabrik di Balikpapan.',
        interestVector: { logicCoding: 78, physicsMech: 88, designSpace: 35, maritimeNature: 40, businessData: 38, industrySystem: 82 }
      }
    ]
  },
  {
    id: 'frti',
    code: 'FRTI',
    name: 'Fakultas Rekayasa dan Teknologi Industri',
    shortName: 'Rekayasa & Teknologi Industri',
    color: '#34d399',
    secondaryColor: '#059669',
    description:
      'Tulang punggung hilirisasi industri Kalimantan: manufaktur, proses kimia, material, rantai pasok logistik, keselamatan kerja (K3), hingga inovasi pangan.',
    programs: [
      {
        id: 'teknik-mesin',
        name: 'Teknik Mesin',
        shortName: 'Teknik Mesin',
        building: 'Gedung B/C & Lab Terpadu',
        buildingId: 'lab-terpadu',
        summary: 'Konversi energi, perancangan mekanikal, manufaktur presisi, alat berat, dan pemeliharaan mesin.',
        careers: ['Mechanical Engineer', 'Maintenance & Reliability Engineer', 'HVAC & Energy Engineer', 'CAD/CAE Designer'],
        iknRelevance: 'Sangat dicari perusahaan migas, kilang Balikpapan, alat berat pertambangan, dan energi hijau.',
        interestVector: { logicCoding: 48, physicsMech: 98, designSpace: 58, maritimeNature: 45, businessData: 32, industrySystem: 84 }
      },
      {
        id: 'teknik-kimia',
        name: 'Teknik Kimia',
        shortName: 'Teknik Kimia',
        building: 'Gedung B/C & Lab Terpadu',
        buildingId: 'lab-terpadu',
        summary: 'Rekayasa proses industri petrokimia, biofuel sawit, pengolahan air, dan teknologi hijau.',
        careers: ['Process Engineer Kilang', 'Petrochemical Specialist', 'Bioenergy & Oleochemical Engineer', 'Quality Process Lead'],
        iknRelevance: 'Hilirisasi sawit menjadi biodiesel/avtur hijau, industri pupuk Bontang, dan kilang migas Kaltim.',
        interestVector: { logicCoding: 45, physicsMech: 84, designSpace: 25, maritimeNature: 68, businessData: 42, industrySystem: 86 }
      },
      {
        id: 'teknik-industri',
        name: 'Teknik Industri',
        shortName: 'Teknik Industri',
        building: 'Gedung E/F/G',
        buildingId: 'gedung-efg',
        summary: 'Optimasi sistem manufaktur & jasa, ergonomi, manajemen mutu, dan efisiensi rantai nilai.',
        careers: ['Industrial Engineer', 'Supply Chain Manager', 'Operational Excellence Lead', 'Project Management Officer'],
        iknRelevance: 'Perancangan sistem operasional kawasan industri Kaltim dan efisiensi proyek konstruksi raksasa IKN.',
        interestVector: { logicCoding: 62, physicsMech: 58, designSpace: 42, maritimeNature: 28, businessData: 86, industrySystem: 98 }
      },
      {
        id: 'teknik-material',
        name: 'Teknik Material & Metalurgi',
        shortName: 'Material & Metalurgi',
        building: 'Lab Terpadu 1 & 2',
        buildingId: 'lab-terpadu',
        summary: 'Rekayasa logam, korosi, polimer, komposit, dan pengolahan mineral strategis (hilirisasi).',
        careers: ['Metallurgist', 'Corrosion & Inspection Engineer', 'Materials R&D Engineer', 'QA/QC Welding Specialist'],
        iknRelevance: 'Hilirisasi nikel/bauksit/batubara Kalimantan serta proteksi korosi pipa migas & struktur maritim.',
        interestVector: { logicCoding: 40, physicsMech: 92, designSpace: 32, maritimeNature: 64, businessData: 35, industrySystem: 84 }
      },
      {
        id: 'teknik-logistik',
        name: 'Teknik Logistik',
        shortName: 'Teknik Logistik',
        building: 'Gedung E/F/G',
        buildingId: 'gedung-efg',
        summary: 'Manajemen rantai pasok, pergudangan cerdas, distribusi multimoda, dan logistik pelabuhan.',
        careers: ['Supply Chain & Logistics Engineer', 'Warehouse Systems Planner', 'Freight & Port Operations', 'Procurement Analyst'],
        iknRelevance: 'Balikpapan adalah gerbang logistik utama IKN dan ALKI II; kebutuhan ahli rantai pasok sangat tinggi.',
        interestVector: { logicCoding: 58, physicsMech: 42, designSpace: 36, maritimeNature: 52, businessData: 88, industrySystem: 96 }
      },
      {
        id: 'rekayasa-keselamatan',
        name: 'Rekayasa Keselamatan',
        shortName: 'Rekayasa Keselamatan',
        building: 'Gedung B/C & Lab Terpadu',
        buildingId: 'gedung-bcd',
        summary: 'Keselamatan proses industri (Process Safety), manajemen risiko bencana, K3, dan fire engineering.',
        careers: ['HSE / Safety Engineer', 'Process Safety Specialist', 'Fire & Risk Auditor', 'Emergency Response Planner'],
        iknRelevance: 'Standar wajib zero-accident di proyek infrastruktur IKN, kilang migas, pertambangan, dan pelabuhan.',
        interestVector: { logicCoding: 44, physicsMech: 72, designSpace: 38, maritimeNature: 60, businessData: 54, industrySystem: 95 }
      },
      {
        id: 'teknologi-pangan',
        name: 'Teknologi Pangan',
        shortName: 'Teknologi Pangan',
        building: 'Lab Terpadu 1 & 2',
        buildingId: 'lab-terpadu',
        summary: 'Pengolahan pangan lokal Borneo, keamanan pangan, mikrobiologi, nutrisi, dan pengemasan modern.',
        careers: ['Food Technologist', 'QA/QC & Halal Auditor', 'Product R&D Pangan', 'Food Safety Consultant'],
        iknRelevance: 'Kemandirian pangan kawasan penyangga IKN dan hilirisasi komoditas agro & hasil perikanan Kaltim.',
        interestVector: { logicCoding: 35, physicsMech: 52, designSpace: 44, maritimeNature: 78, businessData: 60, industrySystem: 78 }
      }
    ]
  },
  {
    id: 'fpb',
    code: 'FPB',
    name: 'Fakultas Pembangunan Berkelanjutan',
    shortName: 'Pembangunan Berkelanjutan',
    color: '#fbbf24',
    secondaryColor: '#d97706',
    description:
      'Mencetak perancang kota rimba berkelanjutan, infrastruktur tangguh, desain kreatif, pelestarian lingkungan, dan kekuatan teknologi maritim Nusantara.',
    programs: [
      {
        id: 'teknik-sipil',
        name: 'Teknik Sipil',
        shortName: 'Teknik Sipil',
        building: 'Gedung B/C & Lab Terpadu',
        buildingId: 'gedung-bcd',
        summary: 'Perancangan struktur gedung, jembatan, jalan, geoteknik, dan sumber daya air berkelanjutan.',
        careers: ['Structural Engineer', 'Civil Project Manager', 'Geotechnical Specialist', 'Infrastructure Consultant'],
        iknRelevance: 'Garda terdepan pembangunan jalan tol, bendungan, jembatan Pulau Balang, dan gedung pemerintahan IKN.',
        interestVector: { logicCoding: 45, physicsMech: 82, designSpace: 78, maritimeNature: 62, businessData: 45, industrySystem: 78 }
      },
      {
        id: 'pwk',
        name: 'Perencanaan Wilayah & Kota',
        shortName: 'PWK',
        building: 'Gedung B/C (Studio)',
        buildingId: 'gedung-bcd',
        summary: 'Tata ruang wilayah, perancangan kota hijau (forest city), transportasi perkotaan, dan pemetaan GIS.',
        careers: ['Urban & Regional Planner', 'GIS Spatial Analyst', 'Smart City Policy Consultant', 'Property Development Planner'],
        iknRelevance: 'Langsung bersentuhan dengan konsep Forest City IKN Nusantara dan penataan wilayah penyangga Kalimantan.',
        interestVector: { logicCoding: 52, physicsMech: 32, designSpace: 92, maritimeNature: 78, businessData: 68, industrySystem: 65 }
      },
      {
        id: 'arsitektur',
        name: 'Arsitektur',
        shortName: 'Arsitektur',
        building: 'Gedung B/C (Studio)',
        buildingId: 'gedung-bcd',
        summary: 'Desain bangunan tropis berkelanjutan, green building, lanskap, dan arsitektur vernakular Borneo.',
        careers: ['Arsitek Profesional', 'Green Building Designer', 'Interior & Landscape Architect', 'BIM Specialist'],
        iknRelevance: 'Merancang bangunan hemat energi berkarakter tropis lembap Kalimantan untuk kawasan inti IKN.',
        interestVector: { logicCoding: 38, physicsMech: 48, designSpace: 99, maritimeNature: 66, businessData: 42, industrySystem: 48 }
      },
      {
        id: 'dkv',
        name: 'Desain Komunikasi Visual',
        shortName: 'DKV',
        building: 'Gedung B/C & Studio Kreatif',
        buildingId: 'gedung-bcd',
        summary: 'Branding, ilustrasi, motion graphics, media interaktif, dan komunikasi visual budaya & digital.',
        careers: ['Brand & Art Director', 'UI/UX Visual Designer', 'Motion & Multimedia Creator', 'Creative Agency Lead'],
        iknRelevance: 'Mengangkat identitas visual ekonomi kreatif, pariwisata Borneo, dan komunikasi publik era digital.',
        interestVector: { logicCoding: 44, physicsMech: 16, designSpace: 98, maritimeNature: 40, businessData: 66, industrySystem: 36 }
      },
      {
        id: 'teknik-lingkungan',
        name: 'Teknik Lingkungan',
        shortName: 'Teknik Lingkungan',
        building: 'Gedung B/C & Lab Terpadu',
        buildingId: 'lab-terpadu',
        summary: 'Pengelolaan air bersih, pengolahan limbah, AMDAL, pengendalian pencemaran, dan ekonomi sirkular.',
        careers: ['Environmental Engineer', 'AMDAL & ESG Specialist', 'Water Treatment Engineer', 'Sustainability Consultant'],
        iknRelevance: 'Menjaga keseimbangan ekosistem hutan tropis, reklamasi tambang, dan target Net Zero Carbon IKN.',
        interestVector: { logicCoding: 38, physicsMech: 58, designSpace: 56, maritimeNature: 95, businessData: 44, industrySystem: 74 }
      },
      {
        id: 'teknik-perkapalan',
        name: 'Teknik Perkapalan',
        shortName: 'Teknik Perkapalan',
        building: 'Gedung E/F/G & Lab Terpadu',
        buildingId: 'gedung-efg',
        summary: 'Desain lambung kapal, hidrodinamika, konstruksi galangan, dan reparasi armada laut.',
        careers: ['Naval Architect', 'Shipyard Production Engineer', 'Marine Surveyor (BKI)', 'Offshore Vessel Designer'],
        iknRelevance: 'Mendukung industri galangan kapal Samarinda–Balikpapan dan armada logistik sungai-laut Kalimantan.',
        interestVector: { logicCoding: 50, physicsMech: 92, designSpace: 70, maritimeNature: 94, businessData: 36, industrySystem: 74 }
      },
      {
        id: 'teknik-kelautan',
        name: 'Teknik Kelautan',
        shortName: 'Teknik Kelautan',
        building: 'Gedung E/F/G & Lab Terpadu',
        buildingId: 'lab-terpadu',
        summary: 'Bangunan lepas pantai (offshore), rekayasa pelabuhan, perlindungan pantai, dan energi laut.',
        careers: ['Offshore Structural Engineer', 'Port & Coastal Engineer', 'Subsea Pipeline Specialist', 'Ocean Energy Researcher'],
        iknRelevance: 'Pengembangan pelabuhan Teluk Balikpapan, anjungan migas Selat Makassar, dan mitigasi abrasi pesisir.',
        interestVector: { logicCoding: 44, physicsMech: 88, designSpace: 62, maritimeNature: 98, businessData: 34, industrySystem: 70 }
      },
      {
        id: 'teknik-sistem-perkapalan',
        name: 'Teknik Sistem Perkapalan',
        shortName: 'Sistem Perkapalan',
        building: 'Gedung E/F/G & Lab Terpadu',
        buildingId: 'lab-terpadu',
        summary: 'Sistem propulsi, permesinan kapal, perpipaan maritim, kelistrikan kapal, dan efisiensi bahan bakar.',
        careers: ['Marine Systems Engineer', 'Ship Superintendent', 'Piping & Machinery Designer', 'Offshore Energy Engineer'],
        iknRelevance: 'Modernisasi kapal ramah lingkungan dan operasional armada pendukung migas lepas pantai Kalimantan.',
        interestVector: { logicCoding: 52, physicsMech: 94, designSpace: 44, maritimeNature: 90, businessData: 36, industrySystem: 82 }
      },
      {
        id: 'teknik-transportasi-laut',
        name: 'Teknik Transportasi Laut',
        shortName: 'Transportasi Laut',
        building: 'Gedung E/F/G',
        buildingId: 'gedung-efg',
        summary: 'Manajemen pelayaran, ekonomi maritim, operasional terminal pelabuhan, dan jaringan tol laut.',
        careers: ['Port Operations Planner', 'Maritime Logistics Analyst', 'Shipping Line Manager', 'Sea Transport Consultant'],
        iknRelevance: 'Mengoptimalkan konektivitas maritim ALKI II, pelabuhan Kariangau, dan distribusi bahan baku IKN.',
        interestVector: { logicCoding: 54, physicsMech: 48, designSpace: 44, maritimeNature: 88, businessData: 86, industrySystem: 90 }
      }
    ]
  }
]

// Flat list helper for search & radar matching
export const ALL_PROGRAMS = FACULTIES.flatMap((fac) =>
  fac.programs.map((prog) => ({
    ...prog,
    facultyId: fac.id,
    facultyCode: fac.code,
    facultyName: fac.name,
    facultyColor: fac.color
  }))
)

// =========================================================================
// 5. RITME HARIAN & KEPADATAN LOKASI (07.00 – 19.30 WITA)
// =========================================================================
export const RHYTHM_ZONES = [
  { id: 'gedung-efg', label: 'Gedung E–G', short: 'E–G', color: '#22d3ee' },
  { id: 'lab-terpadu', label: 'Lab Terpadu', short: 'Lab', color: '#34d399' },
  { id: 'ult-gedung-a', label: 'ULT / Gedung A', short: 'ULT/A', color: '#38bdf8' },
  { id: 'kantin', label: 'Kantin', short: 'Kantin', color: '#fbbf24' },
  { id: 'masjid-lapangan', label: 'Masjid / Lapangan', short: 'Masjid/Lap', color: '#a78bfa' }
]

export const DAILY_RHYTHM_SLOTS = [
  { time: '07:00', note: 'Kampus mulai hidup; shuttle kloter awal dan mahasiswa pagi berdatangan.', levels: { 'gedung-efg': 28, 'lab-terpadu': 15, 'ult-gedung-a': 18, kantin: 24, 'masjid-lapangan': 18 } },
  { time: '07:30', note: 'Sesi kuliah pertama dimulai; arus masuk di Gedung E–G meningkat tajam.', levels: { 'gedung-efg': 64, 'lab-terpadu': 30, 'ult-gedung-a': 35, kantin: 38, 'masjid-lapangan': 20 } },
  { time: '08:00', note: 'Loket ULT Gedung A dibuka; antrean layanan masih sangat lengang.', levels: { 'gedung-efg': 78, 'lab-terpadu': 55, 'ult-gedung-a': 44, kantin: 42, 'masjid-lapangan': 18 } },
  { time: '08:30', note: 'Praktikum sesi pagi mulai masuk Lab Terpadu; kuliah di E–G penuh.', levels: { 'gedung-efg': 85, 'lab-terpadu': 70, 'ult-gedung-a': 52, kantin: 35, 'masjid-lapangan': 16 } },
  { time: '09:00', note: 'Puncak aktivitas akademik pagi; koridor kelas dan ruang lab aktif.', levels: { 'gedung-efg': 90, 'lab-terpadu': 80, 'ult-gedung-a': 62, kantin: 32, 'masjid-lapangan': 18 } },
  { time: '09:30', note: 'Pergantian sesi kelas; mahasiswa sarapan cepat di kantin & cek ULT.', levels: { 'gedung-efg': 94, 'lab-terpadu': 82, 'ult-gedung-a': 70, kantin: 54, 'masjid-lapangan': 22 } },
  { time: '10:00', note: 'Jam tersibuk di Gedung E–G dan Lab Terpadu; ULT mulai ramai.', levels: { 'gedung-efg': 96, 'lab-terpadu': 88, 'ult-gedung-a': 78, kantin: 48, 'masjid-lapangan': 24 } },
  { time: '10:30', note: 'Aktivitas belajar stabil tinggi; kunjungan tamu sering tiba di Gedung A.', levels: { 'gedung-efg': 92, 'lab-terpadu': 85, 'ult-gedung-a': 82, kantin: 45, 'masjid-lapangan': 25 } },
  { time: '11:00', note: 'Sebagian kelas pagi selesai; antrean ULT mencapai puncak sebelum istirahat.', levels: { 'gedung-efg': 82, 'lab-terpadu': 74, 'ult-gedung-a': 86, kantin: 62, 'masjid-lapangan': 32 } },
  { time: '11:30', note: 'Mulai perpindahan menuju Kantin dan Masjid Al-Fatih untuk Dzuhur.', levels: { 'gedung-efg': 56, 'lab-terpadu': 48, 'ult-gedung-a': 65, kantin: 84, 'masjid-lapangan': 58 } },
  { time: '12:00', note: 'Puncak jam istirahat! Kantin & Masjid Al-Fatih sangat ramai; loket ULT tutup sementara.', levels: { 'gedung-efg': 24, 'lab-terpadu': 20, 'ult-gedung-a': 22, kantin: 98, 'masjid-lapangan': 92 } },
  { time: '12:30', note: 'Masih jam puncak makan siang dan shalat Dzuhur berjamaah.', levels: { 'gedung-efg': 32, 'lab-terpadu': 26, 'ult-gedung-a': 25, kantin: 95, 'masjid-lapangan': 84 } },
  { time: '13:00', note: 'Kuliah & praktikum sesi siang dimulai; ULT dibuka kembali.', levels: { 'gedung-efg': 76, 'lab-terpadu': 78, 'ult-gedung-a': 58, kantin: 64, 'masjid-lapangan': 46 } },
  { time: '13:30', note: 'Praktikum siang penuh di Lab Terpadu; waktu yang nyaman ke ULT/Perpustakaan.', levels: { 'gedung-efg': 88, 'lab-terpadu': 92, 'ult-gedung-a': 64, kantin: 42, 'masjid-lapangan': 30 } },
  { time: '14:00', note: 'Puncak aktivitas praktikum sore dan kuliah terpadu.', levels: { 'gedung-efg': 86, 'lab-terpadu': 94, 'ult-gedung-a': 68, kantin: 38, 'masjid-lapangan': 28 } },
  { time: '14:30', note: 'Diskusi kelompok memenuhi perpustakaan Gedung A dan gazebo E–G.', levels: { 'gedung-efg': 80, 'lab-terpadu': 90, 'ult-gedung-a': 60, kantin: 44, 'masjid-lapangan': 32 } },
  { time: '15:00', note: 'Jeda Ashar; sebagian praktikum berganti gelombang.', levels: { 'gedung-efg': 68, 'lab-terpadu': 76, 'ult-gedung-a': 52, kantin: 56, 'masjid-lapangan': 58 } },
  { time: '15:30', note: 'Shalat Ashar di Al-Fatih & mahasiswa mulai bersiap kegiatan UKM sore.', levels: { 'gedung-efg': 54, 'lab-terpadu': 66, 'ult-gedung-a': 40, kantin: 65, 'masjid-lapangan': 72 } },
  { time: '16:00', note: 'Jam layanan administrasi ULT mendekati tutup; lapangan olahraga mulai ramai.', levels: { 'gedung-efg': 46, 'lab-terpadu': 58, 'ult-gedung-a': 32, kantin: 72, 'masjid-lapangan': 84 } },
  { time: '16:30', note: 'Golden hour kampus! Lapangan basket/futsal dan kantin sangat hidup oleh UKM.', levels: { 'gedung-efg': 36, 'lab-terpadu': 45, 'ult-gedung-a': 22, kantin: 76, 'masjid-lapangan': 92 } },
  { time: '17:00', note: 'Puncak aktivitas olahraga sore, rapat Ormawa, dan shuttle pulang kloter sore.', levels: { 'gedung-efg': 28, 'lab-terpadu': 34, 'ult-gedung-a': 18, kantin: 68, 'masjid-lapangan': 94 } },
  { time: '17:30', note: 'Mahasiswa mulai mengemas barang dan menuju Masjid menjelang Maghrib.', levels: { 'gedung-efg': 22, 'lab-terpadu': 26, 'ult-gedung-a': 14, kantin: 52, 'masjid-lapangan': 80 } },
  { time: '18:00', note: 'Waktu Maghrib di Karang Joang; Masjid Al-Fatih hangat dan khusyuk.', levels: { 'gedung-efg': 16, 'lab-terpadu': 18, 'ult-gedung-a': 10, kantin: 36, 'masjid-lapangan': 76 } },
  { time: '18:30', note: 'Sebagian kelas pengganti & riset tim lomba masih aktif.', levels: { 'gedung-efg': 20, 'lab-terpadu': 22, 'ult-gedung-a': 8, kantin: 28, 'masjid-lapangan': 54 } },
  { time: '19:00', note: 'Kampus tenang dan sejuk; kegiatan kajian malam & persiapan tim robotika.', levels: { 'gedung-efg': 15, 'lab-terpadu': 16, 'ult-gedung-a': 5, kantin: 18, 'masjid-lapangan': 40 } },
  { time: '19:30', note: 'Penutupan gedung perkuliahan; aktivitas beralih ke Asrama dan kos Karang Joang.', levels: { 'gedung-efg': 8, 'lab-terpadu': 10, 'ult-gedung-a': 4, kantin: 10, 'masjid-lapangan': 26 } }
]

// =========================================================================
// 6. PETA GELEMBUNG EKOSISTEM UKM, ORMAWA & EVENT
// =========================================================================
export const CAMPUS_LIFE_CATEGORIES = [
  { id: 'all', label: 'Semua Ekosistem' },
  { id: 'Event', label: 'Event Besar' },
  { id: 'Ormawa', label: 'Ormawa & Himpunan' },
  { id: 'Riset', label: 'Riset & Teknologi' },
  { id: 'Minat & Bakat', label: 'Olahraga & Seni' },
  { id: 'Sosial & Bisnis', label: 'Kerohanian & Startup' }
]

export const CAMPUS_LIFE_BUBBLES = [
  {
    id: 'spekta',
    name: 'SPEKTA ITK',
    shortLines: ['SPEKTA', 'ITK'],
    category: 'Event',
    members: '1.200+ Partisipan',
    schedule: 'Tahunan (Okt–Nov) • Persiapan 4 Bulan',
    location: 'Auditorium Gedung A, E–G & Lapangan',
    color: '#22d3ee',
    cx: 295,
    cy: 165,
    r: 68,
    summary:
      'Festival sains, teknologi, kompetisi inovasi pelajar/mahasiswa nasional, expo karya prodi, dan konser penutup terbesar kebanggaan ITK.',
    skills: ['Event Management', 'Sponsorship & PR', 'Public Speaking', 'Kolaborasi Lintas Prodi'],
    highlight: 'Wajib diikuti Maba sebagai panitia atau peserta untuk merasakan semangat "Specta!" khas ITK.'
  },
  {
    id: 'km-himpunan',
    name: 'KM ITK & Himpunan Jurusan',
    shortLines: ['KM ITK &', 'Himpunan'],
    category: 'Ormawa',
    members: '24 Himpunan Prodi + Kabinet KM',
    schedule: 'Rapat Mingguan & Program Kerja Semesteran',
    location: 'Sekretariat Ormawa & Gedung B/C/D',
    color: '#38bdf8',
    cx: 480,
    cy: 135,
    r: 64,
    summary:
      'Wadah kepemimpinan mahasiswa mulai dari Kabinet KM ITK, Senat Mahasiswa, hingga 24 Himpunan Mahasiswa Program Studi untuk advokasi dan pengabdian.',
    skills: ['Leadership', 'Advokasi Kebijakan', 'Manajemen Organisasi', 'Networking Alumni'],
    highlight: 'Tempat menempa kapasitas pemimpin muda dan mengawal aspirasi civitas akademika.'
  },
  {
    id: 'riset-robotika',
    name: 'UKM Riset & Robotika',
    shortLines: ['Riset &', 'Robotika'],
    category: 'Riset',
    members: '320+ Anggota Aktif',
    schedule: 'Rabu & Sabtu, 16.00 – 19.00 WITA',
    location: 'Workshop Lab Terpadu 1 & 2',
    color: '#10b981',
    cx: 155,
    cy: 255,
    r: 58,
    summary:
      'Komunitas pembinaan tim nasional KRI (Kontes Robot Indonesia), KRTI (Drone), Kontes Kapal Cepat Tak Berawak (KKCTBN), dan PKM/PIMNAS.',
    skills: ['Embedded Systems & AI', 'CAD & Prototyping', 'Scientific Writing', 'Kompetisi Nasional'],
    highlight: 'Langganan finalis nasional inovasi maritim, robotika, dan energi terbarukan.'
  },
  {
    id: 'olahraga-esports',
    name: 'Olahraga & E-Sports',
    shortLines: ['Olahraga &', 'E-Sports'],
    category: 'Minat & Bakat',
    members: '450+ Atlet & Gamer',
    schedule: 'Selasa, Kamis & Jumat, 16.30 WITA',
    location: 'Lapangan Outdoor & Student Lounge',
    color: '#fbbf24',
    cx: 410,
    cy: 280,
    r: 58,
    summary:
      'Menaungi futsal, basket, badminton, voli, panahan, bela diri, hingga divisi E-Sports kompetitif (Valorant, Mobile Legends, PUBG) antar kampus.',
    skills: ['Teamwork & Strategi', 'Kebugaran & Sportivitas', 'Tournament Casting', 'Mental Kompetitif'],
    highlight: 'Cara paling seru melepas penat praktikum sekaligus mewakili ITK di Pomprov & Liga Mahasiswa.'
  },
  {
    id: 'seni-borneo',
    name: 'Seni & Budaya Borneo',
    shortLines: ['Seni &', 'Borneo'],
    category: 'Minat & Bakat',
    members: '260+ Kreator',
    schedule: 'Rabu & Jumat, 16.30 – 18.30 WITA',
    location: 'Plaza Gedung A & Studio Kreatif',
    color: '#f472b6',
    cx: 590,
    cy: 255,
    r: 54,
    summary:
      'Unit kesenian tari tradisional Dayak/Kutai/Banjar, paduan suara (PSM ITK), band akustik, teater, fotografi, dan sinematografi kampus.',
    skills: ['Seni Pertunjukan', 'Fotografi & Videografi', 'Pelestarian Budaya', 'Stage Production'],
    highlight: 'Selalu menjadi penampil utama wisuda ITK, penyambutan tamu negara, dan festival budaya Balikpapan.'
  },
  {
    id: 'kerohanian-sosial',
    name: 'Kerohanian & Sosial',
    shortLines: ['Rohani &', 'Sosial'],
    category: 'Sosial & Bisnis',
    members: '380+ Relawan',
    schedule: 'Kamis Sore & Aksi Akhir Pekan',
    location: 'Masjid Al-Fatih & Desa Binaan Karang Joang',
    color: '#a78bfa',
    cx: 265,
    cy: 345,
    r: 52,
    summary:
      'LDK Al-Fatih, PMK, KMK, serta komunitas ITK Mengajar & tanggap sosial yang aktif membina masyarakat sekitar Karang Joang dan pesisir Balikpapan.',
    skills: ['Empati & Pengabdian', 'Mentoring Karakter', 'Community Development', 'Manajemen Relawan'],
    highlight: 'Menyeimbangkan kecerdasan teknologi dengan kepedulian sosial dan nilai spiritual.'
  },
  {
    id: 'inkubator-startup',
    name: 'Inkubator Startup & Bisnis',
    shortLines: ['Inkubator', 'Startup'],
    category: 'Sosial & Bisnis',
    members: '190+ Founder Muda',
    schedule: 'Sabtu Pagi (Mentoring & Pitching)',
    location: 'Co-Working Gedung A & Gedung E–G',
    color: '#fb923c',
    cx: 525,
    cy: 365,
    r: 50,
    summary:
      'Program inkubasi technopreneurship, pembinaan P2MW Kemdikbud, pitching investor lokal, serta pengembangan produk digital & kuliner kreatif mahasiswa.',
    skills: ['Business Model Canvas', 'Pitching & Valuasi', 'Digital Marketing', 'MVP Product Launch'],
    highlight: 'Banyak tim mahasiswa mendapat pendanaan hibah wirausaha sejak semester 3.'
  }
]

// =========================================================================
// 7. LINIMASA & CHECKLIST ADAPTASI MAHASISWA BARU (LOCALSTORAGE)
// =========================================================================
export const ADAPTATION_STAGES = [
  {
    id: 'pra-masuk',
    step: 'Tahap 01',
    title: 'Pra-Masuk',
    timeframe: '1–2 Bulan Sebelum Kuliah',
    accent: '#22d3ee',
    summary: 'Persiapan administrasi daftar ulang, penentuan hunian di Karang Joang, dan perlengkapan dasar kuliah teknik.',
    tasks: [
      { id: 'pra-1', title: 'Selesaikan verifikasi berkas, UKT/KIP-K & cetak KTM sementara', tag: 'Administrasi' },
      { id: 'pra-2', title: 'Tentukan hunian: daftar Asrama ITK atau survei kos Km. 13–15', tag: 'Hunian' },
      { id: 'pra-3', title: 'Siapkan laptop standar prodi, kalkulator saintifik & jas hujan', tag: 'Perlengkapan' },
      { id: 'pra-4', title: 'Kenali rute akses Jl. Soekarno-Hatta Km. 15 & jadwal angkutan', tag: 'Mobilitas' }
    ]
  },
  {
    id: 'orientasi',
    step: 'Tahap 02',
    title: 'Orientasi / PKKMB',
    timeframe: 'Minggu Pengenalan Kampus (SPIN ITK)',
    accent: '#34d399',
    summary: 'Berkenalan dengan kultur "Specta!", dosen wali, kakak tingkat himpunan, serta layanan digital kampus.',
    tasks: [
      { id: 'ori-1', title: 'Aktifkan email resmi @student.itk.ac.id, Wi-Fi kampus & portal SIAKAD', tag: 'Digital' },
      { id: 'ori-2', title: 'Ikuti seluruh rangkaian PKKMB / SPIN ITK & kenali pimpinan fakultas', tag: 'Komunitas' },
      { id: 'ori-3', title: 'Kunjungi lokasi Gedung A (ULT), Gedung E–G, Masjid & Kantin', tag: 'Orientasi' },
      { id: 'ori-4', title: 'Gabung grup resmi angkatan prodi & catat kontak dosen wali', tag: 'Jejaring' }
    ]
  },
  {
    id: 'minggu-1-2',
    step: 'Tahap 03',
    title: 'Minggu 1–2 Kuliah',
    timeframe: 'Transisi Ritme Perkuliahan',
    accent: '#fbbf24',
    summary: 'Mengatur ritme belajar mandiri, memahami silabus TPB, dan memetakan jam ramai fasilitas kampus.',
    tasks: [
      { id: 'm12-1', title: 'Finalisasi KRS bersama dosen wali & unduh jadwal ruang kelas', tag: 'Akademik' },
      { id: 'm12-2', title: 'Buat akun keanggotaan Perpustakaan ITK di Gedung A', tag: 'Fasilitas' },
      { id: 'm12-3', title: 'Uji rute tercepat antar gedung & jadwal shuttle jam 07.15 WITA', tag: 'Mobilitas' },
      { id: 'm12-4', title: 'Bentuk kelompok belajar kecil untuk Kalkulus, Fisika & Pemrograman', tag: 'Akademik' }
    ]
  },
  {
    id: 'bulan-1-3',
    step: 'Tahap 04',
    title: 'Bulan 1–3 Praktikum & UKM',
    timeframe: 'Eksplorasi Lab & Organisasi',
    accent: '#a78bfa',
    summary: 'Mulai masuk laboratorium, memilih maksimal 1–2 UKM prioritas, dan evaluasi kesiapan UTS pertama.',
    tasks: [
      { id: 'b13-1', title: 'Lulus safety briefing K3 & siapkan jas lab untuk Lab Terpadu 1 & 2', tag: 'Praktikum' },
      { id: 'b13-2', title: 'Hadiri Open House UKM & daftar 1–2 komunitas sesuai minatmu', tag: 'UKM' },
      { id: 'b13-3', title: 'Atur anggaran bulanan makan & transport agar stabil hingga akhir bulan', tag: 'Finansial' },
      { id: 'b13-4', title: 'Lakukan evaluasi nilai kuis/tugas pra-UTS dan konsultasi dosen wali', tag: 'Akademik' }
    ]
  }
]

// =========================================================================
// 8. ANALITIK ESTIMASI BIAYA HIDUP & HUNIAN KARANG JOANG
// =========================================================================
export const HOUSING_SCENARIOS = [
  {
    id: 'asrama',
    name: 'Asrama Mahasiswa ITK',
    shortName: 'Asrama ITK',
    distanceLabel: '0–0,4 km (Di Dalam Kampus)',
    accent: '#34d399',
    rentMonthly: 350000,
    utilitiesMonthly: 95000, // listrik/wifi/laundry ringan
    transportBasePerTrip: 0, // jalan kaki / shuttle kampus
    transportFallbackTrip: 5000, // sesekali keluar ke Km. 15
    studyMiscMonthly: 220000,
    pros: ['Paling hemat & aman 24 jam', 'Jalan kaki atau naik shuttle gratis ke gedung kuliah', 'Cepat beradaptasi dengan teman lintas prodi'],
    note: 'Estimasi iuran asrama & utilitas sangat ramah untuk Maba tahun pertama (tarif dapat menyesuaikan kebijakan semester berjalan).'
  },
  {
    id: 'karang-joang',
    name: 'Kos Karang Joang Km. 13–15',
    shortName: 'Kos Km. 13–15',
    distanceLabel: '0,6–2,5 km dari Gerbang ITK',
    accent: '#22d3ee',
    rentMonthly: 850000,
    utilitiesMonthly: 185000, // listrik token, Wi-Fi/kuota, laundry
    transportBasePerTrip: 7500, // bensin motor / ojol jarak dekat PP dibagi trip
    transportFallbackTrip: 7500,
    studyMiscMonthly: 250000,
    pros: ['Banyak pilihan kamar (non-AC hingga AC)', 'Dekat warung makan, fotokopi & minimarket Km. 15', 'Waktu tempuh ke kampus hanya 5–10 menit'],
    note: 'Pilihan terpopuler mahasiswa aktif ITK karena menyeimbangkan privasi kamar, akses kuliner, dan kedekatan dengan kampus.'
  },
  {
    id: 'balikpapan-kota',
    name: 'Area Pusat Kota Balikpapan',
    shortName: 'Pusat Kota BPN',
    distanceLabel: '10–15 km (Km. 5 – Balikpapan Kota)',
    accent: '#fbbf24',
    rentMonthly: 1350000,
    utilitiesMonthly: 260000,
    transportBasePerTrip: 22000, // bensin/ojol lintas Km. 15 PP
    transportFallbackTrip: 22000,
    studyMiscMonthly: 290000,
    pros: ['Dekat pusat perbelanjaan, rumah sakit & coworking kota', 'Pilihan kuliner dan fasilitas umum sangat lengkap', 'Cocok bagi mahasiswa yang tinggal bersama keluarga/magang kota'],
    note: 'Biaya sewa dan transportasi harian lebih tinggi; perhitungkan waktu tempuh 25–40 menit melewati jalur poros Soekarno-Hatta.'
  }
]

export const MEAL_STYLES = [
  { id: 'hemat', level: 1, label: 'Hemat Warung & Masak', dailyCost: 34000, desc: 'Warung Karang Joang, kantin ITK, sesekali masak/rice cooker (~Rp34rb/hari)' },
  { id: 'seimbang', level: 2, label: 'Seimbang Kantin & Sesekali Nongkrong', dailyCost: 48000, desc: 'Makan teratur 3x di kantin/warung + kopi/jajan akhir pekan (~Rp48rb/hari)' },
  { id: 'nyaman', level: 3, label: 'Fleksibel Cafe & Pesan Antar', dailyCost: 68000, desc: 'Sering pesan antar online, kopi kekinian & makan di kota (~Rp68rb/hari)' }
]
