// Data Informasi Kampus Institut Teknologi Kalimantan (ITK)
// Alamat: Jl. Soekarno-Hatta Km. 15, Karang Joang, Balikpapan Utara, Kalimantan Timur

export const CAMPUS_META = {
  name: 'Institut Teknologi Kalimantan',
  shortName: 'ITK',
  tagline: 'Unggul dalam Pengembangan Teknologi untuk Pembangunan Berkelanjutan Kalimantan dan IKN',
  address: 'Jl. Soekarno-Hatta Km. 15, Karang Joang, Kec. Balikpapan Utara, Kota Balikpapan, Kalimantan Timur 76127',
  phone: '(0542) 8530800',
  email: 'humas@itk.ac.id',
  serviceHours: 'Senin – Jumat, 08.00 – 16.00 WITA',
  areaHa: 300,
  facultiesCount: 3,
  programsCount: 25,
  mapsEmbedQuery: 'Institut Teknologi Kalimantan, Balikpapan',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Institut+Teknologi+Kalimantan+Balikpapan'
}

export const NAV_LINKS = [
  { to: '/', label: 'Beranda', icon: 'fa-solid fa-house' },
  { to: '/prodi', label: 'Program Studi', icon: 'fa-solid fa-graduation-cap' },
  { to: '/fasilitas', label: 'Fasilitas', icon: 'fa-solid fa-building-columns' },
  { to: '/ukm', label: 'UKM & Organisasi', icon: 'fa-solid fa-users' },
  { to: '/panduan-maba', label: 'Panduan Maba', icon: 'fa-solid fa-compass' },
  { to: '/kontak', label: 'Kontak', icon: 'fa-solid fa-envelope' }
]

export const CAMPUS_STATS = [
  { label: 'Luas Kawasan Kampus', value: '300 Ha', note: 'Karang Joang Km. 15', icon: 'fa-solid fa-tree' },
  { label: 'Fakultas', value: '3', note: 'FSTI, FRTI, dan FPB', icon: 'fa-solid fa-layer-group' },
  { label: 'Program Studi S1', value: '25', note: 'Sains, Rekayasa & Desain', icon: 'fa-solid fa-book-open' },
  { label: 'Zona Fasilitas Utama', value: '7+', note: 'Gedung Kuliah, Lab & Asrama', icon: 'fa-solid fa-building' }
]

export const BUILDING_CATEGORIES = [
  { id: 'all', label: 'Semua Fasilitas' },
  { id: 'kuliah', label: 'Gedung Kuliah & Layanan' },
  { id: 'lab', label: 'Laboratorium' },
  { id: 'fasilitas', label: 'Fasilitas Umum & Asrama' },
  { id: 'akses', label: 'Akses & Transportasi' }
]

