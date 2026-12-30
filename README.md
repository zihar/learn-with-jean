# Learn With Sora

<img src="assets/logo.png" alt="Learn With Sora" width="360">

Aplikasi belajar sambil bermain untuk anak **TK sampai SD**, dibuat untuk layar sentuh (iPad & tablet). Beranda (v66) berisi satu tombol **Play** dan lima teman yang masing-masing memegang satu bidang (Kiko: Matematika, Mochi: Logika & Coding, Sora: Baca & Bahasa, Taro: Duniaku, Leo: Fokus & Cepat), total 32 permainan plus **Latihan Hari Ini** di halaman Leo; semua berbagi mesin yang sama (suara, animasi, skor, mode terang/gelap, dan pengenalan suara bila didukung).

**Mainkan:** https://zihar.github.io/learn-with-jean/

## Permainan

- 🔢 **Angka** — Kartu angka (sebut, cek suara opsional), Dengar & pilih, Gambar angka. Rentang 1–120.
- 🔤 **Huruf** — Kartu huruf A–Z dengan contoh kata & gambar (kata bisa ditampilkan dalam bahasa Indonesia, Inggris, atau Mandarin), Dengar & pilih, Telusuri huruf.
- 🍎 **Berhitung** — hitung benda lalu pilih jumlahnya; mode "lebih banyak" untuk membandingkan; mode **Beri makan Mochi** (`runFeed`): anak menyeret atau mengetuk buah ke piring sampai jumlahnya pas, lalu menekan "Sudah!". Beginner 1–10 dan dihitung bersuara, Intermediate melanjutkan dari buah yang sudah ada di piring, Advanced dua jenis buah sekaligus. Setelah salah, buah di piring diberi nomor.

