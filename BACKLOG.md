# Backlog — ide menu baru

Hasil riset (16 Des 2026): isi aplikasi dibandingkan dengan Kurikulum Merdeka Fase A (kelas 1–2), Common Core (K–1), kurikulum SD Jepang kelas 1, serta Lingokids dan Khan Academy Kids.

## Prioritas tinggi (materi inti kelas 1 yang belum ada)

- [x] 🕐 **Jam**: jam analog, baca jam tepat dan setengah, atur jarum sendiri. Ada di ketiga kurikulum untuk kelas 1.
- [x] 🔟 **Puluhan & Satuan**: balok puluhan dan satuan, bilangan sampai 100, susun dan urai (34 = 3 puluhan + 4 satuan). Inti Fase A, lanjutan dari Pasangan 10.
- [x] 📖 **Suku Kata / Membaca**: ba-bi-bu dirangkai jadi kata (bo + la = bola). Versi Inggris: phonics kata pendek (c-a-t).
- [x] 📏 **Ukur & Bandingkan**: lebih panjang atau berat, urutkan, ukur dengan satuan tidak baku.

## Prioritas menengah

- [x] 📊 **Piktogram**: turus dan grafik gambar, paling banyak 4 kategori (Fase A).
- [x] 💰 **Uang Rupiah**: kenal koin dan uang kertas, main belanja di warung.
- [x] 🤖 **Algoritma**: susun panah langkah, rintangan, cari bug (v12).
- [x] 🗣️ **Kosakata Inggris**: hewan, anggota tubuh, makanan.

## Murah dibuat (aset sudah ada)

- [x] 😊 **Perasaan**: tebak perasaan karakter dari posenya (senang, sedih, berpikir, merayakan).
- [x] Gamifikasi dengan aset yang belum terpakai: 🪙 koin (kumpulkan hadiah), 🔒 gembok (level terbuka bertahap), ❤️ hati (nyawa di Latihan Cepat), 💡 petunjuk (karakter berpose berpikir lalu memberi petunjuk).

Semua menu di atas yang dicentang dibuat di v12–v13; gamifikasi di v15.

Di luar daftar ini, v18–v23 menambah: 💡 Asah Otak, 💻 Coding Anak, 🔊 Phonics & Pelafalan (ID/EN/pinyin), 👑 Cerita Princess, 🇰🇷 Bahasa Korea, kata Mandarin di kartu Huruf, dan tutorial pembuka. v27 menambah 🦾 Robotik Anak, v28–v29 ✍️ Tulis Mandarin, v31 🎯 Latih Fokus, v34 ⚡ Tangkas & 🧐 Nalar, v35 🦁 Leo, 📅 Latihan Hari Ini dan kategori beranda, v36–v37 🐢 balapan Kura-kura, v38 👤 profil (PIN dihapus di v43, diganti gerbang orang tua), v39–v40 🏆 sertifikat.

## Menunggu

- [ ] Sesuaikan aktivitas dengan buku Sakamoto setelah ada contoh bukunya (anak baru mulai les).
- [ ] Ilustrasi menu untuk menu baru (gaya sama dengan `assets/menu/`): Algoritma, Jam, Puluhan & Satuan, Ukur & Bandingkan, Uang Rupiah, Piktogram, Suku Kata, Kosakata Inggris, Perasaan, Coding Anak, Robotik Anak, Tulis Mandarin, Latih Fokus, Tangkas & Cepat, Latih Nalar, Phonics & Pelafalan, Bahasa Korea. Sementara kartunya memakai pose karakter.
- [x] Tombol untuk mematikan timer balapan Kura-kura (v62, bawaannya mati).
- [ ] Premium: tentukan harga (`PLANS`) dan daftar menu premium (`PREMIUM_ACTS`).
- [ ] Premium: akun orang tua + server (status langganan dicek di server, bukan `localStorage`), payment gateway berlangganan (QRIS/e-wallet), kebijakan privasi & refund. Lalu nyalakan `PAYWALL`.
- [ ] Link ajakan di sertifikat: dibiarkan, dihapus, atau dicatat (butuh server).
- [x] (v64) Suara Inggris: ganti rekaman Noelle (lisensi Apple tidak mengizinkan pemakaian komersial) sebelum aplikasi dijual.
- [x] Suara Indonesia per karakter (v63).

## Mengacu ke Khan Academy Kids (riset 28 Des 2026)

- [x] Layar soal satu layar penuh (v62).
- [x] Beranda satu tombol Play dan lima teman (v66).
- [x] Jalur Play: 5 permainan dengan level otomatis (v66). Batas 8 dan 5 dari 10 masih perlu dicoba anak.
- [ ] Satu sistem hadiah: pilih topi atau mainan untuk karakter, lihat di kamarnya.
- [ ] Interaksi lain: seret benda, mewarnai bebas, buku cerita bersuara (Cerita & Bicara sudah ada, v64).

## Ditunda: Lari Hitung (menunggu paket 3D)

Ide 30 Des 2026: permainan lari 3 jalur untuk hitung cepat. Ditunda sampai paket 3D karakter yang sedang dibuat siap dipakai.

- Karakter berlari, soal di atas (3 + 4), tiga gerbang berisi angka datang dari depan. Anak menggeser karakter ke gerbang yang benar.
- Benar: gerbang terbuka, dapat bintang, sedikit lebih cepat. Salah: tersandung, melambat, soal yang sama muncul lagi. Tidak ada game over.
- Koin dan rintangan kecil di antara soal. Kecepatan menyesuaikan anak, level memakai aturan jalur Play.
- Butuh karakter tampak belakang; gambar 2D di `assets/karakter/` hanya tampak depan.
- Nama dan gaya milik sendiri, bukan tiruan Subway Surfers.
- Ide lain dengan animasi yang sama: Lompat Kata (batu suku kata), Tangkap Huruf, Beri Makan Mochi (seret apel sejumlah yang diminta).
