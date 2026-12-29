# Karakter animasi: panduan pakai

Lima karakter (Taro, Sora, Kiko, Mochi, Leo) tampak depan yang bisa bernapas, berkedip, bicara, melambai, dan merayakan. Tanpa library, satu `<script>`.

> Folder ini hasil ekspor dari repo `sekolain-content`. **Jangan diedit di sini**, perubahan akan tertimpa. Untuk memperbarui, jalankan di `sekolain-content`: `node scripts/ekspor-karakter.mjs --salin ../learn-with-jean/assets/karakter`

## Isi

| Berkas | Guna |
|---|---|
| `karakter.js` | pemutar + data sendi; membuat `window.Karakter` |
| `taro.webp`, `sora.webp`, `kiko.webp`, `mochi.webp`, `leo.webp` | potongan tubuh transparan; hanya diunduh saat karakternya dipakai |
| `demo.html` | buka di browser untuk mencoba semua gerakan |

## Pasang

```html
<script src="assets/karakter/karakter.js"></script>
<div id="pemandu" style="width:180px"></div>
```

```js
const k = await Karakter.pasang(document.getElementById('pemandu'), 'leo', { label: 'Leo' });
k.ekspresi('senang');
await k.lambai();
```

## Perintah

| Perintah | Hasil |
|---|---|
| `Karakter.pasang(el, nama, opsi?)` | Promise berisi kendali. Memasang lagi di `el` yang sama otomatis melepas yang lama |
| `Karakter.muat(nama)` | mengunduh gambar lebih awal; Promise `true`/`false` |
| `Karakter.daftar` | `['taro','sora','kiko','mochi','leo']` |
| `k.ekspresi(e)` | `netral`, `senang`, `sedih`, `kesal`, `berpikir`. Bertahan sampai diganti |
| `k.bicara(true/false)` | mulut bergerak selama `true` |
| `k.lambai(ms?)` | melambai, bawaan 1800 ms |
| `k.rayakan(ms?)` | wajah senang, melambai, melompat dua kali, lalu kembali ke ekspresi sebelumnya |
| `k.angguk(ms?)`, `k.geleng(ms?)` | mengangguk, menggeleng |
| `k.lepas()` | menghapus karakter dan menghentikan animasinya |
| `k.animasi` | `false` bila gambar animasi gagal dimuat dan yang tampil gambar diam |

`lambai`, `rayakan`, `angguk`, dan `geleng` mengembalikan Promise yang selesai saat gerakannya selesai. Berkedip dan bernapas otomatis.

Opsi `pasang`:

- `label`: teks alternatif untuk pembaca layar. Kosong = dianggap hiasan.
- `ukur`: bawaan `'lebar'` (mengikuti lebar `el`). Isi `'tinggi'` bila `el` punya tinggi tetap dan lebarnya otomatis.
- `cadangan`: folder gambar diam, bawaan `'assets/char/'`.

## Yang perlu diperhatikan

- **`berpikir` belum ada versi animasinya.** Pemutar menampilkan gambar diam `<cadangan><nama>_berpikir.webp`.
- **Jangan hapus `assets/char/`.** Dipakai untuk `berpikir` dan sebagai pengganti bila animasi gagal dimuat.
- Kanvas menjorok 30% keluar dari `el` di tiap sisi supaya tangan dan lompatan tidak terpotong. Hindari `overflow:hidden` di dekatnya. Kanvas tidak menangkap sentuhan; pasang klik di `el`.
- Karakter sudah bergerak sendiri: matikan animasi CSS (naik-turun, hop) di wadahnya supaya tidak dobel.
- Bila pengguna memilih "kurangi gerakan" di perangkat, goyangan dan lompatan mati; ekspresi dan mulut tetap jalan.
- Bila elemennya hilang dari halaman (mis. `innerHTML` diganti), animasi berhenti sendiri. Karena itu, setelah layar digambar ulang, panggil `pasang` lagi.
- Lebar paling tajam sampai sekitar 250 px CSS di layar retina.

## Contoh: mengikuti suara

```js
const u = new SpeechSynthesisUtterance(teks);
u.onstart = () => k.bicara(true);
u.onend = u.onerror = () => k.bicara(false);
speechSynthesis.speak(u);
```

Bila suara dihentikan paksa (`speechSynthesis.cancel()` atau audio dijeda), panggil juga `k.bicara(false)`.

## Contoh: menjawab soal

```js
if (benar) { await k.rayakan(); k.ekspresi('netral'); }
else { k.ekspresi('sedih'); setTimeout(() => k.ekspresi('netral'), 1500); }
```

## Saran urutan di Learn With Sora

Diperiksa di v62; cari nama fungsinya, nomor baris bisa berubah.

1. Pemandu di permainan: `buddyHTML` dan fungsi yang mengganti `#buddyImg`. Pose lama ke perintah: `senang` = `ekspresi('netral')` atau `ekspresi('senang')`, `berpikir` = `ekspresi('berpikir')`, `sedih` = `ekspresi('sedih')`, `merayakan` = `rayakan()`.
2. Karakter di beranda: `#mascot` (tingginya tetap, jadi pakai `ukur: 'tinggi'`).
3. Kartu hadiah: `.rchar`.

Gambar kecil dan gambar soal (ikon menu, avatar, kuis Perasaan, Memory) tetap memakai `assets/char/`: lebih ringan dan tidak perlu bergerak. Sebaiknya hanya satu atau dua karakter animasi di layar bersamaan.