**Menu bergambar (`MENU`):** 26 permainan yang punya sub permainan dibuka dengan kartu bergambar besar; karakter menyebut nama kartu yang diketuk, dan tombol kembali membawa anak ke kartu itu lagi. Di jalur Play tidak ada kartu: sub permainan bergantian sendiri setelah sejumlah bintang (angka terakhir tiap baris `MENU`; 0 = tidak ikut jalur), lewat `turned()` di awal tiap ronde. Tombol pojok hanya berisi level dan pengaturan. Menambah sub permainan: tambahkan juga di `MENU`, lalu rekam namanya dengan `tools/make-voice.cjs`.
- 🔺 **Bentuk & Warna** — kenali bentuk, kenali warna, dan "lanjutkan pola".
- ➕ **Tambah** — penjumlahan bergambar untuk anak SD awal (sampai 20).
- 🍒 **Pasangan 10** — *number bond* (memecah angka, kotak sepuluh) dan **Buat 10** langkah demi langkah (cara ceri: 8 + 5 → 8 + 2 + 3).
- ⏱️ **Latihan Cepat** — 10 soal tambah/kurang dengan papan angka, timer, dan rekor pribadi.
- 🧩 **Soal Cerita** — model batang: digabung, diambil, bandingkan (selisih), dan kelompok sama besar (awal perkalian).
- 🤖 **Algoritma**: materi cerita (apa itu algoritma, langkah berurutan, rintangan, bug), lalu latihan menyusun panah langkah, menghindari batu, dan mencari panah yang salah.
- 🧱 **Puluhan & Satuan**: balok puluhan dan satuan, susun, urai (sampai 99).
- 🕐 **Jam**: baca jam analog dan atur jarumnya (jam tepat dan setengah).
- 📏 **Ukur & Bandingkan**: paling panjang atau pendek, lebih berat atau ringan, ukur dengan klip.
- 💰 **Uang Rupiah**: kenal koin dan uang kertas, hitung jumlahnya, belanja dengan uang pas.
- 📊 **Piktogram**: hitung satu jenis benda, baca grafik gambar.
- 📖 **Suku Kata / Phonics**: suku kata, rangkai kata, baca kata (bahasa Inggris: huruf awal dan kata pendek).
- 🗣️ **Kosakata Inggris**: hewan, tubuh, makanan, benda; selalu diucapkan dalam bahasa Inggris.
- 😊 **Perasaan**: tebak perasaan dari wajah karakter dan dari cerita.
- 🧠 **Memory** — cocokkan pasangan kartu; tema hewan/buah/angka/huruf, 3–8 pasang.
- 💡 **Asah Otak**: pola, logika, bentuk, angka, dan memori (lihat sebentar, lalu jawab).
- 🧐 **Latih Nalar**: Kelompok (masukkan gambar ke kelompoknya), Urutan (apa yang terjadi duluan), Siapa (baca petunjuk lalu simpulkan), 4 level.
- 🎯 **Latih Fokus**: 5 permainan (Tangkap bintang saja, Cari yang beda, Ketuk angka berurutan, Ikuti gelas berisi bintang, Tiru Garis: salin gambar garis antar titik dari contoh, misalnya rumah, ikan, roket, robot), 4 level sampai Expert.
- ⚡ **Tangkas & Cepat**: Reaksi (ketuk saat lampu hijau), Balon (pecahkan warna yang diminta), Kilat (cari gambar yang sama dalam 30 detik), 4 level.
- 📅 **Latihan Hari Ini**: 15 menit bersama Leo (5 menit Fokus, 5 menit Nalar, 5 menit Tangkas), waktu dihitung hanya saat layar terbuka, bonus 5 bintang sekali sehari, plus tips untuk orang tua.
- 💻 **Coding Anak**: 4 level (panah, maju & belok, pengulangan, kumpulkan bintang), 5 soal per level.
- 🦾 **Robotik Anak**: proyek robot untuk dikerjakan bersama orang tua, 3 jenjang: TK (robot kardus, jadi robot, capit), SD (mobil dinamo, lengan hidrolik, robot gambar), SMA (Arduino: penghindar rintangan, pengikut garis, lengan servo, lengkap dengan kode). Setiap proyek punya perkiraan waktu dan biaya, daftar bahan dan langkah yang bisa dicentang, serta catatan keamanan. Progres tersimpan, dan proyek yang selesai memberi 1 bintang.
- 🔊 **Phonics & Pelafalan**: bunyi huruf, gabung bunyi, bunyi khusus, dan latihan mengucapkan dengan koreksi per bagian kata. Bahasa Indonesia, Inggris, dan pinyin Mandarin (termasuk nada).
- 👑 **Cerita Princess**: 4 cerita pendek bergambar dengan satu pertanyaan, dalam bahasa Indonesia, Inggris, atau Mandarin.
- 🎤 **Cerita & Bicara** (v64): 4 cerita pendek untuk latihan bicara, dalam bahasa Indonesia atau Inggris. Tiap halaman satu kalimat berwarna (Inggris: bunyi awal merah; Indonesia: per suku kata) dengan artinya. Anak mendengar, menekan 🎤, lalu menirukan: kata yang jelas jadi hijau, sisanya diulang. Level menentukan berapa banyak kata yang harus jelas (60%, 80%, semua). Di akhir ada pertanyaan bebas untuk bercerita. Karakternya bergerak dan mulutnya mengikuti suara (`assets/karakter/`, lihat `PANDUAN.md` di sana). Ceritanya ada di `BIC` di `index.html`.
- 🇰🇷 **Bahasa Korea**: Hangul, kata, salam, dan latihan mendengar.
- ✍️ **Tulis Mandarin**: tebalkan huruf Mandarin dengan mengikuti titik-titik sesuai urutan goresan, tab Huruf dan Kata Anak, 3 level berisi 12 item. Data goresan dari Make Me a Hanzi (Arphic Public License, lihat `assets/hanzi/ARPHICPL.TXT`).
- 🎌 **Matematika Jepang** (Premium): soal bergaya lembar kerja matematika Jepang, dengan gambar sendiri. Banyak (paling banyak/sedikit, kedua, ketiga, atau sama dengan kartu), Ukuran (lingkaran paling besar/kecil, kedua…), Kode bentuk (◎=1, △=2…; ketuk angkanya), Bayangan (siluet → gambar), Paling atas (bentuk bertumpuk), Kubus (hitung termasuk yang tersembunyi). 3 level.
- 🌍 **Geografi 3D**: globe yang bisa diputar, di-zoom, dan diketuk. Jelajah (paspor 31 negara, per anak dan ikut sinkron), Temukan, Bendera, Ibu kota, Pulau kita, Samudra (negara per samudra + kuis), 3 level. Peta dan d3-geo ada di `assets/geo/`, bendera di `assets/flags/`; baru diunduh saat menunya dibuka. Laut Tengah dan Laut Hitam dihitung sebagai bagian Samudra Atlantik.
- 🧰 **Toolkit Singapore**: alat bebas tanpa soal. Balok (ratusan, puluhan, satuan, sampai 999), Garis bilangan 0–20, Model batang (tambah, kurang, banding).

