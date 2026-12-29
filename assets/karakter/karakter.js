// Pemutar karakter Learn With Sora (Taro, Sora, Kiko, Mochi, Leo). Tanpa library.
// BERKAS HASIL EKSPOR: jangan diedit di repo app. Sumbernya sekolain-content/src/karakter/karakter.js,
// dibuat ulang dengan `node scripts/ekspor-karakter.mjs`. Cara pakai: PANDUAN.md.
(function () {
  'use strict';
  const DATA = {"taro":{"atlas":"taro.webp?v=ba72abbb","w":419.46,"h":720,"skala":0.44,"lambai":"lengan_kiri","lambai_sudut":95,"bagian":[{"nama":"kaki_kiri","induk":"badan","poros":[167.26,491.32],"gambar":{"asli":[680,273,151,249,61,472]}},{"nama":"kaki_kanan","induk":"badan","poros":[255.25,491.32],"gambar":{"asli":[833,273,149,249,208,472]}},{"nama":"lengan_kanan","induk":"badan","poros":[285.74,347.59],"gambar":{"asli":[0,546,143,158,278,313]}},{"nama":"lengan_kiri","induk":"badan","poros":[134.59,347.59],"gambar":{"lambai":[1203,273,195,196,-17,193],"asli":[1400,273,144,158,-1,313]}},{"nama":"badan","induk":null,"poros":[210.82,495.68],"gambar":{"asli":[984,273,217,243,119,264]}},{"nama":"kepala","induk":"badan","poros":[214.3,275.72],"wajah":true,"gambar":{"netral":[0,0,338,271,25,9],"kedip":[340,0,338,271,25,9],"bicara":[680,0,338,271,25,9],"kesal":[1020,0,338,271,25,9],"sedih":[0,273,338,271,25,9],"senang":[340,273,338,271,25,9]}}]},"sora":{"atlas":"sora.webp?v=c951938f","w":348.5,"h":720,"skala":0.59,"lambai":"lengan_kiri","lambai_sudut":95,"bagian":[{"nama":"kaki_kiri","induk":"badan","poros":[135.63,491.79],"gambar":{"asli":[527,285,78,242,98,479]}},{"nama":"kaki_kanan","induk":"badan","poros":[214.05,491.79],"gambar":{"asli":[607,285,76,242,175,479]}},{"nama":"lengan_kanan","induk":"badan","poros":[241.77,314.89],"gambar":{"asli":[818,285,129,202,221,279]}},{"nama":"lengan_kiri","induk":"badan","poros":[109.68,314.89],"gambar":{"lambai":[949,285,164,189,-26,169],"asli":[685,285,131,203,-1,278]}},{"nama":"badan","induk":null,"poros":[175.72,491.79],"gambar":{"asli":[316,285,209,269,70,263]}},{"nama":"kepala","induk":"badan","poros":[175.72,270.66],"wajah":true,"gambar":{"netral":[0,0,314,283,18,-1],"kedip":[316,0,314,283,18,-1],"bicara":[632,0,314,283,18,-1],"kesal":[948,0,314,283,18,-1],"sedih":[1264,0,314,283,18,-1],"senang":[0,285,314,283,18,-1]}}]},"kiko":{"atlas":"kiko.webp?v=0f049598","w":446.41,"h":720,"skala":0.67,"lambai":"lengan_kiri","lambai_sudut":95,"bagian":[{"nama":"kaki_kiri","induk":"badan","poros":[138.8,579.2],"gambar":{"asli":[1358,326,125,160,81,561]}},{"nama":"kaki_kanan","induk":"badan","poros":[270.92,579.2],"gambar":{"asli":[0,652,124,160,203,561]}},{"nama":"ekor","induk":"badan","poros":[325.63,515.81],"gambar":{"asli":[959,326,128,209,319,374]}},{"nama":"lengan_kanan","induk":"badan","poros":[307.62,360.33],"gambar":{"asli":[1089,326,136,188,279,329]}},{"nama":"lengan_kiri","induk":"badan","poros":[100.09,360.33],"gambar":{"lambai":[126,652,169,154,-38,255],"asli":[1227,326,129,185,-1,329]}},{"nama":"badan","induk":null,"poros":[204.19,579.2],"gambar":{"asli":[714,326,243,294,84,301]}},{"nama":"kepala","induk":"badan","poros":[204.19,315.63],"wajah":true,"gambar":{"netral":[0,0,355,324,27,-1],"kedip":[357,0,355,324,27,-1],"bicara":[714,0,355,324,27,-1],"kesal":[1071,0,355,324,27,-1],"sedih":[0,326,355,324,27,-1],"senang":[357,326,355,324,27,-1]}}]},"mochi":{"atlas":"mochi.webp?v=261d1b7e","w":690.99,"h":720,"skala":0.58,"lambai":null,"lambai_sudut":50,"bagian":[{"nama":"kaki_kiri","induk":"badan","poros":[225.11,633.55],"gambar":{"asli":[1152,813,142,124,154,597]}},{"nama":"kaki_kanan","induk":"badan","poros":[462.98,633.55],"gambar":{"asli":[1296,813,142,124,392,597]}},{"nama":"badan","induk":null,"poros":[344.05,662.56],"gambar":{"asli":[0,0,516,510,86,163]}},{"nama":"wajah","induk":"badan","poros":[344.05,422.37],"wajah":true,"gambar":{"netral":[518,0,512,299,88,173],"kedip":[1032,0,512,299,88,173],"bicara":[0,512,512,299,88,173],"kesal":[514,512,512,299,88,173],"sedih":[1028,512,512,299,88,173],"senang":[0,813,512,299,88,173]}},{"nama":"lengan_kiri","induk":"badan","poros":[111.97,474],"gambar":{"asli":[917,813,114,126,-1,410]}},{"nama":"lengan_kanan","induk":"badan","poros":[576.12,474],"gambar":{"asli":[1033,813,117,126,575,410]}},{"nama":"tunas","induk":"badan","poros":[345.79,183.92],"goyang":[5,1700],"gambar":{"asli":[514,813,401,202,152,-1]}}]},"leo":{"atlas":"leo.webp?v=77feb778","w":471.39,"h":720,"skala":0.7,"lambai":"lengan_kiri","lambai_sudut":95,"bagian":[{"nama":"ekor","induk":"badan","poros":[335.21,603.38],"gambar":{"asli":[980,779,146,101,327,544]}},{"nama":"kaki_kiri","induk":"badan","poros":[167.6,610.36],"gambar":{"asli":[748,779,114,127,110,595]}},{"nama":"kaki_kanan","induk":"badan","poros":[290.51,610.36],"gambar":{"asli":[864,779,114,127,234,595]}},{"nama":"ransel","induk":"badan","poros":[229.06,484.66],"gambar":{"asli":[0,779,268,187,95,368]}},{"nama":"lengan_kanan","induk":"badan","poros":[328.92,425.3],"gambar":{"asli":[414,779,143,173,317,376]}},{"nama":"lengan_kiri","induk":"badan","poros":[129.19,425.3],"gambar":{"lambai":[559,779,187,151,-24,314],"asli":[270,779,142,173,-1,376]}},{"nama":"badan","induk":null,"poros":[229.06,610.36],"gambar":{"asli":[1353,390,235,279,112,348]}},{"nama":"kepala","induk":"badan","poros":[229.06,365.94],"wajah":true,"gambar":{"netral":[902,0,449,387,0,-1],"kedip":[0,390,449,387,0,-1],"bicara":[451,390,449,387,0,-1],"kesal":[0,0,449,388,0,-1],"sedih":[902,390,449,387,0,-1],"senang":[451,0,449,388,0,-1]}}]}};
  const SKRIP = document.currentScript;
  const DASAR = SKRIP ? new URL('.', SKRIP.src).href : 'assets/karakter/';
  const RUANG = 0.3; // kanvas lebih besar dari kotak karakter di tiap sisi: tangan melambai dan lompatan tidak terpotong
  const LAMBAI_MS = 1800, LOMPAT_MS = 560;
  // ekspresi yang belum ada di rig, dan gambar diam pengganti bila animasi gagal dimuat
  const DIAM = { netral: 'senang', senang: 'senang', kesal: 'sedih', sedih: 'sedih', berpikir: 'berpikir', merayakan: 'merayakan' };
  const jepit = (v) => Math.min(1, Math.max(0, v));
  const halus = (p) => { p = jepit(p); return p * p * (3 - 2 * p); };
  const RAD = Math.PI / 180;

  const atlas = {};
  function muatAtlas(nama) {
    atlas[nama] ??= new Promise((ok, gagal) => {
      const img = new Image();
      img.onload = () => ok(img);
      img.onerror = () => { delete atlas[nama]; gagal(new Error(`karakter: ${DATA[nama].atlas} gagal dimuat`)); };
      img.src = DASAR + DATA[nama].atlas;
    });
    return atlas[nama];
  }

  const terpasang = new WeakMap();

  async function pasang(el, nama, opsi = {}) {
    if (!el || !el.appendChild) throw new Error('karakter: elemen wadah tidak ada');
    const rig = DATA[nama];
    if (!rig) throw new Error(`karakter: "${nama}" tidak dikenal (${Object.keys(DATA).join(', ')})`);
    terpasang.get(el)?.lepas();
    const cadangan = opsi.cadangan ?? 'assets/char/';
    const label = opsi.label ?? '';

    const kotak = document.createElement('div');
    kotak.style.cssText = `position:relative;${opsi.ukur === 'tinggi' ? 'height:100%;width:auto' : 'width:100%'};aspect-ratio:${rig.w}/${rig.h};pointer-events:none`;
    if (label) { kotak.setAttribute('role', 'img'); kotak.setAttribute('aria-label', label); } else kotak.setAttribute('aria-hidden', 'true');
    const kanvas = document.createElement('canvas');
    kanvas.style.cssText = `position:absolute;left:${-RUANG * 100}%;top:${-RUANG * 100}%;width:${(1 + 2 * RUANG) * 100}%;height:${(1 + 2 * RUANG) * 100}%;max-width:none`;
    const diam = document.createElement('img');
    diam.alt = '';
    diam.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;display:none';
    kotak.append(kanvas, diam);
    el.appendChild(kotak);

    const tenang = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
    const fase = Math.random() * 5000;
    let gambar = null, gagal = false, hidup = true, bingkai = 0, pernahTampil = false;
    let ekspresi = 'netral', bicara = false;
    const mulai = performance.now();
    let aksi = [];

    function tampilDiam(pose) { diam.src = `${cadangan}${nama}_${DIAM[pose]}.webp`; diam.style.display = 'block'; kanvas.style.visibility = 'hidden'; }
    function segarkan() {
      const raya = aksi.some((a) => a.jenis === 'rayakan');
      if (gagal) tampilDiam(raya ? 'merayakan' : ekspresi);
      else if (ekspresi === 'berpikir' && !raya) tampilDiam('berpikir');
      else { diam.style.display = 'none'; kanvas.style.visibility = 'visible'; }
    }

    function pilihWajah(t, raya) {
      const dasar = raya ? 'senang' : ekspresi;
      if (bicara) {
        // buka-tutup mulut tidak teratur (dua gelombang), sama dengan versi video
        if (Math.sin(t / 47) + Math.sin(t / 83 + 1.3) > 0.15) return 'bicara';
        return dasar === 'senang' ? 'netral' : dasar; // wajah senang mulutnya terbuka, jadi mulut tertutup = netral
      }
      if (dasar === 'netral' && (t + fase) % (3100 + (fase % 900)) < 130) return 'kedip';
      return dasar;
    }

    function gambarkan(kini) {
      const lebar = kotak.clientWidth;
      if (!lebar) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const tinggi = lebar * rig.h / rig.w;
      const pw = Math.round(lebar * (1 + 2 * RUANG) * dpr), ph = Math.round(tinggi * (1 + 2 * RUANG) * dpr);
      if (kanvas.width !== pw || kanvas.height !== ph) { kanvas.width = pw; kanvas.height = ph; }
      const t = kini - mulai, gerak = tenang.matches ? 0 : 1;
      const sudut = {}, tambah = (n, v) => { sudut[n] = (sudut[n] ?? 0) + v * gerak; };
      const w = (per, f = 0) => Math.sin(((t + fase + f) / per) * 2 * Math.PI);
      const napas = 1 + 0.012 * w(2600) * gerak;
      tambah('lengan_kiri', 1.5 * w(2600, 300)); tambah('lengan_kanan', -1.5 * w(2600, 300));
      tambah('kepala', 1.2 * w(3700, 900));
      for (const b of rig.bagian) {
        if (b.goyang) tambah(b.nama, b.goyang[0] * w(b.goyang[1], 400));
        else if (b.nama === 'ekor') tambah('ekor', 9 * w(520));
      }
      const bentuk = {};
      let naik = 0, angguk = 0;
      for (const a of aksi) {
        const u = kini - a.t;
        if (u < 0) continue;
        const masuk = halus(u / 300) * halus((a.dur - u) / 300), osc = Math.sin((u / 520) * 2 * Math.PI);
        if (a.jenis === 'lambai' || a.jenis === 'rayakan') {
          if (rig.lambai) {
            // telapak menghadap penonton dari lembar lengan; lengan hanya bergoyang
            if (masuk > 0.35) bentuk[rig.lambai] = 'lambai';
            tambah(rig.lambai, 9 * osc * masuk);
          } else {
            // Mochi: tangan bulat diputar naik (tetap naik walau gerak dikurangi)
            sudut.lengan_kanan = (sudut.lengan_kanan ?? 0) - (rig.lambai_sudut + 14 * osc * gerak) * masuk;
          }
        }
        if (a.jenis === 'rayakan') for (const m of [0, LOMPAT_MS + 60]) { const q = (u - m) / LOMPAT_MS; if (q > 0 && q < 1) naik = Math.sin(Math.PI * q) * 0.13 * gerak; }
        if (a.jenis === 'angguk') angguk = 10 * rig.skala * Math.max(0, osc) * masuk * gerak;
        if (a.jenis === 'geleng') tambah('kepala', 6 * osc * masuk);
      }
      const raya = aksi.some((a) => a.jenis === 'rayakan');
      const wajah = pilihWajah(t, raya);

      const ctx = kanvas.getContext('2d');
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, pw, ph);
      ctx.imageSmoothingQuality = 'high';
      const k = lebar * dpr / rig.w;
      const awal = new DOMMatrix([k, 0, 0, k, lebar * RUANG * dpr, (tinggi * RUANG - tinggi * naik) * dpr]);
      const M = {};
      const matriks = (b) => {
        if (M[b.nama]) return M[b.nama];
        const induk = b.induk ? matriks(rig.peta[b.induk]) : awal, [px, py] = b.poros;
        const a = (sudut[b.nama] ?? 0) * RAD, c = Math.cos(a), s = Math.sin(a), sy = b.nama === 'badan' ? napas : 1;
        const gy = b.nama === 'kepala' ? angguk : 0;
        return (M[b.nama] = induk.multiply(new DOMMatrix([1, 0, 0, 1, px, py + gy])).multiply(new DOMMatrix([c, s, -s * sy, c * sy, 0, 0])).multiply(new DOMMatrix([1, 0, 0, 1, -px, -py])));
      };
      for (const b of rig.bagian) {
        const g = b.gambar[b.wajah ? wajah : bentuk[b.nama] ?? 'asli'] ?? b.gambar[b.wajah ? 'netral' : 'asli'];
        const [sx, sy, gw, gh, x, y] = g;
        ctx.setTransform(matriks(b));
        ctx.drawImage(gambar, sx, sy, gw, gh, x, y, gw, gh);
      }
      kanvas.dataset.wajah = wajah;
    }

    function putar(kini) {
      if (!hidup) return;
      if (kotak.isConnected) pernahTampil = true;
      else if (pernahTampil) { lepas(); return; } // layar diganti tanpa lepas(): berhenti sendiri
      const sisa = aksi.filter((a) => kini - a.t < a.dur);
      if (sisa.length !== aksi.length) {
        const selesai = aksi.filter((a) => !sisa.includes(a));
        aksi = sisa; segarkan(); selesai.forEach((a) => a.beres());
      }
      if (gambar && kanvas.style.visibility !== 'hidden' && kotak.getClientRects().length) gambarkan(kini);
      bingkai = requestAnimationFrame(putar);
    }

    function lakukan(jenis, dur) {
      if (!hidup) return Promise.resolve();
      return new Promise((beres) => {
        aksi.filter((a) => a.jenis === jenis).forEach((a) => a.beres());
        aksi = aksi.filter((a) => a.jenis !== jenis);
        aksi.push({ jenis, dur, t: performance.now(), beres });
        segarkan();
      });
    }
    function lepas() {
      if (!hidup) return;
      hidup = false;
      cancelAnimationFrame(bingkai);
      aksi.forEach((a) => a.beres()); aksi = [];
      kotak.remove();
      if (terpasang.get(el) === kendali) terpasang.delete(el);
    }

    const kendali = {
      nama,
      ekspresi(e) {
        if (e === 'merayakan') { kendali.rayakan(); return kendali; }
        if (!(e in DIAM)) throw new Error(`karakter: ekspresi "${e}" tidak dikenal (${Object.keys(DIAM).join(', ')})`);
        ekspresi = e;
        if (hidup) segarkan();
        return kendali;
      },
      bicara(nyala) { bicara = !!nyala; return kendali; },
      lambai: (ms = LAMBAI_MS) => lakukan('lambai', ms),
      rayakan: (ms = LAMBAI_MS) => lakukan('rayakan', ms),
      angguk: (ms = 1040) => lakukan('angguk', ms),
      geleng: (ms = 1040) => lakukan('geleng', ms),
      lepas,
      get animasi() { return !gagal; },
    };
    terpasang.set(el, kendali);
    try { gambar = await muatAtlas(nama); } catch (e) { gagal = true; console.warn(e.message + '; memakai gambar diam'); }
    if (hidup) { segarkan(); bingkai = requestAnimationFrame(putar); }
    return kendali;
  }

  for (const r of Object.values(DATA)) r.peta = Object.fromEntries(r.bagian.map((b) => [b.nama, b]));
  window.Karakter = { pasang, muat: (n) => muatAtlas(n).then(() => true, () => false), daftar: Object.keys(DATA) };
})();
