# Karakter 3D: panduan pakai

Lima karakter (Taro, Sora, Kiko, Mochi, Leo) dalam bentuk 3D, sama dengan yang ada di video cerita. Perintahnya **sama dengan paket 2D** (`assets/karakter/`), ditambah berputar dan berjalan.

> Folder ini hasil ekspor dari repo `sekolain-content`. **Jangan diedit di sini**, perubahan akan tertimpa. Untuk memperbarui, jalankan di `sekolain-content`: `node scripts/ekspor-karakter-3d.mjs --salin ../learn-with-jean/assets/karakter3d`

## Isi

| Berkas | Guna |
|---|---|
| `karakter3d.js` | berkas utama, satu-satunya yang dipanggil |
| `taro-*.js`, `sora-*.js`, `kiko-*.js`, `mochi-*.js`, `leo-*.js`, `chunk-*.js` | dimuat sendiri oleh berkas utama; jangan ganti namanya |
| `gambar/` | wajah, rambut, dan baju Taro, Sora, dan Leo |
| `demo.html` | mencoba semua gerakan |

Salin **seluruh folder**. Unduhan pertama sekitar 600 KB (sekitar 150 KB bila server memakai gzip) untuk mesin 3D, sekali saja. Sesudah itu Kiko dan Mochi hampir tanpa tambahan, sedangkan Taro, Sora, dan Leo masing-masing 250-310 KB.

## Pasang

Muat hanya saat dibutuhkan (seperti menu Geografi 3D), jangan di awal halaman:

```js
const { default: Karakter3D } = await import('./assets/karakter3d/karakter3d.js');
const k = await Karakter3D.pasang(document.getElementById('pemandu'), 'kiko', { label: 'Kiko', putar: true });
k.ekspresi('senang');
await k.lambai();
```

`<div id="pemandu" style="width:180px"></div>`: tinggi mengikuti lebar otomatis.

Demo dan app harus dibuka lewat server (`npx serve` atau GitHub Pages), bukan klik dua kali pada berkas: browser menolak modul dari `file://`. Karena itu paket ini tidak jalan di `standalone.html` yang dibuka sebagai berkas.

## Perintah

| Perintah | Hasil |
|---|---|
| `Karakter3D.pasang(el, nama, opsi?)` | Promise berisi kendali. Memasang lagi di `el` yang sama otomatis melepas yang lama |
| `Karakter3D.muat(nama)` | mengunduh lebih awal; Promise `true`/`false` |
| `Karakter3D.daftar`, `Karakter3D.ekspresi` | nama karakter dan nama ekspresi |
| `k.ekspresi(e)` | `netral`, `senang`, `sedih`, `kesal`, `berpikir`, `kaget`, `takut`. Bertahan sampai diganti |
| `k.bicara(true/false)` | mulut bergerak selama `true` |
| `k.lambai(ms?)`, `k.rayakan(ms?)` | melambai; bersorak sambil melompat |
| `k.angguk(ms?)`, `k.geleng(ms?)` | mengangguk, menggeleng |
| `k.jalan(true/false)` | berjalan di tempat; geser `el` sendiri dengan CSS bila perlu berpindah |
| `k.hadap(derajat)` | 0 = depan, 90 = kanan layar, -90 = kiri, 180 = membelakangi |
| `k.lepas()` | menghapus karakter dan menghentikan animasinya |
| `k.mode` | `'3d'`, `'2d'`, atau `'gambar'` (sedang memakai cadangan) |

`lambai`, `rayakan`, `angguk`, dan `geleng` mengembalikan Promise yang selesai saat gerakannya selesai.

Opsi `pasang`:

- `label`: teks alternatif untuk pembaca layar. Kosong = dianggap hiasan.
- `putar`: `true` = anak bisa memutar karakter dengan menyeretnya. Bawaan `false`; tanpa ini karakter tidak menangkap sentuhan.
- `ukur`: bawaan `'lebar'`. Isi `'tinggi'` bila `el` punya tinggi tetap.
- `bayangan`: bawaan `true`, bayangan lembut di kaki.
- `cadangan`: folder gambar diam, bawaan `'assets/char/'`.
- `jagaKecepatan`: bawaan `true`. Di perangkat lambat ketajaman diturunkan dulu, lalu pindah ke 2D.
- `paksaCadangan`: `true` untuk menguji tampilan tanpa 3D.

## Bila 3D tidak bisa jalan

Pemutar pindah sendiri ke cadangan bila WebGL tidak ada, unduhan gagal, atau perangkat terlalu lambat:

1. paket 2D, bila `assets/karakter/karakter.js` sudah dimuat di halaman;
2. kalau tidak, gambar diam di `assets/char/`.

Perintah yang dipanggil tetap sama. `jalan` dan `hadap` diabaikan, `kaget` dan `takut` diganti ekspresi terdekat. Jangan hapus dua folder itu.

## Yang perlu diperhatikan

- **Satu atau dua karakter 3D di layar bersamaan.** Untuk ikon, avatar, dan daftar, tetap pakai gambar biasa.
- Kanvas menjorok keluar dari `el` di tiap sisi (30% dari tingginya) supaya tangan dan lompatan tidak terpotong. Hindari `overflow:hidden` di dekatnya.
- Matikan animasi CSS (naik-turun, hop) di wadahnya supaya tidak dobel.
- Animasi berhenti sendiri saat karakter tidak terlihat atau elemennya hilang dari halaman. Setelah layar digambar ulang (`innerHTML` diganti), panggil `pasang` lagi; pemasangan kedua cepat karena sudah termuat.
- Bila pengguna memilih "kurangi gerakan" di perangkat, napas, goyangan, dan lompatan mati; ekspresi dan mulut tetap jalan.

## Contoh: mengikuti suara dan menjawab soal

```js
const u = new SpeechSynthesisUtterance(teks);
u.onstart = () => k.bicara(true);
u.onend = u.onerror = () => k.bicara(false);
speechSynthesis.speak(u);

if (benar) { await k.rayakan(); k.ekspresi('netral'); }
else { k.ekspresi('sedih'); setTimeout(() => k.ekspresi('netral'), 1500); }
```

Bila suara dihentikan paksa, panggil juga `k.bicara(false)`.

## Saran urutan di Learn With Sora

1. Satu karakter di beranda dulu, misalnya menyapa dengan `lambai()`. Coba di iPad asli: gerakannya lancar, dan perangkat tidak panas setelah beberapa menit.
2. Setelah itu pemandu di permainan (`buddyHTML`, `#buddyImg`) dan layar hadiah.
3. Bila app punya cache offline atau daftar berkas, masukkan seluruh folder ini.