Saat pertama dibuka, tutorial singkat memperkenalkan beranda; bisa diputar lagi dari area orang tua.

## Beranda (v66)

- ▶️ **Play**: lima permainan pendek, satu dari tiap teman (`FRIENDS` dan `pathMake()` di `index.html`). Yang dipilih: permainan yang perlu latihan (di bawah 70% benar), lalu yang paling lama tidak dimainkan, dan paling banyak satu yang baru. Setelah 5 bintang baru atau 3 menit muncul tombol **Lanjut**; anak yang menentukan kapan pindah. **Ganti yang lain** menukar permainannya. Bonus 5 koin sekali sehari. **Level otomatis**, hanya di jalur Play: tiap 10 hasil, 8 atau lebih langsung benar naik satu level, kurang dari 5 turun satu level, dan berlaku mulai kunjungan berikutnya (`autoLog()`). Level yang dipilih sendiri lewat ▾ selalu menang. Tanpa Premium semua soal tetap Beginner; hasilnya tetap dihitung (`freeLog()`), dan Laporan memberi tahu orang tua permainan mana yang sudah siap naik (`levelNote()`). Begitu Premium aktif, permainan itu mulai dari Intermediate di jalur Play.
- 🧑‍🤝‍🧑 **Lima teman**: ketuk untuk memilih permainan sendiri. **Main lagi** di pojok berisi 3 permainan terakhir.
- ⭐ **Bintang** di kiri atas: medali berikutnya, koin, streak, hadiah & kamar, dan profil.
- 🌐 **ID / EN** di kanan atas. **Orang tua** (lewat gerbang): laporan, sertifikat, profil, akun, cari permainan, efek suara, tutorial.

Aplikasi **dwibahasa (Inggris/Indonesia)**: tombol ID / EN di beranda mengganti seluruh teks dan suara. Bawaannya **Inggris**. Bahasa, skor, dan preferensi tersimpan otomatis.

## Karakter

Lima teman memandu anak: **Kiko** (anjing shiba), **Mochi** (lobak detektif), **Sora**, **Taro**, dan **Leo** (singa, pemandu Latihan Hari Ini, Fokus, dan Tangkas). Setiap aktivitas punya satu karakter pemandu (sesuai ilustrasi di kartu menunya) yang memberi instruksi lewat balon kata dan bereaksi atas jawaban: merayakan saat benar, sedih saat salah. Setiap 10 bintang, karakter itu muncul membawa hadiah (kado, peti harta, medali, atau piala).

Aset ada di `assets/`: `menu/` (ilustrasi kartu menu per aktivitas), `char/` (4 ekspresi per karakter: senang, berpikir, sedih, merayakan), `ui/` (ikon), `levels/` (ikon level Sora), `animals/` (gambar hewan untuk kuis dan avatar), `hanzi/` (data goresan Mandarin), `pic/` (ilustrasi Asah Otak dan Cerita Princess), dan `bg.jpg` (latar sekolah sakura).

## Hadiah & tantangan