export const CAMPUS_BUILDINGS = [
  {
    id: 'gedung-a',
    code: 'Gedung A',
    name: 'Gedung A — ULT, Rektorat & Perpustakaan',
    category: 'kuliah',
    categoryLabel: 'Gedung Kuliah & Layanan',
    icon: 'fa-solid fa-landmark',
    image: '/images/kampus-itk-hero.jpg',
    walkFromGateMin: 6,
    distanceFromGateM: 420,
    shuttleStop: true,
    hours: '07.30 – 16.30 WITA (Perpustakaan s.d. 18.00)',
    floors: '4 Lantai',
    summary:
      'Pusat administrasi dan layanan utama ITK yang menaungi Rektorat, Unit Layanan Terpadu (ULT), auditorium, serta Perpustakaan Pusat.',
    facilities: [
      'Unit Layanan Terpadu (Akademik, UKT, Beasiswa, dan Humas)',
      'Perpustakaan Pusat dengan ruang baca dan co-working ber-AC',
      'Auditorium dan ruang sidang utama',
      'Area parkir utama tamu dan plaza bendera'
    ],
    tips: {
      calon: 'Kunjungi loket ULT di lantai dasar untuk informasi pendaftaran jalur SNBP, SNBT, dan Mandiri.',
      mahasiswa: 'Datang sebelum pukul 10.00 WITA untuk layanan administrasi agar antrean lebih singkat.',
      umum: 'Titik tujuan pertama untuk orang tua dan tamu instansi, tersedia ruang tunggu nyaman di lantai 1.'
    }
  },
  {
    id: 'gedung-bcd',
    code: 'Gedung B, C & D',
    name: 'Kompleks Gedung Kuliah B, C, dan D',
    category: 'kuliah',
    categoryLabel: 'Gedung Kuliah & Layanan',
    icon: 'fa-solid fa-chalkboard-user',
    image: '/images/gedung-kuliah.jpg',
    walkFromGateMin: 9,
    distanceFromGateM: 640,
    shuttleStop: true,
    hours: '07.00 – 19.00 WITA',
    floors: '3–4 Lantai per Gedung',
    summary:
      'Gugus gedung perkuliahan jurusan, ruang dosen, studio perancangan Arsitektur/PWK/DKV, serta ruang kelas multimedia.',
    facilities: [
      'Ruang kelas multimedia dan ruang seminar prodi',
      'Ruang dosen dan sekretariat jurusan',
      'Studio perancangan Arsitektur, PWK, dan DKV',
      'Koridor penghubung teduh dan dispenser air minum'
    ],
    tips: {
      calon: 'Di koridor gedung ini sering dipajang poster karya tugas akhir dan rancangan mahasiswa.',
      mahasiswa: 'Periksa kode ruang di SIAKAD sebelum jam kuliah dimulai agar tidak salah gedung.',
      umum: 'Area aktif perkuliahan Senin–Jumat; mohon menjaga ketenangan saat melintasi koridor.'
    }
  },
  {
    id: 'gedung-efg',
    code: 'Gedung E, F & G',
    name: 'Gedung Kuliah Terpadu E, F, dan G',
    category: 'kuliah',
    categoryLabel: 'Gedung Kuliah & Layanan',
    icon: 'fa-solid fa-school',
    image: '/images/gedung-kuliah.jpg',
    walkFromGateMin: 12,
    distanceFromGateM: 860,
    shuttleStop: true,
    hours: '07.00 – 19.30 WITA',
    floors: '4 Lantai',
    summary:
      'Kompleks perkuliahan berkapasitas besar yang menjadi pusat Tahap Persiapan Bersama (TPB), kuliah lintas fakultas, dan laboratorium komputer.',
    facilities: [
      'Ruang kuliah besar kapasitas 60–120 kursi',
      'Laboratorium komputer dan jaringan',
      'Gazebo diskusi outdoor dan jaringan Wi-Fi kampus',
      'Akses lift dan jalur ramah difabel'
    ],
    tips: {
      calon: 'Mahasiswa baru semester 1 dan 2 paling banyak mengikuti perkuliahan dasar di kompleks ini.',
      mahasiswa: 'Jam 09.30–11.30 WITA adalah jam tersibuk; berangkat lebih awal jika berjalan dari gerbang.',
      umum: 'Sering menjadi lokasi seminar nasional, olimpiade pelajar, dan kegiatan SPEKTA ITK.'
    }
  },
  {
    id: 'lab-terpadu',
    code: 'Lab Terpadu',
    name: 'Laboratorium Terpadu 1 & 2',
    category: 'lab',
    categoryLabel: 'Laboratorium',
    icon: 'fa-solid fa-flask',
    image: '/images/lab-terpadu.jpg',
    walkFromGateMin: 14,
    distanceFromGateM: 980,
    shuttleStop: true,
    hours: '07.30 – 18.30 WITA (Praktikum Terjadwal)',
    floors: '3 Lantai & Workshop',
    summary:
      'Pusat praktikum dan riset terapan berbagai bidang rekayasa: fisika, kimia, material, manufaktur, elektro, lingkungan, kelautan, dan pangan.',
    facilities: [
      'Lab Fisika, Kimia, Material dan Metalurgi',
      'Workshop Teknik Mesin, Elektro, dan Robotika',
      'Lab Uji Struktur Sipil, Lingkungan, dan Teknologi Pangan',
      'Ruang safety briefing K3 dan penyimpanan APD'
    ],
    tips: {
      calon: 'Pembelajaran di ITK menekankan praktikum langsung menggunakan peralatan standar industri.',
      mahasiswa: 'Wajib mengenakan jas lab, sepatu tertutup, dan mematuhi prosedur K3 selama praktikum.',
      umum: 'Kunjungan sekolah atau instansi ke area laboratorium perlu didampingi pihak Humas/Laboran.'
    }
  },
  {
    id: 'kantin-lapangan',
    code: 'Kantin & Olahraga',
    name: 'Kantin Kampus & Lapangan Outdoor',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas Umum & Asrama',
    icon: 'fa-solid fa-utensils',
    image: '/images/kehidupan-kampus.jpg',
    walkFromGateMin: 10,
    distanceFromGateM: 710,
    shuttleStop: true,
    hours: '07.00 – 19.00 WITA',
    floors: 'Area Terbuka',
    summary:
      'Pusat kuliner mahasiswa dengan harga terjangkau bersebelahan dengan lapangan basket, futsal, dan voli yang ramai pada sore hari.',
    facilities: [
      'Lebih dari 20 stan makanan & minuman mahasiswa (Rp12.000–Rp22.000)',
      'Pembayaran tunai dan QRIS di sebagian besar tenant',
      'Area duduk teduh untuk istirahat dan kerja kelompok',
      'Lapangan basket, futsal, dan voli outdoor'
    ],
    tips: {
      calon: 'Harga makanan ramah kantong mahasiswa dan tersedia beragam menu harian.',
      mahasiswa: 'Jam 12.00–13.00 WITA cukup padat; datang sedikit lebih awal atau setelah jam 13.15 lebih lega.',
      umum: 'Tempat nyaman untuk makan siang saat berkunjung tanpa perlu keluar kawasan kampus.'
    }
  },
  {
    id: 'masjid',
    code: 'Masjid Al-Fatih',
    name: 'Masjid Al-Fatih ITK',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas Umum & Asrama',
    icon: 'fa-solid fa-mosque',
    image: '/images/kampus-itk-hero.jpg',
    walkFromGateMin: 7,
    distanceFromGateM: 490,
    shuttleStop: false,
    hours: '04.30 – 21.30 WITA',
    floors: '2 Lantai',
    summary:
      'Pusat ibadah dan kegiatan kerohanian kampus dengan sirkulasi udara alami dan selasar teduh di tengah pepohonan Karang Joang.',
    facilities: [
      'Ruang shalat utama berkapasitas besar',
      'Area wudhu putra dan putri terpisah',
      'Selasar teduh untuk istirahat dan kajian keagamaan',
      'Sekretariat kegiatan kerohanian mahasiswa'
    ],
    tips: {
      calon: 'Selasar masjid sejuk dan tenang, cocok sebagai tempat beristirahat saat survei kampus.',
      mahasiswa: 'Aktif menyelenggarakan kajian rutin, mentoring keagamaan, dan kegiatan sosial.',
      umum: 'Terbuka bagi orang tua dan pengunjung yang ingin beribadah atau beristirahat sejenak.'
    }
  },
  {
    id: 'asrama',
    code: 'Asrama ITK',
    name: 'Asrama Mahasiswa ITK',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas Umum & Asrama',
    icon: 'fa-solid fa-bed',
    image: '/images/gedung-kuliah.jpg',
    walkFromGateMin: 15,
    distanceFromGateM: 1090,
    shuttleStop: true,
    hours: '24 Jam (Khusus Penghuni & Pembina)',
    floors: 'Gedung Putra & Putri Terpisah',
    summary:
      'Hunian terpadu di dalam kawasan kampus untuk mahasiswa baru, terutama penerima KIP-K dan perantau luar Balikpapan.',
    facilities: [
      'Kamar siap huni (kasur, lemari, dan meja belajar)',
      'Ruang belajar bersama dan akses Wi-Fi asrama',
      'Pengawasan pembina dan keamanan kampus 24 jam',
      'Dekat halte shuttle menuju gedung perkuliahan'
    ],
    tips: {
      calon: 'Pilihan hunian paling hemat dan aman bagi mahasiswa baru dari luar daerah.',
      mahasiswa: 'Tersedia shuttle kampus pagi hari menuju Gedung Kuliah E–G dan Lab Terpadu.',
      umum: 'Berada di dalam lingkungan kampus sehingga aman dan terpantau bagi mahasiswa tahun pertama.'
    }
  },
  {
    id: 'gerbang',
    code: 'Gerbang Km. 15',
    name: 'Gerbang Utama & Halte Shuttle Km. 15',
    category: 'akses',
    categoryLabel: 'Akses & Transportasi',
    icon: 'fa-solid fa-bus',
    image: '/images/kampus-itk-hero.jpg',
    walkFromGateMin: 0,
    distanceFromGateM: 0,
    shuttleStop: true,
    hours: '24 Jam (Pos Keamanan Aktif)',
    floors: 'Pos Keamanan & Halte',
    summary:
      'Pintu masuk utama kawasan 300 Ha ITK dari jalur poros Jl. Soekarno-Hatta Km. 15 Balikpapan–Samarinda dengan layanan halte shuttle kampus.',
    facilities: [
      'Pos keamanan dan pusat informasi tamu',
      'Halte shuttle kampus dan titik turun ojek online',
      'Jalur pejalan kaki rindang menuju inti kampus',
      'Akses langsung jalan poros Balikpapan Utara'
    ],
    tips: {
      calon: 'Sisakan waktu ekstra 15 menit saat jam berangkat kerja karena lalu lintas Km. 15 cukup ramai.',
      mahasiswa: 'Gunakan shuttle kampus saat hujan atau saat mengejar jadwal kelas pukul 07.30 WITA.',
      umum: 'Pengunjung umum dapat melapor di pos keamanan dan mengikuti papan petunjuk menuju Gedung A.'
    }
  }
]

