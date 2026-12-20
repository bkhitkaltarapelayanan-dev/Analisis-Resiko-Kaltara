/* =========================================================
 * app.js – V3 Terpadu (1 IIFE bersih)
 * Impor/Antar: Kepdep 2/2024 | Ekspor: Tabel 3 + Perba 14/2024
 * HPIK: Kepkaban 677/2025 | HS: hs-ui.js
 * ========================================================= */
(function () {
  'use strict';
  const $ = (sel) => document.querySelector(sel);
  const arahTerpilih = () => document.querySelector('input[name="arah"]:checked').value;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const statusSyaratEkspor = new Map();
  let parameterUjiManual = false;
  const LABEL_STATUS_CEK = { belum: 'Belum Diverifikasi', lengkap: 'Terpenuhi / Lengkap', kurang: 'Belum Terpenuhi', na: 'Tidak Berlaku (N/A)' };

  const EJAAN_VARIAN = [
    ['carassius','carrasius'],['haliotis','haliostis'],['haliotis','haliostris'],
    ['oncorhynchus','onchorhynchus'],['macrobrachium','macrobranchium'],
    ['maccullochella','macchullochella'],['cromileptes','chromileptes'],
    ['ameiurus','ameirus'],['pomacentrus','pomancentrus'],
    ['lates calcarifer','lates calcalifer'],['goldfish','gold fish'],['zebrafish','zebra fish']
  ];
  const PADANAN_ISTILAH = [
    { cek: ['mas koki','ikan koki','koki'], tambah: ['carassius auratus','goldfish'] },
    { cek: ['ikan mas'], kecuali: ['mas koki'], tambah: ['cyprinus carpio','common carp'] },
    { cek: ['koi'], tambah: ['cyprinus carpio','koi'] },
    { cek: ['nila','mujair'], tambah: ['oreochromis','tilapia'] },
    { cek: ['lele'], tambah: ['clarias','walking catfish'] },
    { cek: ['patin','jambal'], tambah: ['pangasius','pangasianodon'] },
    { cek: ['gurame','gurami'], tambah: ['osphronemus goramy','gourami'] },
    { cek: ['bandeng'], tambah: ['chanos chanos','milkfish'] },
    { cek: ['kerapu'], tambah: ['epinephelus','plectropomus','grouper'] },
    { cek: ['kakap putih','barramundi'], tambah: ['lates calcarifer','barramundi'] },
    { cek: ['kakap merah'], tambah: ['lutjanus'] },
    { cek: ['gabus','toman'], tambah: ['channa','snakehead'] },
    { cek: ['cupang'], tambah: ['betta'] },
    { cek: ['udang vaname','vaname','vannamei'], tambah: ['litopenaeus vannamei','decapoda'] },
    { cek: ['udang windu'], tambah: ['penaeus monodon','decapoda'] },
    { cek: ['udang galah'], tambah: ['macrobrachium rosenbergii','decapoda'] },
    { cek: ['rajungan'], tambah: ['portunus','swimming crab','decapoda'] },
    { cek: ['kepiting'], tambah: ['decapoda'] },
    { cek: ['lobster'], tambah: ['panulirus','homarus','decapoda'] },
    { cek: ['abalon'], tambah: ['abalone','haliotis'] },
    { cek: ['tiram'], tambah: ['oyster','crassostrea'] },
    { cek: ['kerang','remis','tudai'], tambah: ['clam','mussel','cockle','anadara'] },
    { cek: ['kodok','katak'], tambah: ['ordo anura','frog','toad'] },
    { cek: ['shrimp','prawn','crab','lobster','penaeus','litopenaeus','scylla','portunus','panulirus','macrobrachium'], tambah: ['decapoda'] }
  ];

  function bentukKataKunci(inputMentah) {
    const dasar = (inputMentah || '').trim().toLowerCase().replace(/\s+/g, ' ');
    const kumpulan = new Set([dasar]);
    EJAAN_VARIAN.forEach(([a, b]) => {
      Array.from(kumpulan).forEach((teks) => {
        if (teks.includes(a)) kumpulan.add(teks.split(a).join(b));
        if (teks.includes(b)) kumpulan.add(teks.split(b).join(a));
      });
    });
    PADANAN_ISTILAH.forEach((item) => {
      if (item.kecuali && item.kecuali.some((k) => dasar.includes(k))) return;
      if (item.cek.some((k) => dasar.includes(k))) item.tambah.forEach((t) => kumpulan.add(t));
    });
    const kataGenus = new Set();
    kumpulan.forEach((teks) => {
      teks.replace(/[()×,;/-]/g, ' ').split(/\s+/).forEach((kata) => {
        if (kata.length >= 4 && /^[a-z]+$/.test(kata)) kataGenus.add(kata);
      });
    });
    const regexGenus = Array.from(kataGenus).map((g) => new RegExp('\\b' + escapeRegExp(g) + '\\s+spp?(?:\\b|\\.)', 'i'));
    return { daftarTeks: Array.from(kumpulan), regexGenus };
  }

  function cariHPIK(nama) {
    const q = (nama || '').trim();
    if (q.length < 3 || typeof HPIK_DATA === 'undefined') return [];
    const { daftarTeks, regexGenus } = bentukKataKunci(q);
    const hasil = [];
    HPIK_DATA.forEach((h) => {
      const cocok = (h.inang || []).filter((inang) => {
        const t = String(inang).toLowerCase();
        return daftarTeks.some((k) => k && t.includes(k)) || regexGenus.some((rx) => rx.test(String(inang)));
      });
      if (cocok.length) hasil.push(Object.assign({}, h, { cocok }));
    });
    return hasil;
  }

  function perluKerentanan(grup) { return !(typeof RULE_IMPOR !== 'undefined' && RULE_IMPOR[grup] && RULE_IMPOR[grup].any); }

  function tentukanKerentanan(grup, hits) {
    const mode = $('#kerentanan').value;
    if (mode === 'rentan') return { rentan: true, sumber: 'manual' };
    if (mode === 'tidak') return { rentan: false, sumber: 'manual' };
    if (!perluKerentanan(grup)) return { rentan: hits.length > 0, sumber: 'tidak-relevan' };
    const nama = $('#nama').value.trim();
    if (nama.length < 3) throw new Error('Isi Nama Ikan / Media Pembawa (min. 3 huruf), atau pilih Status Kerentanan manual.');
    if (hits.length > 0) return { rentan: true, sumber: 'auto-cocok' };
    const lanjut = window.confirm('Nama "' + nama + '" tidak ditemukan di Kepkaban 677/2025.\n\nLanjutkan sebagai Non Inang Rentan?');
    if (!lanjut) return null;
    return { rentan: false, sumber: 'auto-konfirmasi' };
  }

  function tentukanPeruntukanEkspor(pilihan, grup) {
    if (pilihan !== 'otomatis') return pilihan;
    if (grup === 'IKAN_HIDUP') return 'hidup';
    if (['PRODUK_UTUH','PRODUK_ORGAN_HILANG','PRODUK_OLAHAN'].includes(grup)) return 'konsumsi';
    return 'non_konsumsi';
  }

  function normHS(hs) { return String(hs || '').replace(/[\s.\-]+/g, '').toUpperCase(); }

  function daftarAturanKhusus(profil) {
    const m = profil.aturanKhususKomoditas || profil.aturan || [];
    if (Array.isArray(m)) return m;
    if (m && typeof m === 'object') return Object.entries(m).map(([k, v]) => Object.assign({ id: k }, v));
    return [];
  }
  function kataKunciAturan(a) {
    if (Array.isArray(a.kataKunci)) return a.kataKunci;
    if (typeof a.kataKunci === 'string') return a.kataKunci.split(/[,;\s]+/).filter(Boolean);
    if (Array.isArray(a.keywords)) return a.keywords;
    if (typeof a.keywords === 'string') return a.keywords.split(/[,;\s]+/).filter(Boolean);
    const g = ((a.judul || '') + ' ' + (a.trigger || '')).trim();
    return g ? [g] : [];
  }
  function awalanHSAturan(a) {
    if (Array.isArray(a.awalanHS)) return a.awalanHS;
    if (Array.isArray(a.hs)) return a.hs;
    if (typeof a.hs === 'string') return a.hs.split(/[,;\s]+/).filter(Boolean);
    return [];
  }

  function kumpulkanDataNegaraEkspor() {
    if (typeof DATA_EKSPOR_NEGARA === 'undefined') return null;
    let kode = $('#negara-ekspor') ? $('#negara-ekspor').value : '';
    if (!kode) return null;
    let profil = DATA_EKSPOR_NEGARA[kode];
    if (!profil && DATA_EKSPOR_NEGARA.LAIN) { profil = DATA_EKSPOR_NEGARA.LAIN; kode = 'LAIN'; }
    if (!profil) return null;
    const kustom = $('#nama-negara-kustom') ? $('#nama-negara-kustom').value.trim() : '';
    const namaTampil = (kode === 'LAIN' && kustom) ? kustom + ' (Protokol Standar)' : profil.nama;
    const grup = $('#grup').value;
    const nama = $('#nama').value.trim();
    const hs = $('#hs').value.trim();
    const peruntukan = tentukanPeruntukanEkspor($('#peruntukan-ekspor') ? $('#peruntukan-ekspor').value : 'otomatis', grup);
    let pp = profil.peruntukan && profil.peruntukan[peruntukan];
    if (!pp) pp = { label: peruntukan, pengujianDefault: 'Sesuai HC & Import Permit negara tujuan.', persyaratan: [{ aspek: 'Health Certificate', rincian: 'Sesuai Perba 14/2024 Ps.259-264.' }] };
    const daftarSyarat = pp.persyaratan.map((s) => ({ kunci: kode + '|' + peruntukan + '|' + s.aspek, aspek: s.aspek, rincian: s.rincian, khusus: false }));
    if (grup === 'IKAN_HIDUP' && peruntukan === 'konsumsi' && profil.peruntukan && profil.peruntukan.hidup) {
      profil.peruntukan.hidup.persyaratan.forEach((s) => daftarSyarat.push({ kunci: kode + '|hidup-tambahan|' + s.aspek, aspek: '[Tambahan Hidup] ' + s.aspek, rincian: s.rincian, khusus: true }));
    }
    const teksCari = (nama + ' ' + ((typeof GROUPS !== 'undefined' && GROUPS[grup]) ? GROUPS[grup] : '')).toLowerCase();
    const hsB = normHS(hs);
    const tambahanUji = [];
    daftarAturanKhusus(profil).forEach((aturan) => {
      const hanya = Array.isArray(aturan.hanyaPeruntukan) ? aturan.hanyaPeruntukan : (aturan.peruntukan ? [aturan.peruntukan] : null);
      if (hanya && !hanya.includes(peruntukan) && !(hanya.includes('hidup') && grup === 'IKAN_HIDUP')) return;
      const kk = kataKunciAturan(aturan);
      const hsL = awalanHSAturan(aturan);
      const cocokKata = nama.length >= 2 && kk.some((k) => k && teksCari.includes(String(k).toLowerCase()));
      const cocokHS = hsB && hsL.some((aw) => { const a = normHS(aw); return a && (hsB.startsWith(a) || a.startsWith(hsB)); });
      const isUmum = (!kk.filter(Boolean).length && !hsL.length);
      if (cocokKata || cocokHS || isUmum) {
        daftarSyarat.push({ kunci: kode + '|khusus|' + (aturan.id || aturan.aspek || aturan.judul), aspek: aturan.aspek || aturan.judul || aturan.id, rincian: aturan.rincian || aturan.uraian || aturan.deskripsi || '', khusus: true });
        if (aturan.parameterUji) tambahanUji.push(aturan.parameterUji);
        else if (aturan.id === 'US-HISTAMINE') tambahanUji.push('Kadar Histamin (Scombrotoxin)');
        else if (aturan.id === 'US-APHIS-LIVE') tambahanUji.push('Uji lab bebas HPIK sesuai Import Permit USDA APHIS');
      }
    });
    const saranUjiOtomatis = tambahanUji.length ? pp.pengujianDefault + ' | Tambahan spesifik: ' + tambahanUji.join('; ') : pp.pengujianDefault;
    return { kodeNegara: kode, profilNegara: profil, namaTampil, peruntukan, profilPeruntukan: pp, daftarSyarat, saranUjiOtomatis };
  }

  function perbaruiPreviewEkspor() {
    const panel = $('#panel-syarat-ekspor-live');
    if (!panel || arahTerpilih() !== 'ekspor') return;
    const info = kumpulkanDataNegaraEkspor();
    if (!info) { panel.innerHTML = '<p class="hint">Pilih negara tujuan ekspor di atas untuk melihat pratinjau persyaratan.</p>'; return; }
    const inputUji = $('#parameter-uji-ekspor');
    if (inputUji && !parameterUjiManual) inputUji.value = info.saranUjiOtomatis;
    const modeRentan = $('#kerentanan').value;
    const hits = cariHPIK($('#nama').value);
    const estimasiRentan = modeRentan === 'rentan' ? true : modeRentan === 'tidak' ? false : hits.length > 0;
    const grupV = $('#grup').value;
    const indMedia = (grupV && typeof hitungIndikatorMediaEkspor === 'function') ? hitungIndikatorMediaEkspor(grupV, estimasiRentan) : null;
    panel.innerHTML =
      '<div style="background:#f4f8fb;border:1px solid #cfd8df;border-left:4px solid #0b4f6c;border-radius:8px;padding:12px 14px;margin:10px 0 14px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
      '<strong style="color:#0b4f6c;">Persyaratan Otomatis Tujuan: ' + esc(info.namaTampil) + '</strong>' +
      (indMedia ? '<span class="sub-badge sub-' + indMedia.tingkat.toLowerCase() + '">Indikator Media: ' + esc(LABEL_KAT[indMedia.tingkat]) + '</span>' : '') +
      '</div>' +
      '<div class="hint" style="margin-bottom:8px;"><b>Otoritas Tujuan:</b> ' + esc(info.profilNegara.otoritasTujuan || '-') + '<br><b>Peruntukan Aktif:</b> ' + esc(info.profilPeruntukan.label) + '</div>' +
      '<table style="background:#fff;margin-bottom:6px;"><tr><th style="width:30%">Aspek</th><th>Rincian</th><th style="width:24%">Status</th></tr>' +
      info.daftarSyarat.map((s) => {
        const v = statusSyaratEkspor.get(s.kunci) || 'belum';
        return '<tr style="' + (s.khusus ? 'background:#fffde7;' : '') + '"><td><b>' + esc(s.aspek) + '</b></td><td>' + esc(s.rincian) + '</td><td><select class="select-status-cek" data-kunci="' + esc(s.kunci) + '">' +
          '<option value="belum"' + (v === 'belum' ? ' selected' : '') + '>Belum Diverifikasi</option>' +
          '<option value="lengkap"' + (v === 'lengkap' ? ' selected' : '') + '>Terpenuhi / Lengkap</option>' +
          '<option value="kurang"' + (v === 'kurang' ? ' selected' : '') + '>Belum Terpenuhi</option>' +
          '<option value="na"' + (v === 'na' ? ' selected' : '') + '>Tidak Berlaku (N/A)</option></select></td></tr>';
      }).join('') + '</table>' +
      '<div class="hint">Baris kuning = syarat khusus terdeteksi otomatis dari nama komoditas / HS.</div></div>';
    panel.querySelectorAll('.select-status-cek').forEach((sel) => sel.addEventListener('change', () => statusSyaratEkspor.set(sel.dataset.kunci, sel.value)));
  }

  function init() {
    if (typeof GROUPS === 'undefined' || typeof RULE_IMPOR === 'undefined') { alert('File js/rules.js belum terbaca.'); return; }
    const sel = $('#grup');
    sel.innerHTML = '';
    Object.entries(GROUPS).forEach(([k, v]) => sel.add(new Option(v, k)));
    const selNegara = $('#negara-ekspor');
    if (selNegara) {
      const lama = selNegara.value;
      selNegara.innerHTML = '';
      selNegara.add(new Option('— Pilih negara tujuan —', ''));
      if (typeof DATA_EKSPOR_NEGARA !== 'undefined') {
        Object.entries(DATA_EKSPOR_NEGARA).forEach(([kode, neg]) => selNegara.add(new Option(neg.nama || kode, neg.kode || kode)));
      }
      if (lama && Array.from(selNegara.options).some((o) => o.value === lama)) selNegara.value = lama;
    }
    const barisPeruntukan = $('#peruntukan-ekspor') ? $('#peruntukan-ekspor').closest('.row') : null;
    if (barisPeruntukan && !$('#panel-syarat-ekspor-live')) {
      const divLive = document.createElement('div');
      divLive.id = 'panel-syarat-ekspor-live';
      barisPeruntukan.insertAdjacentElement('afterend', divLive);
    }
    const dl = $('#daftar-inang');
    if (dl && typeof HPIK_DATA !== 'undefined') {
      const setInang = new Set();
      HPIK_DATA.forEach((h) => (h.inang || []).forEach((i) => setInang.add(i)));
      dl.innerHTML = '';
      Array.from(setInang).sort((a, b) => String(a).localeCompare(String(b))).forEach((i) => dl.appendChild(new Option(i)));
    }
    const segarkanBoxKustom = () => {
      const box = $('#box-negara-kustom');
      if (box && selNegara) box.hidden = selNegara.value !== 'LAIN';
    };
    document.querySelectorAll('input[name="arah"]').forEach((el) => el.addEventListener('change', toggleArah));
    $('#nama').addEventListener('input', () => { cekSpesies(); perbaruiPreviewEkspor(); });
    $('#kerentanan').addEventListener('change', () => { cekSpesies(); perbaruiPreviewEkspor(); });
    $('#grup').addEventListener('change', () => { cekSpesies(); perbaruiPreviewEkspor(); });
    $('#hs').addEventListener('input', () => { cekHS(); perbaruiPreviewEkspor(); });
    if (selNegara) selNegara.addEventListener('change', () => { parameterUjiManual = false; segarkanBoxKustom(); perbaruiPreviewEkspor(); });
    const kustomInp = $('#nama-negara-kustom');
    if (kustomInp) kustomInp.addEventListener('input', perbaruiPreviewEkspor);
    if ($('#peruntukan-ekspor')) $('#peruntukan-ekspor').addEventListener('change', () => { parameterUjiManual = false; perbaruiPreviewEkspor(); });
    if ($('#parameter-uji-ekspor')) $('#parameter-uji-ekspor').addEventListener('input', (e) => { parameterUjiManual = e.target.value.trim() !== ''; });
    const iki = $('#asal-iki');
    if (iki) iki.addEventListener('change', () => { $('#hasil').hidden = true; });
    $('#form-analisis').addEventListener('submit', (e) => { e.preventDefault(); jalankan(); });
    segarkanBoxKustom();
    toggleArah();
  }

  function toggleArah() {
    const a = arahTerpilih();
    $('#fs-impor').hidden = a !== 'impor';
    $('#fs-antar').hidden = a !== 'antar';
    const fsE = $('#fs-ekspor');
    if (fsE) fsE.hidden = a !== 'ekspor';
    $('#hasil').hidden = true;
    if (a === 'ekspor') perbaruiPreviewEkspor();
  }

  function cekSpesies() {
    const q = $('#nama').value.trim();
    const mode = $('#kerentanan').value;
    const box = $('#hasil-cek-spesies');
    if (typeof HPIK_DATA === 'undefined' || !HPIK_DATA.length) { box.innerHTML = 'Data HPIK belum termuat. Periksa js/data-hpik.js.'; return; }
    if (q.length < 3) { box.innerHTML = mode === 'auto' ? '' : 'Mode manual: <b>' + (mode === 'rentan' ? 'Inang Rentan' : 'Non Inang Rentan') + '</b>.'; return; }
    const hits = cariHPIK(q);
    if (hits.length > 0) {
      box.innerHTML = 'Terdaftar sebagai <b>Inang Rentan</b> pada <b>' + hits.length + '</b> HPIK (Kepkaban 677/2025).' +
        (mode === 'tidak' ? '<br>Perhatian: manual Non Rentan padahal ada di daftar.' : '');
    } else {
      box.innerHTML = mode === 'rentan' ? 'Tidak ditemukan langsung, namun manual <b>Inang Rentan</b>.' : 'Tidak ada kecocokan langsung di Kepkaban 677/2025. Periksa nama ilmiah.';
    }
  }

  function cekHS() { if (window.HS_UI && typeof window.HS_UI.tampilkanInfo === 'function') window.HS_UI.tampilkanInfo(); }

  function jalankan() {
    const a = arahTerpilih();
    const grup = $('#grup').value;
    const nama = $('#nama').value.trim();
    const hpik = cariHPIK(nama);
    let infoKerentanan;
    try { infoKerentanan = tentukanKerentanan(grup, hpik); }
    catch (err) { alert(err.message); $('#nama').focus(); return; }
    if (!infoKerentanan) return;
    const patuh = $('#patuh').value;
    const hs = $('#hs').value.trim();
    if (a === 'ekspor') {
      const infoNegara = kumpulkanDataNegaraEkspor();
      if (!infoNegara) { alert('Pilih negara tujuan ekspor terlebih dahulu.'); return; }
      tampilkanEkspor(Object.assign({ grup, rentan: infoKerentanan.rentan, sumberKerentanan: infoKerentanan.sumber, nama, hpik, patuh, hs,
        indikatorMedia: hitungIndikatorMediaEkspor(grup, infoKerentanan.rentan),
        penetapanPejabat: $('#penetapan-ekspor').value, parameterUji: $('#parameter-uji-ekspor').value.trim(),
        dasarDokumen: $('#dasar-ekspor').value.trim() }, infoNegara));
      return;
    }
    const hasil = a === 'impor' ? resolveImpor(grup, infoKerentanan.rentan, $('#woah').value, $('#psi').value) : resolveAntar(grup, infoKerentanan.rentan, $('#area').value);
    if (!hasil || !hasil.kat) { alert('Kombinasi input tidak ditemukan dalam matriks.'); return; }
    tampilkanImporAntar({ a, grup, rentan: infoKerentanan.rentan, sumberKerentanan: infoKerentanan.sumber, nama, hpik, woah: $('#woah').value, psi: $('#psi').value, area: $('#area').value, patuh, hs, kat: hasil.kat, aturan: hasil.aturan });
  }

  function labelSumberKerentanan(sumber, rentan) {
    if (sumber === 'tidak-relevan') return 'Tidak memengaruhi kategori pada kelompok ini';
    const dasar = rentan ? 'Inang Rentan (Susceptible)' : 'Non Inang Rentan (Non Susceptible)';
    if (sumber === 'auto-cocok') return dasar + ' — cocok otomatis Kepkaban 677/2025';
    if (sumber === 'auto-konfirmasi') return dasar + ' — tidak ditemukan (dikonfirmasi)';
    return dasar + ' — dipilih manual';
  }

  function buatTabelHPIK(hpik) {
    if (!hpik.length) return '<p class="hint">Tidak ada entri HPIK Kepkaban 677/2025 yang cocok.</p>';
    return '<table><tr><th>Penyakit</th><th>Organisme</th><th>Kelompok/Jenis</th><th>Gol.</th><th>Inang Cocok</th><th>Hal.</th></tr>' +
      hpik.map((h) => '<tr><td>' + esc(h.penyakit) + '</td><td><i>' + esc(h.organisme) + '</i></td><td>' + esc(h.kelompok) + ' – ' + esc(h.jenis) + '</td><td style="text-align:center"><b>' + esc(h.golongan) + '</b></td><td>' + (h.cocok || []).map(esc).join('<br>') + '</td><td style="text-align:center">' + (Array.isArray(h.halaman) && h.halaman.length ? esc(h.halaman.join(', ')) : '-') + '</td></tr>').join('') + '</table>';
  }

  function teksPemeriksaanKepatuhan(patuh) {
    const pct = KEPATUHAN[patuh];
    return pct.persen === null ? 'Belum ada rekaman kepatuhan: pemeriksaan fisik mengikuti prosedur standar (Ekspor: 100% kehati-hatian Ps.261).'
      : esc(pct.label) + ': fisik minimal <b>' + pct.persen + '%</b> kemasan. Tidak sesuai -> <b>100%</b>.';
  }

  function tampilkanEkspor(d) {
    const resmi = d.penetapanPejabat !== 'BELUM';
    const tingkatAktif = resmi ? d.penetapanPejabat : d.indikatorMedia.tingkat;
    const kelasUtama = resmi ? 'kat-' + d.penetapanPejabat.toLowerCase() : 'kat-belum';
    const teksUtama = resmi ? LABEL_KAT[d.penetapanPejabat].toUpperCase() : 'PENAPISAN EKSPOR';
    const indKat = d.indikatorMedia.tingkat;
    const belumLengkap = d.daftarSyarat.filter((s) => { const st = statusSyaratEkspor.get(s.kunci) || 'belum'; return st === 'belum' || st === 'kurang'; }).length;
    const ikiEl = $('#asal-iki');
    const asalIKI = ikiEl ? !!ikiEl.checked : false;
    const adaUji = !!(d.parameterUji && d.parameterUji.length);
    let htmlKes = '<p class="hint">PERBA14_EKSPOR belum termuat.</p>';
    if (typeof PERBA14_EKSPOR !== 'undefined' && typeof PERBA14_EKSPOR.susunPemeriksaanKesehatan === 'function') {
      try {
        const kes = PERBA14_EKSPOR.susunPemeriksaanKesehatan(tingkatAktif, asalIKI, d.grup, adaUji);
        htmlKes = '<ol>' + kes.map((x) => '<li>' + x + '</li>').join('') + '</ol>';
      } catch (e) { htmlKes = '<p class="hint">Gagal menyusun pemeriksaan kesehatan.</p>'; }
    }
    let tahapAwal = [];
    if (typeof PERBA14_EKSPOR !== 'undefined' && PERBA14_EKSPOR.tahapAwalWajib) tahapAwal = Array.isArray(PERBA14_EKSPOR.tahapAwalWajib) ? PERBA14_EKSPOR.tahapAwalWajib : [PERBA14_EKSPOR.tahapAwalWajib];
    let htmlPutus = '<ol><li><b>Pembebasan:</b> Health Certificate bila memenuhi syarat.</li><li><b>Perlakuan:</b> bila bisa disucihamakan.</li><li><b>Penolakan:</b> bila gagal syarat/berisiko HPIK.</li></ol>';
    if (typeof PERBA14_EKSPOR !== 'undefined' && PERBA14_EKSPOR.keputusanAkhir) {
      const kp2 = PERBA14_EKSPOR.keputusanAkhir;
      htmlPutus = Array.isArray(kp2) ? '<ol>' + kp2.map((x) => '<li>' + x + '</li>').join('') + '</ol>' : '<p>' + kp2 + '</p>';
    }
    const peringatan = ['<b>Indikator Awal (' + LABEL_KAT[indKat] + ')</b> adalah penapisan karakteristik komoditas, bukan persetujuan otomatis ke ' + esc(d.namaTampil) + '.'];
    if (belumLengkap > 0) peringatan.push('Masih ada <b>' + belumLengkap + ' aspek</b> berstatus <i>Belum Diverifikasi/Belum Terpenuhi</i>.');
    if (resmi && !d.dasarDokumen) peringatan.push('Lengkapi Nomor Dokumen Dasar / Protokol untuk penetapan resmi.');
    const box = $('#hasil');
    box.innerHTML =
      '<div class="kategori ' + kelasUtama + '"><span>Tujuan: ' + esc(d.namaTampil) + '</span><strong>' + teksUtama + '</strong></div>' +
      '<h2>Hasil Penapisan Risiko & Persyaratan Ekspor</h2>' +
      '<table class="ringkas">' +
      '<tr><th>Arah</th><td>Pengeluaran ke Luar Negeri (Ekspor)</td></tr>' +
      '<tr><th>Negara tujuan</th><td><b>' + esc(d.namaTampil) + '</b></td></tr>' +
      '<tr><th>Otoritas tujuan</th><td>' + esc(d.profilNegara.otoritasTujuan || '-') + '</td></tr>' +
      '<tr><th>Peruntukan</th><td>' + esc(d.profilPeruntukan.label) + '</td></tr>' +
      '<tr><th>Komoditas</th><td>' + esc(d.nama || '-') + (d.hs ? ' (HS: ' + esc(d.hs) + ')' : '') + '</td></tr>' +
      '<tr><th>Kelompok media</th><td>' + esc(GROUPS[d.grup]) + '</td></tr>' +
      '<tr><th>Kerentanan HPIK</th><td>' + esc(labelSumberKerentanan(d.sumberKerentanan, d.rentan)) + '</td></tr>' +
      '<tr><th>Indikator awal</th><td><span class="sub-badge sub-' + indKat.toLowerCase() + '">' + LABEL_KAT[indKat].toUpperCase() + '</span><div class="hint">' + esc(d.indikatorMedia.dasar) + '</div></td></tr>' +
      '<tr><th>Kategori resmi</th><td>' + (resmi ? '<b>' + LABEL_KAT[d.penetapanPejabat] + '</b>' + (d.dasarDokumen ? ' — Dasar: ' + esc(d.dasarDokumen) : '') : 'Belum ditetapkan (penapisan: ' + LABEL_KAT[tingkatAktif] + ')') + '</td></tr></table>' +
      '<h3>Catatan Penting</h3><div class="peringatan">' + esc(d.profilNegara.catatanUmum || '') + '</div>' +
      peringatan.map((p) => '<div class="peringatan">' + p + '</div>').join('') +
      '<h3>1. Pemenuhan Persyaratan: ' + esc(d.namaTampil) + '</h3>' +
      '<table><tr><th style="width:28%">Aspek (' + esc(d.profilNegara.kode || d.kodeNegara) + ')</th><th>Rincian</th><th style="width:22%">Status</th></tr>' +
      d.daftarSyarat.map((s) => '<tr><td><b>' + esc(s.aspek) + '</b></td><td>' + esc(s.rincian) + '</td><td><b>' + esc(LABEL_STATUS_CEK[statusSyaratEkspor.get(s.kunci) || 'belum']) + '</b></td></tr>').join('') + '</table>' +
      '<h3>2. Parameter Pengujian</h3><table class="ringkas"><tr><th>Parameter</th><td>' + esc(d.parameterUji || d.saranUjiOtomatis) + '</td></tr></table>' +
      '<h3>3. Tahap Wajib Pengeluaran Indonesia (Perba 14/2024 Ps.259-262)</h3>' + (tahapAwal.length ? '<ol>' + tahapAwal.map((x) => '<li>' + x + '</li>').join('') + '</ol>' : '<p class="hint">Belum termuat.</p>') +
      '<h3>4. Pemeriksaan Kesehatan (Ps.263 jo. 265)</h3><div class="peringatan">Jalur: ' + (asalIKI ? 'Surveilans IKI biosekuriti (Ps.265)' : 'Klinis/laboratoris penuh (Ps.263)') + (adaUji ? ' + uji syarat negara tujuan.' : '.') + '</div>' + htmlKes +
      '<h3>5. Dokumen Sisi Indonesia</h3><ul>' + (d.profilNegara.dokumenIndonesia || []).map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul>' +
      '<h3>6. Fisik Berdasarkan Kepatuhan (Bab IV jo. Ps.261)</h3><p>' + teksPemeriksaanKepatuhan(d.patuh) + '</p>' +
      '<h3>7. Keputusan Akhir (Ps.264)</h3>' + htmlPutus +
      '<h3>8. Referensi HPIK (' + d.hpik.length + ' - Kepkaban 677/2025)</h3>' + buatTabelHPIK(d.hpik) +
      '<div class="no-print" style="margin-top:16px"><button type="button" onclick="window.print()">Cetak Hasil Ekspor</button></div>';
    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function tampilkanImporAntar(d) {
    const kat = d.kat;
    const statusTxt = d.a === 'impor' ? FLAG_TXT[d.woah] + '; ' + FLAG_TXT[d.psi] : 'Area asal ' + (d.area === 'TB' ? 'tidak bebas' : 'bebas') + ' HPIK';
    const pembebasan = d.a === 'impor' ? 'penerbitan Sertifikat Pelepasan' : 'penerbitan Sertifikat Kesehatan Ikan / Surat Keterangan MP Lain';
    const langkah = TINDAKAN[kat].langkah.map((s) => esc(s).replace('{PEMBEBASAN}', pembebasan));
    const peringatan = [];
    if (d.sumberKerentanan === 'auto-konfirmasi') peringatan.push('Nama <b>"' + esc(d.nama) + '"</b> tidak ditemukan & dianalisis sebagai <b>Non Inang Rentan</b>.');
    if (d.sumberKerentanan === 'manual' && !d.rentan && d.hpik.length > 0) peringatan.push('Manual <b>Non Rentan</b> padahal ada <b>' + d.hpik.length + '</b> cocok HPIK.');
    if (d.a === 'impor' && d.woah === 'NW') peringatan.push('Negara <b>bukan anggota WOAH</b> wajib <b>analisis risiko impor (pre-border)</b> (Bab I).');
    if (d.a === 'antar') peringatan.push('Bila belum ada penetapan Area bebas/tidak bebas, kategori didasarkan kerentanan MP HPIK (Tabel 2).');
    if (d.hpik.some((h) => h.golongan === 'I')) peringatan.push('Potensi HPIK <b>Golongan I</b> -> <b>Penolakan/Pemusnahan</b> bila tertular.');
    if (d.hpik.some((h) => h.golongan === 'II')) peringatan.push('Potensi HPIK <b>Golongan II</b> -> dapat <b>Perlakuan</b>.');
    const box = $('#hasil');
    box.innerHTML =
      '<div class="kategori kat-' + kat.toLowerCase() + '"><span>Kategori Risiko</span><strong>' + LABEL_KAT[kat].toUpperCase() + '</strong></div>' +
      '<h2>Hasil Analisis Risiko</h2>' +
      '<table class="ringkas"><tr><th>Arah</th><td>' + (d.a === 'impor' ? 'Pemasukan (Impor)' : 'Antar Area (Domestik)') + '</td></tr>' +
      '<tr><th>Komoditas</th><td>' + esc(d.nama || '-') + (d.hs ? ' (HS: ' + esc(d.hs) + ')' : '') + '</td></tr>' +
      '<tr><th>Kelompok</th><td>' + esc(GROUPS[d.grup]) + '</td></tr>' +
      '<tr><th>Kerentanan</th><td>' + esc(labelSumberKerentanan(d.sumberKerentanan, d.rentan)) + '</td></tr>' +
      '<tr><th>Status</th><td>' + esc(statusTxt) + '</td></tr>' +
      '<tr><th>Dasar matriks</th><td>' + esc(d.aturan) + '</td></tr></table>' +
      (peringatan.length ? '<h3>Catatan & Peringatan</h3>' + peringatan.map((p) => '<div class="peringatan">' + p + '</div>').join('') : '') +
      '<h3>Penjaluran & Tindakan (Bab III.B)</h3><p><b>Kategori ' + LABEL_KAT[kat] + '</b></p><ol>' + langkah.map((s) => '<li>' + s + '</li>').join('') + '</ol>' +
      '<h3>Persyaratan (Bab III.A)</h3><ul>' + PERSYARATAN[d.a].map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul>' +
      '<h3>Kewajiban Tambahan</h3><ul>' + KEWAJIBAN_TAMBAHAN[d.a].map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul>' +
      '<h3>Fisik Berdasarkan Kepatuhan (Bab IV)</h3><p>' + teksPemeriksaanKepatuhan(d.patuh) + '</p>' +
      '<h3>Daftar HPIK (' + d.hpik.length + ')</h3>' + buatTabelHPIK(d.hpik) +
      '<h3>Kondisi Khusus (Bab III.C)</h3><ul>' + KONDISI_KHUSUS.map((s) => '<li>' + s + '</li>').join('') + '</ul>' +
      '<div class="no-print" style="margin-top:16px"><button type="button" onclick="window.print()">Cetak Hasil</button></div>';
    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.addEventListener('DOMContentLoaded', init);
})();