- 🪙 **Koin**: setiap bintang memberi 1 koin, dan setiap 10 bintang ada bonus 5 koin. 10 koin membuka peti hadiah (v68): anak **memilih satu dari tiga** hadiah. Tiga pilihan itu tetap sama sampai salah satunya diambil.
- 🛏️ **Kamar karakter** (v68): tiap teman punya kamar. Ketuk karakternya di halaman teman, atau tombol **Kamar**. Ada 42 hadiah: 12 topi (`HATS`) dan 30 mainan (`STICKERS`, dulu stiker; stiker yang sudah terkumpul otomatis jadi mainan). Topi dipakai karakter dan ikut terlihat di beranda; mainan ditarik ke dalam kamar, digeser, diketuk supaya melompat, atau dikembalikan ke bawah (paling banyak 10 per kamar). Topi digambar tepat setelah kepala karakter 2D (`wearHat`, posisi di `HATPOS`); kalau paket `assets/karakter` diekspor ulang dan letak kepalanya berubah, sesuaikan `HEADAT`. Kiko di beranda tampil 2D selama memakai topi, karena topi belum ada versi 3D-nya.
- 🔒 **Level bertahap**: level yang lebih sulit (rentang angka, "sampai 20", jam setengah, dan lain-lain) terbuka setiap 15 bintang di aktivitas itu (di Coding Anak, setiap 5 bintang). Level yang pernah dipilih tetap terbuka.
- ❤️ **Nyawa**: Latihan Cepat punya 3 nyawa; kalau habis, permainan selesai dan bisa diulang.
- 💡 **Petunjuk**: di soal pilihan ganda, ketuk lampu; karakter berpikir lalu menghapus jawaban yang salah sampai tersisa dua pilihan (sekali per soal).
- 🖼️ **Layar soal penuh (v62)**: di dalam kegiatan anak hanya melihat tombol kembali, bintang, karakter, dan soalnya. Jenis permainan, level, bahasa, dan suara ada di balik tombol ▾ di kanan atas. Soal digambar besar lalu mengecil otomatis supaya semua jawaban muat tanpa menggulir. Hitungan Benar/Belum hanya ada di laporan orang tua.
- 🐢 **Balapan Kura-kura** (mati secara bawaan sejak v62, dinyalakan per anak dari tombol ▾): di sebagian besar soal ada timer; Kura-kura berlari secepat jawaban sebelumnya. Kalau lebih cepat, muncul pujian dan bunyi; menang beruntun dihitung.
- 👤 **Profil anak**: nama dan avatar (karakter atau hewan), tanpa PIN. Level tetap terbuka lewat bintang. Sampai **4 anak** per perangkat/akun (v52): masing-masing punya bintang, koin, hadiah, kamar, level, laporan, dan streak sendiri. Tambah anak dan hapus profil ada di Profilku (lewat gerbang orang tua). Kalau ada lebih dari satu anak, aplikasi bertanya "Siapa yang main?" saat dibuka. Anak yang aktif memakai kunci `prefs` biasa, anak lain menunggu di `prefs.kids`; anak dari sebelum v52 ber-id `main` di semua perangkat supaya progresnya tergabung, bukan jadi dua anak.
- 🔥 **Streak harian**: hari dihitung setelah anak bermain 5 menit (waktu dihitung saat aktivitas terbuka, layar terlihat, dan layar disentuh dalam 1 menit terakhir). Di balik tombol bintang ada 🔥 jumlah hari berturut-turut; abu-abu sampai 5 menit hari ini tercapai. Streak hilang kalau satu hari terlewat. Rekor tersimpan.
- 📊 **Laporan untuk Ayah & Bunda** (Profilku → Laporan, lewat gerbang orang tua): 7 atau 30 hari terakhir. Hari aktif, waktu belajar, jumlah soal, persentase benar di percobaan pertama, bintang, streak, grafik menit per hari, akurasi per kategori, aktivitas yang sudah kuat (≥90%) dan perlu latihan (<70%, minimal 10 soal), yang paling sering dimainkan, dan tips. Datanya (`prefs.hist`, 60 hari terakhir) dicatat dari hitungan Benar/Belum yang sudah ada di setiap aktivitas.
- ☁️ **Sinkron progres**: kalau orang tua masuk akun (learn.sekolain.com), progres semua anak ikut tersimpan di akun (`/api/progress`, per anak) dan tersambung di semua perangkat: profil (nama panggilan, avatar), bintang, koin, hadiah, kamar, level terbuka, rekor, proyek robot, stempel paspor negara, riwayat 60 hari, dan streak. Pengaturan perangkat (bahasa, suara, tab, level yang dipilih) tidak ikut. Penggabungannya tiga arah terhadap salinan terakhir yang disepakati (`prefs.syncBase`): hitungan dijumlahkan dari yang ditambah tiap perangkat, koleksi digabung, rekor ambil yang terbaik, profil ambil yang terakhir diubah. Sinkron saat aplikasi dibuka, paling sering tiap 45 detik saat bermain, dan saat aplikasi ditutup atau dibuka lagi. Di Akun Ayah & Bunda, progres bisa dihapus dari server (sinkron lalu mati di perangkat itu) dan dinyalakan lagi. Tanpa akun, semuanya tetap di perangkat.
- 👨‍👩‍👧 **Gerbang orang tua**: sebelum membuat sertifikat untuk dibagikan, orang dewasa menjawab satu soal perkalian.
- 👑 **Premium (berlangganan, belum aktif)**: `PAYWALL=false` di `index.html` membuat semua tetap terbuka. Kalau aktif, level di atas Beginner dan menu di `PREMIUM_ACTS` (Coding, Robotik, Korea, Tulis Mandarin, Cerita Princess, Matematika Jepang) terkunci; anak melihat layar "panggil Ayah/Bunda", paket hanya muncul setelah gerbang orang tua. Coba tampilannya dengan `?paywall=1`; di localhost `?premium=1` / `?premium=0` memalsukan langganan. Pembayaran belum tersambung (`startCheckout`), harga di `PLANS` masih contoh.
- 🏆 **Sertifikat**: gambar sertifikat (format postingan atau story; bahasa Indonesia, Inggris, atau Mandarin) berisi nama, avatar, total bintang, 3 aktivitas teratas, dan QR berisi link ajakan. Bisa dibagikan atau disimpan. Link ajakan saat ini hanya menampilkan sambutan; belum ada yang mencatat siapa mengajak siapa.

