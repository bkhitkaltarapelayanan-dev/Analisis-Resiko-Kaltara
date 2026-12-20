/* =====================================================
 * hs-ui.js
 * Pencarian katalog HS dan nama komoditas.
 * Tidak menentukan risiko maupun kerentanan HPIK.
 * ===================================================== */

(function () {
  'use strict';

  const $ = (selector) => document.querySelector(selector);

  function normalisasi(teks) {
    return String(teks || '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      // Hanya untuk pencarian, tidak mengubah teks sumber.
      .replace(/\bliptopenaeus\b/g, 'litopenaeus')
      .replace(/\b(vaname|vanamei|vannamei)\b/g, 'vannamei')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function digitKode(teks) {
    return String(teks || '').replace(/[.\s]/g, '');
  }

  function formatKode(teks) {
    const angka = digitKode(teks);

    if (!/^\d{8}$/.test(angka)) return '';

    return (
      angka.slice(0, 4) + '.' +
      angka.slice(4, 6) + '.' +
      angka.slice(6)
    );
  }

  function mulai() {
    const nama = $('#nama');
    const inputHS = $('#hs');
    const info = $('#hasil-hs');

    if (!nama || !inputHS || !info) {
      console.error(
        'hs-ui.js membutuhkan elemen #nama, #hs dan #hasil-hs.'
      );
      return;
    }

    if ($('#panel-pencarian-hs')) return;

    const katalog =
      typeof HS_DATA !== 'undefined' && Array.isArray(HS_DATA)
        ? HS_DATA
        : [];

    const mentah =
      typeof HS_NAMA_RAW !== 'undefined' && Array.isArray(HS_NAMA_RAW)
        ? HS_NAMA_RAW
        : [];

    const catatan =
      typeof HS_NAMA_CATATAN !== 'undefined'
        ? HS_NAMA_CATATAN
        : {};

    const peta = new Map();
    const perluKlarifikasi = [];
    const kesalahan = [];
    const nomorTerpakai = new Set();

    let jumlahNama = 0;

    // Katalog utama dari CSV.
    for (const h of katalog) {
      const kode = formatKode(h.kode);
      if (!kode) continue;

      peta.set(kode, {
        kode,
        referensi: h,
        nama: []
      });
    }

    // Kamus nama tambahan.
    for (let i = 0; i < mentah.length; i++) {
      const baris = mentah[i];

      if (
        !Array.isArray(baris) ||
        baris.length !== 5 ||
        !Number.isInteger(baris[0]) ||
        !baris.slice(1).every((nilai) => typeof nilai === 'string')
      ) {
        kesalahan.push(
          `Entri ke-${i + 1}: format tidak sesuai.`
        );
        continue;
      }

      const [no, inggris, indonesia, ilmiah, kodeAsli] = baris;

      if (nomorTerpakai.has(no)) {
        kesalahan.push(
          `Nomor nama tambahan ${no} terduplikasi.`
        );
        continue;
      }

      nomorTerpakai.add(no);
      jumlahNama++;

      const data = {
        no,
        inggris,
        indonesia,
        ilmiah,
        kode: formatKode(kodeAsli),
        catatan: catatan[no] || ''
      };

      if (kodeAsli.trim() && !data.kode) {
        data.catatan =
          `Format kode "${kodeAsli}" tidak valid. ` +
          data.catatan;
      }

      if (!data.kode) {
        if (!data.catatan) {
          data.catatan =
            'Kode belum ditentukan. Perjelas jenis dan kondisi barang.';
        }

        perluKlarifikasi.push(data);
        continue;
      }

      if (!peta.has(data.kode)) {
        peta.set(data.kode, {
          kode: data.kode,
          referensi: null,
          nama: []
        });
      }

      peta.get(data.kode).nama.push(data);
    }

    const seluruh = Array.from(peta.values());

    const panel = document.createElement('div');
    panel.id = 'panel-pencarian-hs';
    panel.className = 'row';
    panel.style.marginTop = '12px';

    panel.innerHTML = `
      <p id="status-data-hs" class="hint" role="status"></p>

      <label for="cari-hs">
        Cari nama Indonesia, nama Inggris, nama ilmiah atau kode HS
      </label>
      <input
        type="text"
        id="cari-hs"
        autocomplete="off"
        placeholder="Contoh: malong, kurau, cakalang beku atau Scylla"
      >

      <label for="saran-hs" style="margin-top:10px">
        Kandidat kode HS
      </label>
      <select
        id="saran-hs"
        size="6"
        style="width:100%"
      ></select>

      <p id="jumlah-saran-hs" class="hint" aria-live="polite"></p>

      <div id="hs-perlu-klarifikasi" hidden>
        <h3>Nama ditemukan, tetapi pemetaan HS perlu klarifikasi</h3>
        <ul id="daftar-klarifikasi-hs"></ul>
      </div>

      <p class="hint">
        Kandidat berdasarkan katalog dan kamus nama.
        Periksa jenis, bentuk, kondisi, pengolahan, kemasan
        serta cakupan barang sebelum menetapkan kode.
      </p>
    `;

    inputHS.insertAdjacentElement('afterend', panel);
    info.style.whiteSpace = 'pre-line';

    const status = $('#status-data-hs');
    const cari = $('#cari-hs');
    const pilihan = $('#saran-hs');
    const jumlah = $('#jumlah-saran-hs');
    const boxKlarifikasi = $('#hs-perlu-klarifikasi');
    const daftarKlarifikasi = $('#daftar-klarifikasi-hs');

    status.textContent =
      `${katalog.length} entri katalog dan ${jumlahNama} nama tambahan terbaca. ` +
      `${perluKlarifikasi.length} nama tambahan belum memiliki kode yang dapat dipilih.`;

    if (!mentah.length) {
      status.textContent +=
        ' Periksa pemanggilan file data-nama-hs.js.';
    }

    if (!katalog.length) {
      status.textContent +=
        ' Katalog utama belum terbaca; kode tambahan belum dapat ' +
        'dibandingkan dengan katalog.';
    }

    if (kesalahan.length) {
      const detail = document.createElement('details');
      const judul = document.createElement('summary');
      const isi = document.createElement('pre');

      judul.textContent =
        `${kesalahan.length} kesalahan format data nama`;

      isi.style.whiteSpace = 'pre-wrap';
      isi.textContent = kesalahan.join('\n');

      detail.append(judul, isi);
      panel.appendChild(detail);
    }

    let namaHasilPencarian = new Map();

    function sembunyikanHasilLama() {
      const hasil = $('#hasil');
      if (hasil) hasil.hidden = true;
    }

    function cocokTeks(teks, pencarian) {
      const kata = normalisasi(pencarian)
        .split(/\s+/)
        .filter(Boolean);

      const tersedia = normalisasi(teks);

      return (
        kata.length > 0 &&
        kata.every((k) => tersedia.includes(k))
      );
    }

    function cocokNama(data, variasi) {
      const teks =
        `${data.indonesia} ${data.inggris} ${data.ilmiah}`;

      return variasi.some((q) => cocokTeks(teks, q));
    }

    function tampilkanInfo() {
      if (!inputHS.value.trim()) {
        info.textContent = '';
        return;
      }

      const kode = formatKode(inputHS.value);
      const data = kode ? peta.get(kode) : null;

      if (!data) {
        info.textContent =
          'Kode belum ditemukan dalam data yang dimuat.';
        return;
      }

      const teks = [
        `Kode HS: ${data.kode}`,
        'Status: kandidat referensi, bukan penetapan HS resmi.'
      ];

      if (data.referensi) {
        const h = data.referensi;

        teks.push(
          '',
          `Uraian katalog: ${h.uraian}`,
          `Sumber: Tabel 3 Kepdep 2/2024, halaman ${h.halaman}.`
        );

        if (h.keterangan) {
          teks.push(
            `Pembatasan/keterangan: ${h.keterangan}`
          );
        }
      } else {
        teks.push(
          '',
          'Kode ini belum ditemukan dalam katalog utama yang dimuat. ' +
          'Perlu pemeriksaan sebelum digunakan.'
        );
      }

      const namaCocok = namaHasilPencarian.get(data.kode);

      const daftarNama = namaCocok && namaCocok.length
        ? namaCocok
        : data.nama;

      if (daftarNama.length) {
        teks.push(
          '',
          'NAMA TERKAIT DARI KAMUS TAMBAHAN'
        );

        for (const n of daftarNama) {
          teks.push(
            '',
            `No. daftar: ${n.no}`,
            `Nama Indonesia: ${n.indonesia}`,
            `Nama Inggris: ${n.inggris}`,
            `Nama ilmiah sesuai data: ${n.ilmiah}`
          );

          if (n.catatan) {
            teks.push(
              `Catatan pemetaan: ${n.catatan}`
            );
          }
        }
      }

      info.textContent = teks.join('\n');
    }

    // Digunakan oleh fungsi cekHS() pada app.js.
    window.HS_UI = { tampilkanInfo };

    function tampilkanDaftar() {
      pilihan.replaceChildren(
        new Option('— Pilih kode sesuai barang —', '')
      );

      pilihan.disabled = true;
      daftarKlarifikasi.replaceChildren();
      boxKlarifikasi.hidden = true;
      namaHasilPencarian = new Map();

      const mentahCari = cari.value.trim();

      if (mentahCari.length < 2) {
        jumlah.textContent =
          'Ketik minimal dua karakter untuk mencari.';
        return;
      }

      const angka = digitKode(mentahCari);
      const cariKode = /^\d+$/.test(angka);
      const variasi = [mentahCari];

      // Mendukung pilihan datalist:
      // contoh "Milkfish (Chanos chanos)".
      const dalamKurung =
        mentahCari.match(/\(([^()]*)\)\s*$/);

      if (dalamKurung) {
        variasi.push(dalamKurung[1]);
      }

      const hasil = [];

      for (const data of seluruh) {
        let namaCocok = [];
        let referensiCocok = false;

        if (cariKode) {
          if (!digitKode(data.kode).startsWith(angka)) {
            continue;
          }

          namaCocok = data.nama;
        } else {
          namaCocok = data.nama.filter(
            (n) => cocokNama(n, variasi)
          );

          if (data.referensi) {
            const h = data.referensi;
            const teks =
              `${h.uraian} ${h.keterangan || ''}`;

            referensiCocok = variasi.some(
              (q) => cocokTeks(teks, q)
            );
          }

          if (!namaCocok.length && !referensiCocok) {
            continue;
          }
        }

        hasil.push({ data, namaCocok });
        namaHasilPencarian.set(data.kode, namaCocok);
      }

      for (const item of hasil) {
        const data = item.data;

        const uraian = item.namaCocok.length
          ? item.namaCocok[0].indonesia
          : data.referensi
            ? data.referensi.uraian
            : data.nama[0].indonesia;

        let label = `${data.kode} — ${uraian}`;

        if (item.namaCocok.length > 1) {
          label +=
            ` (+${item.namaCocok.length - 1} nama cocok)`;
        }

        if (item.namaCocok.some((n) => n.catatan)) {
          label += ' [baca catatan]';
        }

        if (!data.referensi) {
          label += ' [belum ditemukan di katalog]';
        }

        const opsi = new Option(label, data.kode);
        opsi.title = label;
        pilihan.add(opsi);
      }

      pilihan.disabled = hasil.length === 0;

      const belum = cariKode
        ? []
        : perluKlarifikasi.filter(
            (n) => cocokNama(n, variasi)
          );

      for (const n of belum) {
        const li = document.createElement('li');

        li.textContent =
          `No. ${n.no} — ${n.indonesia} ` +
          `(${n.inggris}). ` +
          `Nama ilmiah: ${n.ilmiah}. ` +
          `Catatan: ${n.catatan}`;

        daftarKlarifikasi.appendChild(li);
      }

      boxKlarifikasi.hidden = belum.length === 0;

      jumlah.textContent =
        `${hasil.length} kandidat kode dan ` +
        `${belum.length} nama yang perlu klarifikasi ditemukan.`;

      if (!hasil.length && !belum.length) {
        jumlah.textContent =
          'Belum ada kecocokan teks. Coba nama lain atau nomor HS. ' +
          'Pencarian ini belum mencakup seluruh sinonim dan hubungan taksonomi.';
      }
    }

    function kosongkanKodeLama() {
      inputHS.value = '';
      info.textContent = '';
      sembunyikanHasilLama();
    }

    nama.addEventListener('input', () => {
      kosongkanKodeLama();
      cari.value = nama.value;
      tampilkanDaftar();
    });

    cari.addEventListener('input', () => {
      kosongkanKodeLama();
      tampilkanDaftar();
    });

    pilihan.addEventListener('change', () => {
      inputHS.value = pilihan.value;

      inputHS.dispatchEvent(
        new Event('input', { bubbles: true })
      );
    });

    inputHS.addEventListener('input', () => {
      tampilkanInfo();
      sembunyikanHasilLama();
    });

    cari.value = nama.value;
    tampilkanDaftar();
    tampilkanInfo();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mulai);
  } else {
    mulai();
  }
})();