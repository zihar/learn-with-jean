# Belajar Angka

Permainan web belajar angka untuk anak usia dini, dibuat untuk layar sentuh (iPad & tablet).

**Mainkan:** https://zihar.github.io/belajar-angka/

## Mode

- 🔢 **Kartu** — angka besar untuk disebutkan anak. Bisa dicek otomatis lewat mikrofon (lihat catatan di bawah), atau pakai tombol Bisa/Belum.
- 👂 **Dengar** — dengar angkanya lalu pilih jawaban yang benar, dengan ketukan atau suara.
- ✏️ **Gambar** — anak menggambar angkanya sendiri pakai jari atau pensil, pilih warna krayon, lalu periksa.

Plus: rentang angka 1–120, suara Indonesia/Inggris, skor, daftar angka yang perlu dilatih, dan mode terang/gelap.

## Fitur suara (mikrofon)

Pengenalan suara memakai Web Speech API bawaan browser.

- Berfungsi di **Safari (iOS/iPadOS 14.5+)** dan **Chrome/Edge** di komputer.
- Harus diakses lewat **HTTPS** (GitHub Pages sudah otomatis HTTPS).
- Buka di **Safari sebagai tab biasa** di iPad agar izin mikrofon paling mulus; saat pertama menekan 🎤, pilih **Allow**.
- Butuh koneksi internet (iOS mengirim suara ke server Apple untuk dikenali).
- Jika browser tidak mendukung, tombol mikrofon otomatis disembunyikan dan tombol manual tetap berfungsi.

## Menjalankan secara lokal

Cukup buka `index.html` di browser. Untuk menguji mikrofon secara lokal, jalankan server HTTPS atau gunakan `http://localhost` (sebagian browser mengizinkan mikrofon di localhost).

Satu berkas HTML tanpa dependensi build.