## Suara

**Bahasa Indonesia (v63)** memakai rekaman di `assets/audio/id/<karakter>/` (±3.700 file kecil, 40 MB): tiap karakter punya suara sendiri, dan yang bicara adalah karakter yang menemani kegiatan itu. Suaranya buatan AI (Google Cloud Text-to-Speech, WaveNet id-ID A dan D), nadanya dinaikkan dengan ffmpeg supaya terdengar muda. Soal acak (soal cerita, angka besar) dirangkai dari potongan rekaman (`voicePlan` di `index.html`). Nama anak tidak pernah dikirim atau direkam: di suara, namanya diganti "kamu".

**Bahasa Inggris (v64)** dibuat dengan cara yang sama di `assets/audio/en/<karakter>/` (±3.850 file, 41 MB): WaveNet en-US F (Mochi), C (Sora), G (Kiko), D (Taro), B (Leo). Nama anak diganti "you". Rekaman lama dari Apple (Noelle) sudah dihapus karena lisensinya tidak mengizinkan pemakaian komersial.

Saat aplikasi dibuka hanya `manifest.json` yang diunduh; setiap file baru diambil saat kalimatnya pertama kali diucapkan. Kalimat yang tidak punya rekaman memakai suara perangkat.

Merekam ulang setelah kalimat berubah (hanya yang baru yang direkam; perlu ffmpeg, Playwright, dan `GOOGLE_TTS_KEY=...` di `~/.config/google-tts.env`, jangan pernah masuk repo):

```
NODE_PATH=/path/to/node_modules node tools/make-voice.cjs id --dry   # lihat dulu; en untuk Inggris
NODE_PATH=/path/to/node_modules node tools/make-voice.cjs id
```

