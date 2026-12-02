export type Project = {
  slug: string
  name: string
  kind: string
  summary: string
  description?: string
  role: string
  stack: string[]
  status: 'live' | 'repo' | 'private' | 'private-repo' | 'coming-soon'
  featured: boolean
  repoUrl?: string
  demoUrl?: string
  apiHealthUrl?: string
  cover?: string
  highlights?: string[]
  note?: string
  steps?: string[]
}

const gh = (repo: string) => `https://github.com/prasetyoaji07/${repo}`

export const projects: Project[] = [
  {
    slug: 'attendance-system',
    name: 'Attendance System',
    kind: 'Sistem absensi',
    summary:
      'Absensi karyawan berbasis shift dengan QR dinamis, GPS geofencing, dan device binding.',
    role: 'Proyek pribadi, dikerjakan sendiri',
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'MySQL (TiDB Cloud)',
      'Tailwind CSS',
      'JWT',
    ],
    status: 'repo',
    cover: '/projects/attendance.png',
    featured: true,
    repoUrl: gh('attendance-system'),
    apiHealthUrl:
      'https://attendance-system-1b594.containers.snapdeploy.app/api/health',
    demoUrl: 'https://attendance-system-sigma-ebon.vercel.app/login',
    highlights: [
      'Autentikasi JWT, penjadwalan roster, dan pengelolaan status kehadiran.',
      'Validasi check-in dan check-out dengan QR dinamis, GPS geofencing, dan device binding.',
      'Aturan bisnis dan database diuji dengan data simulasi.',
    ],
    steps: [
      'Klik tombol "Hidupkan server demo" di bagian Tautan. Server gratis tidur bila lama tidak dipakai, jadi butuh sekitar 30 sampai 90 detik untuk bangun.',
      'Tunggu sampai muncul tulisan "Server siap". Tombol akan berubah menjadi "Buka demo".',
      'Klik "Buka demo". Halaman login akan terbuka di tab baru.',
      'Login dengan akun demo: email: demo01-demo05, kata sandi: simulasi123.',
      'Izinkan akses kamera dan lokasi bila diminta, karena absen memakai selfie, QR, dan GPS.',
    ],
    note: 'Data uji simulasi.',
  },
  {
    slug: 'maintenance-system',
    name: 'Maintenance & Spare Part',
    kind: 'Sistem maintenance',
    summary:
      'Tiket maintenance multitahap, preventive maintenance otomatis, dan prediksi kebutuhan spare part.',
    role: 'Proyek pribadi, dikerjakan sendiri',
    stack: [
      'React 19',
      'Vite',
      'TypeScript',
      'Tailwind CSS',
      'Recharts',
      'Express',
      'MySQL (TiDB Cloud)',
      'JWT',
    ],
    status: 'repo',
    cover: '/projects/maintenance.png',
    featured: true,
    repoUrl: gh('maintenance-system'),
        apiHealthUrl:
      'https://maintenance-system-1b594.containers.snapdeploy.app/api/health',
    demoUrl: 'https://maintenance-system-xi.vercel.app',
    highlights: [
      'Login JWT dengan hak akses per peran.',
      'Alur tiket multitahap: laporan via QR, surat TTD Foreman dan SPV, penugasan mekanik, persetujuan part.',
      'Jadwal preventive maintenance otomatis, QR per mesin, dashboard MTTR dan downtime, laporan bulanan.',
      'Prediksi kebutuhan part dengan Weighted Moving Average dan backtest.',
    ],
    steps: [
      'Klik tombol "Hidupkan server demo" di bagian Tautan. Server gratis tidur bila lama tidak dipakai, jadi butuh sekitar 30 sampai 90 detik untuk bangun.',
      'Tunggu sampai muncul tulisan "Server siap", lalu klik "Buka demo". Halaman login terbuka di tab baru.',
      'Login sebagai Leader Divisi A (leader@divisia.com / Divisi#2026), buka Lapor Kerusakan, pilih mesin, isi keluhan, kirim laporan, lalu teruskan ke Installer lewat menu Alur Divisi.',
      'Keluar, login Installer (installer@divisia.com / Divisi#2026), buka Alur Divisi, isi hasil pemeriksaan, klik Minta Tanda Tangan.',
      'Tanda tangani surat sebagai Foreman (foreman@divisia.com / Divisi#2026) dan SPV Divisi (spv@divisia.com / Divisi#2026) lewat menu TTD Surat.',
      'Login SPV Maintenance (flick@supervisor.com / Supervisor#2026) untuk menugaskan mekanik, melihat Dashboard, Prediksi, dan Analisis Mesin. Akun mekanik: pedri@teknisi.com / Teknisi#2026.',
    ],
    note: 'Data uji simulasi.',
  },
  {
    slug: 'wonderfool',
    name: 'Wonderfool',
    kind: 'Toko online brand pakaian',
    summary:
      'Website toko online untuk brand pakaian sendiri: katalog, keranjang, dan pemesanan lewat WhatsApp, dengan animasi scroll.',
    role: 'Proyek pribadi, brand dan website dikerjakan sendiri',
    stack: [
      'Next.js 15',
      'TypeScript',
      'Tailwind CSS',
      'GSAP',
      'Zustand',
      'React 19',
    ],
    status: 'private-repo',
    featured: true,
    cover: '/projects/WF.png',
    demoUrl: 'https://wonderfool-one.vercel.app',
    highlights: [
      'Beranda, katalog produk, dan keranjang dengan pilihan ukuran; isi keranjang tersimpan di browser (Zustand).',
      'Keranjang otomatis menjadi pesan WhatsApp berisi item, ukuran, dan total.',
      'Animasi scroll dan transisi halaman dengan GSAP dan Lenis, mengikuti sistem desain sendiri (token warna, font, spasi).',
    ],
    steps: [
      'Klik "Buka demo". Website terbuka di tab baru, tidak perlu login.',
      'Buka katalog, pilih produk dan ukuran, lalu tambahkan ke keranjang.',
      'Buka keranjang dan klik tombol pesan. Isi keranjang otomatis menjadi pesan WhatsApp berisi item, ukuran, dan total.',
    ],
    note: 'Brand belum dirilis. Repositori privat, kode tidak dipublikasikan.',
  },
    {
    slug: 'warkopolo',
    name: 'Warkopolo',
    kind: 'Sistem pemesanan restoran',
    summary:
      'Aplikasi pelanggan, aplikasi kasir, dan REST API untuk pemesanan restoran.',
    role: 'Proyek pribadi, dikerjakan sendiri',
    stack: [
      'React (Vite)',
      'Node.js',
      'Express',
      'MySQL (Aiven Cloud)',
      'Git/GitHub',
    ],
    status: 'repo',
    featured: true,
    cover: '/projects/warkopolo.png',
    repoUrl: gh('warkopolo'),
    apiHealthUrl: 'https://warkopolo-1b594.containers.snapdeploy.app/products',
    demoUrl: 'https://warkopolo.vercel.app',
    highlights: [
      'Alur status pesanan, validasi input, dan pengelolaan meja secara transaksional.',
      'Pembatalan booking yang tidak hadir, penyelesaian pesanan, dan pengosongan meja otomatis.',
    ],
        steps: [
      'Klik tombol "Hidupkan server demo" di bagian Tautan. Server gratis tidur bila lama tidak dipakai, jadi butuh sekitar 30 sampai 90 detik untuk bangun.',
      'Tunggu sampai muncul tulisan "Server siap", lalu klik "Buka demo". Aplikasi pelanggan terbuka di tab baru. Tidak perlu login.',
      'Lihat daftar menu di Home, lalu klik e-Order di menu atas. Tambahkan beberapa menu ke keranjang.',
      'Pilih "Ambil", isi nama dan nomor HP (9 sampai 15 angka), pilih QRIS, dan tunggu simulasi pembayaran selesai. Tidak ada uang yang diproses.',
      'Buka "Status pesanan" untuk melihat pesananmu. Status pesanan diubah oleh aplikasi kasir, yang tidak dibuka untuk umum pada demo ini.',
      'Coba juga "Book table": pilih tanggal Besok, jam, jumlah tamu, dan meja di denah, isi data, lalu bayar DP lewat simulasi QRIS.',
    ],
    note: 'Data uji simulasi. Pembayaran hanya simulasi. Aplikasi kasir tidak dibuka untuk umum pada demo ini, jadi status pesanan tidak berubah.',
  },
  {
    slug: 'technova-ecommerce',
    name: 'TechNova',
    kind: 'E-commerce smartphone',
    summary:
      'Backend toko smartphone dengan Express 5, SQLite, dan integrasi Gemini API.',
    role: 'Pengembang',
    stack: ['Node.js', 'Express 5', 'SQLite', 'Gemini API', 'Vanilla JS'],
    status: 'repo',
    featured: true,
    repoUrl: gh('technova-ecommerce'),
  },
  {
    slug: 'mulai-bot-gratiz',
    name: 'Mulai Bot Gratiz',
    kind: 'Chatbot gizi',
    summary:
      'Chatbot asisten gizi dan makan sehat berbasis Gemini API, proyek akhir Hacktiv8.',
    role: 'Pengembang',
    stack: ['Node.js', 'Express', 'Vanilla JS', 'Gemini API'],
    status: 'repo',
    featured: true,
    repoUrl: gh('mulai-bot-gratiz'),
  },
  {
    slug: 'kecaknik-food',
    name: 'Kecaknik Food',
    kind: 'Sistem pemesanan makanan',
    summary:
      'Pemesanan makanan untuk satu brand: pelanggan tanpa akun, satu admin, pembayaran transfer atau tunai.',
    role: 'Pengembang',
    stack: ['React', 'Vite', 'Express', 'MariaDB', 'Leaflet'],
    status: 'repo',
    featured: true,
    repoUrl: gh('kecaknik-food'),
  },
  {
    slug: 'setujuan-coffee',
    name: 'Prediksi Produk Setujuan Coffee',
    kind: 'Skripsi',
    summary:
      'Prediksi permintaan produk dengan Weighted Moving Average dan grafik interaktif Highcharts.',
    role: 'Penulis skripsi dan pengembang',
    stack: ['PHP', 'MySQL', 'Bootstrap', 'jQuery', 'Highcharts'],
    status: 'private',
    featured: true,
  },
  {
    slug: 'berkah-mobilindo',
    name: 'Berkah Mobilindo',
    kind: 'Proyek freelance',
    summary:
      'Proyek freelance untuk klien Berkah Mobilindo, dibangun dengan Next.js dan MariaDB.',
    role: 'Pengembang freelance',
    stack: ['Next.js', 'JavaScript', 'MariaDB'],
    status: 'private',
    featured: true,
    note: 'Proyek klien: kode dan tampilan tidak dipublikasikan.',
  },
]

export const copy = {
  title: 'Proyek pilihan',
  detail: 'Lihat detail',
  code: 'Lihat kode',
  view: 'Lihat',
  coverAlt: 'Tangkapan layar',
  back: 'Kembali ke proyek',
  publicRepo: 'Repositori publik',
  summary: 'Ringkasan',
  role: 'Peran saya',
  flow: 'Alur utama',
  note: 'Catatan',
  stack: 'Stack',
  links: 'Tautan',
  demo: 'Buka demo',
  next: 'Proyek berikutnya',
  wake: {
    button: 'Hidupkan server demo',
    waking: 'Server sedang dibangunkan, harap tunggu',
    ready: 'Server siap. Klik tombol di atas untuk menuju demo.',
    failed: 'Server belum merespons. Coba lagi sebentar lagi.',
    openLink: 'Buka server langsung',
    open: 'Buka demo',
  },
}

export const statusLabel: Partial<Record<Project['status'], string>> = {
  private: 'Proyek privat',
  'private-repo': 'Repositori privat',
  'coming-soon': 'Segera hadir',
}