export const FACULTIES = [
  {
    id: 'fsti',
    code: 'FSTI',
    name: 'Fakultas Sains dan Teknologi Informasi',
    shortName: 'Sains & Teknologi Informasi',
    icon: 'fa-solid fa-laptop-code',
    description:
      'Berfokus pada sains dasar, statistika, ilmu data, komputasi, bisnis digital, rekayasa elektro, dan teknologi biomedis untuk transformasi digital serta kesehatan Kalimantan.',
    programs: [
      {
        id: 'matematika',
        name: 'Matematika',
        building: 'Gedung B/C & E/F/G',
        summary: 'Pemodelan matematika terapan, optimasi, komputasi ilmiah, dan analisis kuantitatif industri.',
        careers: ['Quantitative Analyst', 'Operations Research Specialist', 'Data Modeler', 'Akademisi & Peneliti'],
        iknRelevance: 'Optimasi jaringan transportasi pintar, pemodelan hidrologi, dan simulasi sistem energi IKN.'
      },
      {
        id: 'fisika',
        name: 'Fisika',
        building: 'Gedung B/C & Lab Terpadu',
        summary: 'Instrumentasi cerdas, fisika material, geofisika kebumian, serta energi baru dan terbarukan.',
        careers: ['Instrumentation Engineer', 'Geophysicist Energi', 'R&D Material Fungsional', 'Analis Energi Terbarukan'],
        iknRelevance: 'Pengembangan sensor lingkungan pintar, panel surya, dan eksplorasi geofisika di Kalimantan Timur.'
      },
      {
        id: 'statistika',
        name: 'Statistika',
        building: 'Gedung B/C & E/F/G',
        summary: 'Sains data, inferensi statistik, machine learning analitik, dan survei kebijakan berbasis data.',
        careers: ['Data Scientist', 'Statistisi Pemerintah/BPS', 'Business Intelligence Analyst', 'Risk Analyst'],
        iknRelevance: 'Analitik demografi, evaluasi pembangunan sosial-ekonomi, dan tata kelola data kawasan IKN.'
      },
      {
        id: 'aktuaria',
        name: 'Ilmu Aktuaria',
        building: 'Gedung E/F/G',
        summary: 'Matematika keuangan, manajemen risiko asuransi, dana pensiun, dan valuasi proyek investasi.',
        careers: ['Aktuaris Profesional', 'Financial Risk Manager', 'Investment Analyst', 'Underwriting Specialist'],
        iknRelevance: 'Pemodelan risiko pembiayaan infrastruktur hijau dan jaminan sosial kawasan ekonomi baru.'
      },
      {
        id: 'informatika',
        name: 'Informatika',
        building: 'Gedung E/F/G & Lab Komputasi',
        summary: 'Rekayasa perangkat lunak, kecerdasan buatan (AI), keamanan siber, cloud computing, dan IoT.',
        careers: ['Software Engineer', 'AI / ML Engineer', 'Cybersecurity Specialist', 'Cloud Architect'],
        iknRelevance: 'Pembangunan sistem Smart City IKN, layanan pemerintahan digital, dan digitalisasi industri Kaltim.'
      },
      {
        id: 'sistem-informasi',
        name: 'Sistem Informasi',
        building: 'Gedung B/C & E/F/G',
        summary: 'Integrasi teknologi informasi dengan proses bisnis, tata kelola TI, UI/UX, dan sistem enterprise.',
        careers: ['System Analyst', 'Product Manager', 'Konsultan ERP & TI', 'UI/UX Researcher'],
        iknRelevance: 'Integrasi layanan publik digital, sistem ERP perusahaan energi, dan tata kelola data korporasi.'
      },
      {
        id: 'bisnis-digital',
        name: 'Bisnis Digital',
        building: 'Gedung E/F/G',
        summary: 'Kewirausahaan teknologi, pemasaran digital, e-commerce, fintech, dan strategi produk digital.',
        careers: ['Digital Product Strategist', 'Startup Founder', 'Growth Marketer', 'Business Development'],
        iknRelevance: 'Mendorong ekosistem UMKM digital Borneo, pariwisata cerdas, dan startup logistik regional.'
      },
      {
        id: 'teknik-elektro',
        name: 'Teknik Elektro',
        building: 'Gedung B/C & Lab Terpadu',
        summary: 'Sistem tenaga listrik, otomasi kendali, robotika, telekomunikasi, dan mikrokontroler IoT.',
        careers: ['Electrical Power Engineer', 'Automation & PLC Engineer', 'IoT Hardware Engineer', 'Telecom Engineer'],
        iknRelevance: 'Pengembangan smart grid energi terbarukan IKN serta otomasi kilang dan industri Balikpapan.'
      },
      {
        id: 'teknik-biomedis',
        name: 'Teknik Biomedis',
        building: 'Gedung E/F/G & Lab Terpadu',
        summary:
          'Integrasi rekayasa, elektronika medis, biomekanika, biomaterial, dan pengolahan citra medis untuk inovasi alat kesehatan.',
        careers: [
          'Biomedical Engineer',
          'Clinical Engineer Rumah Sakit',
          'Medical Device R&D Engineer',
          'Healthcare Technology Specialist'
        ],
        iknRelevance:
          'Mendukung pengembangan rumah sakit cerdas, teknologi telemedicine, dan kemandirian alat kesehatan di Kalimantan dan IKN.'
      }
    ]
  },
  {
    id: 'frti',
    code: 'FRTI',
    name: 'Fakultas Rekayasa dan Teknologi Industri',
    shortName: 'Rekayasa & Teknologi Industri',
    icon: 'fa-solid fa-gears',
    description:
      'Mendukung hilirisasi industri Kalimantan melalui manufaktur, proses kimia, material, logistik, keselamatan kerja (K3), dan teknologi pangan.',
    programs: [
      {
        id: 'teknik-mesin',
        name: 'Teknik Mesin',
        building: 'Gedung B/C & Lab Terpadu',
        summary: 'Konversi energi, perancangan mekanikal, manufaktur presisi, alat berat, dan pemeliharaan mesin.',
        careers: ['Mechanical Engineer', 'Maintenance & Reliability Engineer', 'Energy Engineer', 'CAD/CAE Designer'],
        iknRelevance: 'Mendukung sektor migas, kilang Balikpapan, alat berat pertambangan, dan sistem energi hijau.'
      },
      {
        id: 'teknik-kimia',
        name: 'Teknik Kimia',
        building: 'Gedung B/C & Lab Terpadu',
        summary: 'Rekayasa proses petrokimia, bioenergi sawit, pengolahan air bersih, dan teknologi proses ramah lingkungan.',
        careers: ['Process Engineer Kilang', 'Petrochemical Specialist', 'Bioenergy Engineer', 'Quality Process Lead'],
        iknRelevance: 'Hilirisasi sawit menjadi bioenergi, industri pupuk Bontang, dan pengolahan migas Kalimantan Timur.'
      },
      {
        id: 'teknik-industri',
        name: 'Teknik Industri',
        building: 'Gedung E/F/G',
        summary: 'Optimasi sistem manufaktur dan jasa, ergonomi, manajemen mutu, dan efisiensi operasional.',
        careers: ['Industrial Engineer', 'Supply Chain Manager', 'Operational Excellence Lead', 'Project Management Officer'],
        iknRelevance: 'Perancangan sistem kerja kawasan industri Kaltim dan manajemen efisiensi proyek infrastruktur.'
      },
      {
        id: 'teknik-material',
        name: 'Teknik Material & Metalurgi',
        building: 'Lab Terpadu 1 & 2',
        summary: 'Rekayasa logam, pengendalian korosi, polimer, komposit, dan pengolahan mineral strategis.',
        careers: ['Metallurgist', 'Corrosion & Inspection Engineer', 'Materials R&D Engineer', 'QA/QC Welding Specialist'],
        iknRelevance: 'Hilirisasi mineral Kalimantan serta proteksi korosi pipa migas dan struktur bangunan maritim.'
      },
      {
        id: 'teknik-logistik',
        name: 'Teknik Logistik',
        building: 'Gedung E/F/G',
        summary: 'Manajemen rantai pasok, pergudangan modern, distribusi multimoda, dan logistik pelabuhan.',
        careers: ['Logistics & Supply Chain Engineer', 'Warehouse Planner', 'Port Operations Analyst', 'Procurement Analyst'],
        iknRelevance: 'Balikpapan sebagai gerbang logistik utama IKN membutuhkan pengelolaan rantai pasok yang andal.'
      },
      {
        id: 'rekayasa-keselamatan',
        name: 'Rekayasa Keselamatan',
        building: 'Gedung B/C & Lab Terpadu',
        summary: 'Keselamatan proses industri, manajemen risiko bencana, K3 industri, dan fire engineering.',
        careers: ['HSE / Safety Engineer', 'Process Safety Specialist', 'Fire & Risk Auditor', 'Emergency Planner'],
        iknRelevance: 'Penerapan standar keselamatan kerja pada proyek konstruksi IKN, kilang, dan pertambangan.'
      },
      {
        id: 'teknologi-pangan',
        name: 'Teknologi Pangan',
        building: 'Lab Terpadu 1 & 2',
        summary: 'Pengolahan komoditas pangan lokal Borneo, keamanan pangan, mikrobiologi, nutrisi, dan pengemasan.',
        careers: ['Food Technologist', 'QA/QC & Halal Auditor', 'Product R&D Pangan', 'Konsultan Keamanan Pangan'],
        iknRelevance: 'Kemandirian pangan wilayah penyangga IKN dan pengolahan hasil pertanian serta perikanan Kaltim.'
      }
    ]
  },
  {
    id: 'fpb',
    code: 'FPB',
    name: 'Fakultas Pembangunan Berkelanjutan',
    shortName: 'Pembangunan Berkelanjutan',
    icon: 'fa-solid fa-city',
    description:
      'Mencetak perancang kota berkelanjutan, infrastruktur tangguh, desain komunikasi visual, pengelolaan lingkungan, dan teknologi maritim.',
    programs: [
      {
        id: 'teknik-sipil',
        name: 'Teknik Sipil',
        building: 'Gedung B/C & Lab Terpadu',
        summary: 'Perancangan struktur gedung, jembatan, jalan, geoteknik, dan pengelolaan sumber daya air.',
        careers: ['Structural Engineer', 'Civil Project Manager', 'Geotechnical Engineer', 'Konsultan Infrastruktur'],
        iknRelevance: 'Pembangunan jalan tol, bendungan, jembatan, dan fasilitas pemerintahan kawasan IKN.'
      },
      {
        id: 'pwk',
        name: 'Perencanaan Wilayah & Kota',
        building: 'Gedung B/C (Studio)',
        summary: 'Tata ruang wilayah, perancangan kota hijau (forest city), transportasi perkotaan, dan pemetaan GIS.',
        careers: ['Urban & Regional Planner', 'GIS Spatial Analyst', 'Konsultan Tata Ruang', 'Property Planner'],
        iknRelevance: 'Langsung relevan dengan konsep Forest City IKN Nusantara dan penataan wilayah penyangga.'
      },
      {
        id: 'arsitektur',
        name: 'Arsitektur',
        building: 'Gedung B/C (Studio)',
        summary: 'Desain bangunan tropis berkelanjutan, green building, lanskap, dan arsitektur vernakular Borneo.',
        careers: ['Arsitek Profesional', 'Green Building Designer', 'Interior & Landscape Architect', 'BIM Specialist'],
        iknRelevance: 'Perancangan bangunan hemat energi berkarakter iklim tropis lembap Kalimantan.'
      },
      {
        id: 'dkv',
        name: 'Desain Komunikasi Visual',
        building: 'Gedung B/C & Studio Kreatif',
        summary: 'Branding, ilustrasi, motion graphics, media interaktif, dan komunikasi visual budaya serta digital.',
        careers: ['Brand Designer', 'UI/UX Visual Designer', 'Motion Graphic Designer', 'Creative Director'],
        iknRelevance: 'Penguatan identitas visual ekonomi kreatif, pariwisata Kalimantan, dan media informasi publik.'
      },
      {
        id: 'teknik-lingkungan',
        name: 'Teknik Lingkungan',
        building: 'Gedung B/C & Lab Terpadu',
        summary: 'Pengelolaan air bersih, pengolahan limbah, AMDAL, pengendalian pencemaran, dan ekonomi sirkular.',
        careers: ['Environmental Engineer', 'AMDAL & ESG Specialist', 'Water Treatment Engineer', 'Sustainability Consultant'],
        iknRelevance: 'Menjaga kelestarian hutan tropis, reklamasi lahan, dan target net zero carbon IKN.'
      },
      {
        id: 'teknik-perkapalan',
        name: 'Teknik Perkapalan',
        building: 'Gedung E/F/G & Lab Terpadu',
        summary: 'Desain lambung kapal, hidrodinamika, konstruksi galangan, serta perawatan armada laut dan sungai.',
        careers: ['Naval Architect', 'Shipyard Production Engineer', 'Marine Surveyor', 'Vessel Designer'],
        iknRelevance: 'Mendukung industri galangan kapal Samarinda–Balikpapan dan transportasi sungai-laut Kalimantan.'
      },
      {
        id: 'teknik-kelautan',
        name: 'Teknik Kelautan',
        building: 'Gedung E/F/G & Lab Terpadu',
        summary: 'Bangunan lepas pantai (offshore), rekayasa pelabuhan, perlindungan pantai, dan energi laut.',
        careers: ['Offshore Structural Engineer', 'Port & Coastal Engineer', 'Subsea Engineer', 'Peneliti Kelautan'],
        iknRelevance: 'Pengembangan pelabuhan Teluk Balikpapan, anjungan Selat Makassar, dan perlindungan pesisir.'
      },
      {
        id: 'teknik-sistem-perkapalan',
        name: 'Teknik Sistem Perkapalan',
        building: 'Gedung E/F/G & Lab Terpadu',
        summary: 'Sistem propulsi, permesinan kapal, perpipaan maritim, kelistrikan kapal, dan efisiensi bahan bakar.',
        careers: ['Marine Systems Engineer', 'Ship Superintendent', 'Piping & Machinery Designer', 'Offshore Engineer'],
        iknRelevance: 'Modernisasi kapal ramah lingkungan dan operasional armada pendukung energi lepas pantai.'
      },
      {
        id: 'teknik-transportasi-laut',
        name: 'Teknik Transportasi Laut',
        building: 'Gedung E/F/G',
        summary: 'Manajemen pelayaran, ekonomi maritim, operasional terminal pelabuhan, dan jaringan tol laut.',
        careers: ['Port Operations Planner', 'Maritime Logistics Analyst', 'Shipping Manager', 'Konsultan Maritim'],
        iknRelevance: 'Mengoptimalkan konektivitas maritim ALKI II, Pelabuhan Kariangau, dan logistik laut IKN.'
      }
    ]
  }
]