Daftar kalimatnya dari `window.LWJ_voices(bahasa)` dan `tools/voice-hints.json`. Merekam ulang semuanya sekitar 240 ribu karakter (Indonesia) dan 175 ribu (Inggris); kuota gratis WaveNet 4 juta per bulan. Setelan suara tiap karakter ada di `CHAR` dalam alat itu.

## Fitur suara (mikrofon)

Beberapa permainan angka bisa dijawab dengan suara (Web Speech API bawaan browser).

- Berfungsi di **Safari (iOS/iPadOS 14.5+)** dan **Chrome/Edge** di komputer, lewat **HTTPS**.
- Buka di **Safari sebagai tab biasa** di iPad; saat pertama menekan 🎤, pilih **Allow**. Butuh internet.
- Jika browser tidak mendukung, tombol mikrofon otomatis disembunyikan.

## Teknis

- Satu berkas `index.html` plus gambar di `assets/` (WebP), tanpa dependensi build (hanya font Google). QR Code dibuat oleh `assets/qr.js` (Kazuhiko Arase, lisensi MIT).
- Ikon layar depan: `apple-touch-icon.png` (bintang tersenyum) — mendukung "Add to Home Screen".
- Situs utama: **https://learn.sekolain.com** (server AWS yang sama dengan Sekolain). Setiap push ke `main` tayang dalam ±1 menit (timer `learn-deploy` di server). GitHub Pages masih jalan sebagai cadangan, tanpa akun dan tanpa pembayaran.

## Server (`server/`): akun orang tua & Premium

- Node 20 tanpa framework (`pg`, `jose`), service `learn-api` di `127.0.0.1:3600`, nginx meneruskan `/api/`. Database PostgreSQL `learn`; tabel dibuat otomatis dari `server/schema.sql`.
- Orang tua masuk dengan **Google Sign-In**; server menyimpan email, nama, dan sampai kapan Premium aktif. Selama orang tua masuk, progres satu anak disimpan di tabel `progress` (JSON + `rev`; `GET/POST/DELETE /api/progress`, tulisan dengan `rev` lama ditolak 409, maks. 256 KB). Tanpa akun, data anak tidak dikirim ke server.
- Langganan dibayar **per periode** (bulan/tahun), tidak diperpanjang otomatis. Harga yang ditagih ada di `server/payments.js` (`PLANS`); `PLANS` di `index.html` hanya tampilan.
- Pembayaran lewat **Midtrans Snap** (redirect ke halaman bayar Midtrans). Bulanan: QRIS, GoPay, ShopeePay; Tahunan: ditambah Virtual Account dan kartu. Notifikasi masuk ke `/api/pay/midtrans/webhook`; server hanya mengaktifkan Premium setelah tanda tangan cocok **dan** API status Midtrans menyatakan lunas dengan jumlah yang sama. Refund/chargeback hanya dicatat di log, diurus manual di dashboard Midtrans.
- `PAYMENT_PROVIDER`: `none` (checkout menjawab "segera hadir"), `midtrans`, atau `mock` (khusus tes, jangan dipakai di situs live).
- Konfigurasi rahasia di server: `/etc/learn/env` (`DATABASE_URL`, `GOOGLE_CLIENT_ID`, `PAYMENT_PROVIDER`, `MIDTRANS_SERVER_KEY`, `MIDTRANS_SIGNATURE_KEY`, `MIDTRANS_PRODUCTION`).
- **Backup**: `server/backup.sh`, dipasang sebagai `/opt/learn/backup.sh` (salinan milik root, bukan dijalankan dari repo) dengan `learn-backup.timer` setiap hari pukul 03.30 WIB. Dump `learn` ke `/var/backups/learn` (root saja), setiap kali dipulihkan ke database uji dan jumlah barisnya dicocokkan; disimpan 14 hari. Hasilnya: `journalctl -t learn-backup`. Cara memulihkan ada di kepala skripnya. Backup ini ada di server yang sama, jadi untuk server yang hilang tetap perlu snapshot EBS.
- **Kebijakan privasi**: `privacy.html` (Indonesia + Inggris, `?lang=en`), ditautkan dari beranda (baris versi), layar Akun Ayah & Bunda, dan layar Premium. Kalau data yang disimpan, pihak ketiga, atau lama penyimpanan berubah, perbarui halaman ini dan tanggalnya.
- Tes: `cd server && TEST_DATABASE_URL=postgresql://…/learn_test npm test` (database tes dikosongkan setiap kali).

