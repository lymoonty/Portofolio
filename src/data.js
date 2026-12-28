export const profile = {
  name: 'Nabila Putri Karni',
  role: 'Informatics Student · Aspiring Software Developer',
  location: 'Samarinda, Kalimantan Timur, Indonesia',
  email: 'bila7634@gmail.com',
  instagram: 'https://www.instagram.com/na_bilapk',
  github: 'https://github.com/lymoonty',
  summary: 'Mahasiswi S1 Informatika Universitas Mulawarman semester 5 yang memiliki ketertarikan pada pengembangan perangkat lunak, aplikasi mobile, dan pengembangan web. Memiliki pengalaman mengerjakan berbagai proyek akademik menggunakan Flutter, Dart, PHP, Python, dan teknologi lainnya. Memahami dasar pengembangan aplikasi, pengelolaan database, serta pemrograman. Memiliki semangat belajar yang tinggi, teliti, bertanggung jawab, dan mampu bekerja sama dalam tim.'
};

export const projects = [
  {
    icon: 'cherrybomb',
    ratio: 1400 / 706, // lebar / tinggi screenshot, supaya bingkainya pas
    title: 'CherryBomb — Aplikasi Toko Permen',
    period: 'Oktober 2026',
    category: 'Mobile Development',
    description: 'Aplikasi toko permen dengan Flutter dan Firebase: katalog, racik toples, keranjang, dan halaman admin. Proyek akhir kelompok mata kuliah Pemrograman Piranti Bergerak.',
    points: ['Berkontribusi dalam pengembangan aplikasi toko permen berbasis Flutter dan Dart bersama tiga anggota tim', 'Mengembangkan fitur CRUD (Create, Read, Update, Delete) produk pada halaman admin', 'Membantu proses pengembangan dan penyesuaian kode serta komponen aplikasi', 'Berkolaborasi dengan anggota tim dalam mengintegrasikan dan menyempurnakan aplikasi'],
    stack: ['Flutter', 'Dart', 'Firebase', 'Provider'],
    context: 'Proyek akhir Pemrograman Piranti Bergerak, tim 4 orang',
    details: [
      'CherryBomb adalah toko permen bertema kawaii dengan warna pink, krem, dan mint. Ada dua peran: pembeli dan admin, yang dibedakan dari email saat login.',
      'Pembeli bisa mencari permen, menyimpan favorit, meracik toples, lalu checkout dengan alamat dan pilihan pengiriman. Admin mengelola produk, memproses pesanan, dan memantau penjualan lewat dashboard.',
      'Data disimpan di Cloud Firestore dan tampil secara real-time. Saat checkout, stok diperiksa dan dikurangi dalam satu transaksi supaya tidak bisa minus.'
    ],
    features: [
      'Daftar dan login dengan Firebase Authentication',
      'Katalog dengan pencarian, filter kategori, dan favorit',
      'Toples racik: pilih 10 permen, diskon 15%',
      'Keranjang, kode promo, checkout, dan riwayat pesanan',
      'Mini game Ledakkan Ceri berhadiah kupon, sekali sehari',
      'Poin Ceri dan level member',
      'Halaman admin: dashboard grafik, kelola produk, dan status pesanan'
    ],
    images: [
      { file: 'ss_cherrybomb.webp', alt: 'Beranda pembeli CherryBomb' },
      { file: 'ss_cherrybomb_racik.webp', alt: 'Halaman Toples Racik' },
      { file: 'ss_cherrybomb_keranjang.webp', alt: 'Keranjang dan kode promo' },
      { file: 'ss_cherrybomb_profil.webp', alt: 'Kupon dan riwayat pesanan di profil' }
    ],
    link: 'https://github.com/ajivakuliah/PBB-Pengujian-Akhir'
  },
  {
    icon: 'karirmatch',
    ratio: 1400 / 804, // lebar / tinggi screenshot, supaya bingkainya pas
    title: 'KarirMatch — Website Rekomendasi Jurusan dan Karier',
    period: 'Februari – Mei 2026',
    category: 'Web Development',
    description: 'Website rekomendasi jurusan dan karier dari tes kepribadian MBTI dan minat bakat RIASEC.',
    points: ['Berkontribusi dalam pengembangan tampilan landing page website KarirMatch', 'Membuat dan menyusun elemen antarmuka agar informasi website mudah dipahami pengguna', 'Mengimplementasikan desain halaman menggunakan teknologi web'],
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    context: 'Proyek akademik tim',
    details: [
      'KarirMatch membantu siswa mencari jurusan dan karier yang cocok lewat tes kepribadian MBTI dan minat bakat RIASEC.',
      'Setelah membuat akun dan mengerjakan tes, siswa mendapat tipe MBTI, profil minat utama, serta daftar rekomendasi karier dan jurusan. Hasil terakhirnya tersimpan di dashboard siswa.',
      'Di sisi admin tersedia halaman untuk mengelola data jurusan, karier, soal tes, pengguna, dan hasil tes.'
    ],
    features: [
      'Landing page berisi cara kerja, keunggulan, FAQ, dan kontak',
      'Registrasi dan login siswa',
      'Tes MBTI dan RIASEC',
      'Rekomendasi karier dan jurusan',
      'Dashboard siswa berisi profil dan hasil tes',
      'Panel admin untuk mengelola data'
    ],
    images: [
      { file: 'ss_karirmatch.webp', alt: 'Dashboard siswa dengan hasil tes' },
      { file: 'ss_karirmatch_beranda.webp', alt: 'Halaman depan website' },
      { file: 'ss_karirmatch_cara_kerja.webp', alt: 'Bagian cara kerja di halaman depan' }
    ],
    link: 'https://github.com/ajivakuliah/KomasYoubrikmaihart'
  },
  {
    icon: 'bunga',
    ratio: 960 / 961, // lebar / tinggi screenshot, supaya bingkainya pas
    title: 'Klasifikasi Citra Bunga — Machine Learning',
    period: 'Oktober – November 2026',
    category: 'Machine Learning',
    description: 'Website yang mengenali 5 jenis bunga dari foto (daisy, dandelion, mawar, bunga matahari, tulip) memakai model CNN buatan sendiri.',
    points: ['Mengembangkan sebagian besar kode program untuk model klasifikasi citra bunga menggunakan metode Convolutional Neural Network (CNN)', 'Melakukan pengolahan dan persiapan dataset gambar sebelum digunakan dalam proses pelatihan model', 'Berkolaborasi dalam pengumpulan, pemilahan, dan pemeriksaan gambar bunga berdasarkan lima kategori' , 'Bekerja sama dengan rekan tim dalam mengintegrasikan model klasifikasi dengan aplikasi'],
    stack: ['Python', 'Custom CNN', 'TensorFlow Lite', 'Flutter Web'],
    context: 'Proyek akhir praktikum, dikerjakan bersama tim',
    details: [
      'Website ini menebak jenis bunga dari foto yang diunggah. Ada lima kelas: daisy, dandelion, mawar, bunga matahari, dan tulip.',
      'Modelnya CNN yang kami susun sendiri, lalu diubah ke format TensorFlow Lite. Tampilannya dibuat dengan Flutter Web.',
      'Prediksi berjalan langsung di browser. Foto diubah ke ukuran 160 × 160 piksel, diproses model, lalu hasilnya muncul beserta persentase keyakinan untuk tiap kelas.'
    ],
    features: [
      'Unggah foto bunga dari perangkat',
      'Pratinjau foto sebelum diproses',
      'Nama bunga hasil prediksi dan tingkat keyakinannya',
      'Perbandingan persentase kelima kelas'
    ],
    images: [{ file: 'ss_bunga.webp', alt: 'Hasil prediksi foto dandelion' }],
    link: 'https://github.com/ajivakuliah/PA-KB'
  }
];

export const skillGroups = [
  { title: 'Bahasa Pemrograman', items: ['Dart', 'PHP', 'Python', 'C++', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Web & Mobile', items: ['Flutter', 'Bootstrap', 'Pengembangan Antarmuka Aplikasi'] },
  { title: 'Database & Tools', items: ['MySQL', 'SQLite', 'Firebase', 'Visual Studio Code', 'Android Studio', 'Git', 'GitHub'] },
  { title: 'Data & Machine Learning', items: ['Preprocessing', 'Klasifikasi Citra', 'CNN', 'TensorFlow Lite'] },
  { title: 'Personal & Bahasa', items: ['Problem Solving', 'Berpikir Analitis', 'Kerja Sama Tim', 'Adaptasi', 'Ketelitian', 'Indonesia (Native)', 'Inggris (Menengah)'] }
];