export const ALL_PROGRAMS = FACULTIES.flatMap((fac) =>
  fac.programs.map((prog) => ({
    ...prog,
    facultyId: fac.id,
    facultyCode: fac.code,
    facultyName: fac.name
  }))
)

export const UKM_CATEGORIES = [
  { id: 'all', label: 'Semua Kategori' },
  { id: 'Event', label: 'Event Kampus' },
  { id: 'Ormawa', label: 'Ormawa & Himpunan' },
  { id: 'Riset', label: 'Riset & Teknologi' },
  { id: 'Minat & Bakat', label: 'Olahraga & Seni' },
  { id: 'Sosial & Bisnis', label: 'Kerohanian & Bisnis' }
]

export const UKM_LIST = [
  {
    id: 'spekta',
    name: 'SPEKTA ITK',
    category: 'Event',
    icon: 'fa-solid fa-star',
    members: '1.200+ Partisipan',
    schedule: 'Agenda Tahunan (Okt–Nov)',
    location: 'Auditorium Gedung A, E–G & Lapangan',
    summary:
      'Festival sains, teknologi, kompetisi inovasi pelajar dan mahasiswa tingkat nasional, serta pameran karya program studi ITK.',
    skills: ['Manajemen Acara', 'Sponsorship & Humas', 'Public Speaking', 'Kerja Tim Lintas Prodi']
  },
  {
    id: 'km-himpunan',
    name: 'KM ITK & Himpunan Mahasiswa Prodi',
    category: 'Ormawa',
    icon: 'fa-solid fa-people-group',
    members: '25 Himpunan + Kabinet KM',
    schedule: 'Rapat Mingguan & Program Semesteran',
    location: 'Sekretariat Ormawa & Gedung B/C/D',
    summary:
      'Wadah organisasi mahasiswa mulai dari Kabinet KM ITK, Senat Mahasiswa, hingga 25 Himpunan Program Studi untuk advokasi dan pengabdian.',
    skills: ['Kepemimpinan', 'Advokasi Mahasiswa', 'Manajemen Organisasi', 'Relasi Alumni']
  },
  {
    id: 'riset-robotika',
    name: 'UKM Riset, Robotika & Kapal Cepat',
    category: 'Riset',
    icon: 'fa-solid fa-robot',
    members: '320+ Anggota Aktif',
    schedule: 'Rabu & Sabtu, 16.00 – 19.00 WITA',
    location: 'Workshop Lab Terpadu 1 & 2',
    summary:
      'Komunitas pembinaan tim nasional Kontes Robot Indonesia (KRI), KRTI (Drone), KKCTBN (Kapal Cepat), dan PKM/PIMNAS.',
    skills: ['Embedded Systems', 'CAD & Prototyping', 'Karya Tulis Ilmiah', 'Kompetisi Nasional']
  },
  {
    id: 'olahraga-esports',
    name: 'UKM Olahraga & E-Sports',
    category: 'Minat & Bakat',
    icon: 'fa-solid fa-basketball',
    members: '450+ Anggota',
    schedule: 'Selasa, Kamis & Jumat, 16.30 WITA',
    location: 'Lapangan Outdoor & Student Lounge',
    summary:
      'Menaungi cabang futsal, basket, bulu tangkis, voli, panahan, bela diri, hingga divisi E-Sports kompetitif antar perguruan tinggi.',
    skills: ['Kerja Sama Tim', 'Kebugaran', 'Strategi Pertandingan', 'Penyelenggaraan Turnamen']
  },
  {
    id: 'seni-borneo',
    name: 'UKM Seni & Budaya Borneo',
    category: 'Minat & Bakat',
    icon: 'fa-solid fa-masks-theater',
    members: '260+ Anggota',
    schedule: 'Rabu & Jumat, 16.30 – 18.30 WITA',
    location: 'Plaza Gedung A & Studio Kreatif',
    summary:
      'Wadah tari tradisional Dayak/Kutai/Banjar, paduan suara mahasiswa (PSM ITK), musik akustik, teater, fotografi, dan sinematografi.',
    skills: ['Seni Pertunjukan', 'Fotografi & Videografi', 'Pelestarian Budaya', 'Produksi Panggung']
  },
  {
    id: 'kerohanian-sosial',
    name: 'Unit Kerohanian & Pengabdian Sosial',
    category: 'Sosial & Bisnis',
    icon: 'fa-solid fa-hand-holding-heart',
    members: '380+ Relawan',
    schedule: 'Kamis Sore & Aksi Akhir Pekan',
    location: 'Masjid Al-Fatih & Desa Binaan Karang Joang',
    summary:
      'LDK Al-Fatih, PMK, KMK, serta komunitas ITK Mengajar yang aktif membina masyarakat sekitar Karang Joang dan pesisir Balikpapan.',
    skills: ['Pengabdian Masyarakat', 'Mentoring Karakter', 'Manajemen Relawan', 'Sosial Kemasyarakatan']
  },
  {
    id: 'inkubator-startup',
    name: 'Inkubator Bisnis & Kewirausahaan',
    category: 'Sosial & Bisnis',
    icon: 'fa-solid fa-briefcase',
    members: '190+ Anggota',
    schedule: 'Sabtu Pagi (Mentoring & Diskusi)',
    location: 'Co-Working Gedung A & Gedung E–G',
    summary:
      'Program pembinaan wirausaha mahasiswa, persiapan hibah P2MW Kemdikbud, dan pengembangan produk digital maupun kuliner lokal.',
    skills: ['Business Model Canvas', 'Presentasi Bisnis', 'Pemasaran Digital', 'Pengembangan Produk']
  }
]

