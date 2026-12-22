# Cinnamoroll-inspired Portfolio — Nabila Putri Karni

Website portofolio React berdasarkan informasi CV yang diberikan. Tema Cinnamoroll biru pastel dengan foto profil di dalam bingkai.

## Menjalankan project

Pastikan Node.js sudah terpasang. Buka folder ini di VS Code, lalu jalankan:

```bash
npm install
npm run dev
```

Buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`).

Untuk mengecek hasil build:

```bash
npm run build
npm run preview
```

## Struktur utama

- `src/App.jsx` — halaman dan komponen utama.
- `src/data.js` — data profil, proyek, dan skill yang diambil dari CV.
- `src/styles.css` — seluruh styling dan responsive layout.
- `public/images/referensi-layout-portofolio.jpeg` — screenshot referensi yang dikirim pengguna.

## Gambar (folder `public/images`)

- `foto_bingkai.jpg`: fotomu yang sudah dipotong untuk bingkai. Untuk ganti foto, timpa file ini (rasio 23:26).
- `bingkai.webp`: bingkai Cinnamoroll. Posisi foto diatur di `.photo-frame .photo` pada `styles.css`.
- `cinna_terbang.webp`, `cinna_stroberi.webp`: stiker.

## Catatan aset

Cinnamoroll adalah karakter milik Sanrio. Gambar di sini cocok untuk portofolio pribadi, bukan untuk keperluan komersial.
