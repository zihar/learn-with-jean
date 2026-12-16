# Learn With Jean

Aplikasi belajar sambil bermain untuk anak **TK sampai SD**, dibuat untuk layar sentuh (iPad & tablet). Beranda berisi beberapa permainan; semua berbagi mesin yang sama (suara, animasi, skor, mode terang/gelap, dan pengenalan suara bila didukung).

**Mainkan:** https://zihar.github.io/learn-with-jean/

## Permainan

- 🔢 **Angka** — Kartu angka (sebut, cek suara opsional), Dengar & pilih, Gambar angka. Rentang 1–120.
- 🔤 **Huruf** — Kartu huruf A–Z dengan contoh kata & gambar, Dengar & pilih, Telusuri huruf.
- 🍎 **Berhitung** — hitung benda lalu pilih jumlahnya; mode "lebih banyak" untuk membandingkan.
- 🔺 **Bentuk & Warna** — kenali bentuk, kenali warna, dan "lanjutkan pola".
- ➕ **Tambah** — penjumlahan bergambar untuk anak SD awal (sampai 20).
- 🍒 **Pasangan 10** — *number bond* (memecah angka, kotak sepuluh) dan **Buat 10** langkah demi langkah (cara ceri: 8 + 5 → 8 + 2 + 3).
- ⏱️ **Latihan Cepat** — 10 soal tambah/kurang dengan papan angka, timer, dan rekor pribadi.
- 🧩 **Soal Cerita** — model batang: digabung, diambil, bandingkan (selisih), dan kelompok sama besar (awal perkalian).
- 🤖 **Algoritma**: materi cerita (apa itu algoritma, langkah berurutan, rintangan, bug), lalu latihan menyusun panah langkah, menghindari batu, dan mencari panah yang salah.
- 🧠 **Memory** — cocokkan pasangan kartu; tema hewan/buah/angka/huruf, 3–8 pasang.

Aplikasi **dwibahasa (Inggris/Indonesia)**: pilihan bahasa di pojok kanan atas mengganti seluruh teks dan suara. Bawaannya **Inggris**. Bahasa, skor, dan preferensi tersimpan otomatis.

## Karakter

Empat teman memandu anak: **Kiko** (anjing shiba), **Mochi** (lobak detektif), **Sora**, dan **Taro**. Setiap aktivitas punya satu karakter pemandu (sesuai ilustrasi di kartu menunya) yang memberi instruksi lewat balon kata dan bereaksi atas jawaban: merayakan saat benar, sedih saat salah. Setiap 10 bintang, karakter itu muncul membawa hadiah (kado, peti harta, medali, atau piala). Di beranda, ketuk karakternya untuk ganti teman.

Aset ada di `assets/`: `menu/` (ilustrasi kartu menu per aktivitas), `char/` (4 ekspresi per karakter: senang, berpikir, sedih, merayakan), `ui/` (ikon), dan `bg.jpg` (latar sekolah sakura).

## Fitur suara (mikrofon)

Beberapa permainan angka bisa dijawab dengan suara (Web Speech API bawaan browser).

- Berfungsi di **Safari (iOS/iPadOS 14.5+)** dan **Chrome/Edge** di komputer, lewat **HTTPS**.
- Buka di **Safari sebagai tab biasa** di iPad; saat pertama menekan 🎤, pilih **Allow**. Butuh internet.
- Jika browser tidak mendukung, tombol mikrofon otomatis disembunyikan.

## Teknis

- Satu berkas `index.html` plus gambar di `assets/` (WebP), tanpa dependensi build (hanya font Google).
- Ikon layar depan: `apple-touch-icon.png` (bintang tersenyum) — mendukung "Add to Home Screen".
- Di-host gratis lewat GitHub Pages (otomatis HTTPS).