export const ADAPTATION_STAGES = [
  {
    id: 'pra-masuk',
    step: 'Tahap 1',
    title: 'Persiapan Pra-Masuk',
    timeframe: '1–2 Bulan Sebelum Kuliah',
    summary: 'Menyelesaikan administrasi daftar ulang, menentukan hunian, dan menyiapkan perlengkapan kuliah.',
    tasks: [
      { id: 'pra-1', title: 'Selesaikan verifikasi berkas, UKT/KIP-K, dan cetak KTM sementara', tag: 'Administrasi' },
      { id: 'pra-2', title: 'Tentukan tempat tinggal: daftar Asrama ITK atau survei kos Km. 13–15', tag: 'Hunian' },
      { id: 'pra-3', title: 'Siapkan laptop sesuai kebutuhan prodi, kalkulator saintifik, dan jas hujan', tag: 'Perlengkapan' },
      { id: 'pra-4', title: 'Kenali jalur menuju Jl. Soekarno-Hatta Km. 15 dan jadwal angkutan', tag: 'Transportasi' }
    ]
  },
  {
    id: 'orientasi',
    step: 'Tahap 2',
    title: 'Orientasi Kampus (PKKMB / SPIN ITK)',
    timeframe: 'Minggu Pengenalan Kampus',
    summary: 'Mengenal lingkungan akademik, layanan digital mahasiswa, dosen wali, dan kakak tingkat jurusan.',
    tasks: [
      { id: 'ori-1', title: 'Aktifkan email @student.itk.ac.id, akun Wi-Fi kampus, dan portal SIAKAD', tag: 'Digital' },
      { id: 'ori-2', title: 'Ikuti seluruh rangkaian PKKMB / SPIN ITK dengan baik', tag: 'Komunitas' },
      { id: 'ori-3', title: 'Kenali lokasi Gedung A (ULT), Gedung E–G, Masjid Al-Fatih, dan Kantin', tag: 'Orientasi' },
      { id: 'ori-4', title: 'Bergabung ke grup angkatan prodi dan simpan kontak dosen wali', tag: 'Akademik' }
    ]
  },
  {
    id: 'minggu-1-2',
    step: 'Tahap 3',
    title: 'Minggu 1–2 Perkuliahan',
    timeframe: 'Awal Semester 1',
    summary: 'Membiasakan jadwal kuliah Tahap Persiapan Bersama (TPB) dan memanfaatkan fasilitas perpustakaan.',
    tasks: [
      { id: 'm12-1', title: 'Finalisasi KRS bersama dosen wali dan catat kode ruang kelas', tag: 'Akademik' },
      { id: 'm12-2', title: 'Daftar keanggotaan Perpustakaan ITK di Gedung A', tag: 'Fasilitas' },
      { id: 'm12-3', title: 'Coba jadwal shuttle kampus pagi agar tidak terlambat kelas 07.30 WITA', tag: 'Transportasi' },
      { id: 'm12-4', title: 'Bentuk kelompok belajar untuk mata kuliah dasar (Kalkulus, Fisika, Pemrograman)', tag: 'Akademik' }
    ]
  },
  {
    id: 'bulan-1-3',
    step: 'Tahap 4',
    title: 'Bulan 1–3 Praktikum & UKM',
    timeframe: 'Menjelang UTS Pertama',
    summary: 'Memulai praktikum laboratorium, memilih organisasi prioritas, dan mengevaluasi kebiasaan belajar.',
    tasks: [
      { id: 'b13-1', title: 'Ikuti safety briefing K3 dan siapkan jas lab untuk Lab Terpadu 1 & 2', tag: 'Praktikum' },
      { id: 'b13-2', title: 'Hadiri Open House UKM dan pilih 1–2 organisasi yang sesuai minat', tag: 'UKM' },
      { id: 'b13-3', title: 'Buat catatan anggaran bulanan makan dan transportasi', tag: 'Keuangan' },
      { id: 'b13-4', title: 'Evaluasi hasil kuis sebelum UTS dan konsultasikan kendala ke dosen wali', tag: 'Akademik' }
    ]
  }
]