## Hitungan kunjungan (Umami)

Memakai Umami milik Sekolain di server yang sama (`https://sekolain.com/stat`), sebagai situs tersendiri. Aplikasi mengirim langsung ke `/stat/api/send` (`statSend()` di `index.html`), tanpa skrip Umami. nginx `learn` hanya meneruskan satu alamat itu:

```nginx
location = /stat/api/send {
    proxy_pass http://127.0.0.1:3400;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_set_header X-Forwarded-Proto $scheme;
    client_max_body_size 8k;
}
```

- **Menyalakan:** isi `STAT_ID` (ID situs di Umami) dan `STAT_FROM` (7 hari setelah tayang, sama dengan tanggal di `privacy.html`). Selama `STAT_ID` kosong, tidak ada yang tampil dan tidak ada yang dikirim.
- **Layar:** `/`, `/teman/<karakter>`, `/jalur`, `/kamar`, `/main/<permainan>`, `/orang-tua`, `/premium`, `/premium-terkunci`. **Kejadian:** `jalur-selesai`, `hadiah-diambil`, `masuk-akun`, `mulai-bayar`, `bayar-berhasil`.
- **Jangan pernah mengirim** nama, avatar, jawaban, progres, email, atau kode ajakan. Kalau isinya berubah, ubah juga `privacy.html`.
- Browser otomatis (tes) tidak terhitung. Salinan di GitHub Pages juga tidak.

Tautan yang dibagikan sebaiknya bertanda supaya asalnya jelas:

| Dibagikan di | Tautan |
|---|---|
| Sekolain | `https://learn.sekolain.com/?utm_source=sekolain` |
| WhatsApp | `https://learn.sekolain.com/?utm_source=whatsapp` |
| Instagram | `https://learn.sekolain.com/?utm_source=instagram` |
| TikTok | `https://learn.sekolain.com/?utm_source=tiktok` |
| Facebook | `https://learn.sekolain.com/?utm_source=facebook` |

Ajakan dari sertifikat (`?ref=…`) tercatat sebagai `ajakan`, tanpa kodenya.

## Karakter 3D (percobaan)

`assets/karakter3d/` adalah hasil ekspor dari repo `sekolain-content` (jangan diedit di sini; lihat `PANDUAN.md` di dalamnya). Baru dipakai untuk Kiko di beranda: dimuat saat beranda tampil, melambai, dan bisa diputar dengan diseret (`homeChar(..., d3)`, `c3Load()`). Bila 3D gagal, Kiko 2D dari `assets/karakter/` yang tampil. Sesudah ekspor baru, ganti angka `?v=` di `c3Load()`, karena server menyuruh browser menyimpan berkas selama seminggu.

## Lari Hitung

Permainan lari tiga jalur (`runLari()`): anak menggeser pelari ke gerbang yang benar, 10 gerbang sampai garis akhir. Beginner: jumlah sampai 10 (dengan gambar apel). Intermediate: tambah dan kurang sampai 18. Advanced: sampai 100, ditambah perkalian. Mulai Intermediate ada kayu yang dilompati dengan geser ke atas. Gerbang salah tetap tertutup, pelari terpental, lalu soal yang sama dicoba lagi; setelah dua kali salah gerbang yang benar menyala. Kecepatan naik setelah benar dan turun setelah salah (`LARI_T`). Jalan digambar di kanvas 2D, hanya pelarinya 3D, jadi tanpa WebGL permainan tetap jalan dengan karakter 2D. Belum masuk jalur Play.