export const HOUSING_SCENARIOS = [
  {
    id: 'asrama',
    name: 'Asrama Mahasiswa ITK',
    distanceLabel: 'Di dalam kawasan kampus (0–400 m)',
    rentMonthly: 350000,
    utilitiesMonthly: 95000,
    transportMonthly: 60000,
    studyMiscMonthly: 220000,
    note: 'Pilihan paling hemat dan aman bagi mahasiswa baru; akses ke gedung kuliah cukup jalan kaki atau naik shuttle.'
  },
  {
    id: 'karang-joang',
    name: 'Kos Karang Joang (Km. 13–15)',
    distanceLabel: '0,6 – 2,5 km dari gerbang kampus',
    rentMonthly: 850000,
    utilitiesMonthly: 185000,
    transportMonthly: 220000,
    studyMiscMonthly: 250000,
    note: 'Pilihan paling populer di kalangan mahasiswa aktif; dekat warung makan, fotokopi, dan minimarket Km. 15.'
  },
  {
    id: 'balikpapan-kota',
    name: 'Kos / Hunian Pusat Kota Balikpapan',
    distanceLabel: '10 – 15 km dari kampus',
    rentMonthly: 1350000,
    utilitiesMonthly: 260000,
    transportMonthly: 480000,
    studyMiscMonthly: 290000,
    note: 'Dekat fasilitas kota dan pusat perbelanjaan, namun biaya sewa serta transportasi harian lebih tinggi.'
  }
]

export const MEAL_STYLES = [
  { id: 'hemat', label: 'Hemat (Warung & Masak Sendiri)', dailyCost: 35000 },
  { id: 'seimbang', label: 'Seimbang (Kantin & Warung Harian)', dailyCost: 50000 },
  { id: 'fleksibel', label: 'Fleksibel (Sesekali Kafe & Pesan Antar)', dailyCost: 70000 }
]

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Di mana lokasi tepat Kampus Institut Teknologi Kalimantan (ITK)?',
    answer:
      'Kampus ITK beralamat di Jl. Soekarno-Hatta Km. 15, Kelurahan Karang Joang, Kecamatan Balikpapan Utara, Kota Balikpapan, Kalimantan Timur 76127. Jaraknya sekitar 25–35 menit dari pusat kota Balikpapan.'
  },
  {
    id: 'faq-2',
    question: 'Ada berapa fakultas dan program studi S1 di ITK?',
    answer:
      'ITK memiliki 3 fakultas (FSTI, FRTI, dan FPB) yang menaungi 25 Program Studi jenjang Sarjana (S1) di bidang sains, teknologi informasi, rekayasa industri, infrastruktur, desain, dan teknologi maritim.'
  },
  {
    id: 'faq-3',
    question: 'Apakah tersedia asrama di dalam kampus untuk mahasiswa baru?',
    answer:
      'Ya, ITK menyediakan Asrama Mahasiswa di dalam kawasan kampus dengan gedung putra dan putri terpisah. Prioritas biasanya diberikan kepada mahasiswa baru penerima KIP-K dan perantau dari luar Kota Balikpapan.'
  },
  {
    id: 'faq-4',
    question: 'Bagaimana akses transportasi di dalam kawasan kampus seluas 300 Ha?',
    answer:
      'Mahasiswa dapat memanfaatkan layanan shuttle kampus yang berhenti di beberapa halte utama (Gerbang Km. 15, Gedung A, B/C/D, E/F/G, Lab Terpadu, Kantin, dan Asrama), berjalan kaki lewat trotoar teduh, atau menggunakan sepeda/kendaraan pribadi.'
  },
  {
    id: 'faq-5',
    question: 'Apakah masyarakat umum atau sekolah boleh berkunjung ke kampus ITK?',
    answer:
      'Boleh. Kunjungan perorangan maupun rombongan sekolah dapat mengajukan jadwal kunjungan melalui Unit Layanan Terpadu (ULT) di Gedung A atau mengisi formulir pada halaman Kontak di website ini.'
  }
]

export const VISIT_TOPICS = [
  'Informasi Pendaftaran & Program Studi',
  'Jadwal Kunjungan Sekolah / Instansi',
  'Pertanyaan Asrama & Biaya Hidup',
  'Layanan Akademik & ULT',
  'Lainnya'
]
