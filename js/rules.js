/* =========================================================
 * rules.js – Mesin penentuan kategori risiko
 * Sumber: Lampiran Kepdep Karantina Ikan No. 2/2024
 *   - Tabel 4 : Matriks penetapan kategori risiko impor
 *   - Tabel 5 : Matriks penetapan kategori risiko pengeluaran antar Area
 *   - Bab III : Persyaratan dan tindakan karantina
 *   - Bab IV  : Kepatuhan pelaku usaha
 *
 * Kode status impor (flag):
 *   NW = bukan anggota WOAH | TB = WOAH tidak bebas | B = WOAH bebas
 *   BP = belum PSI/HACCP    | SP = sudah PSI/HACCP
 * Kode status Area (antar Area): TB = tidak bebas | B = bebas
 * ========================================================= */

const TINGGI = 'TINGGI';
const SEDANG = 'SEDANG';
const RENDAH = 'RENDAH';

const LABEL_KAT = { TINGGI: 'Tinggi', SEDANG: 'Sedang', RENDAH: 'Rendah' };

const FLAG_TXT = {
  NW: 'Bukan anggota WOAH',
  TB: 'WOAH tidak bebas',
  B: 'WOAH bebas',
  BP: 'belum PSI/HACCP',
  SP: 'sudah PSI/HACCP'
};

// Kelompok media pembawa (sesuai baris Tabel 4 & 5)
const GROUPS = {
  IKAN_HIDUP: 'Ikan hidup (seluruh stadia: telur, benih, juvenil, calon induk, induk)',
  PRODUK_UTUH: 'Produk Ikan mati/segar/beku – utuh atau tidak utuh namun masih ada organ target HPIK',
  PRODUK_ORGAN_HILANG: 'Produk Ikan mati/segar/beku – tidak utuh, organ target HPIK sudah dihilangkan',
  PRODUK_OLAHAN: 'Produk Ikan diproses (cooked, fillet, canned, tepung/minyak ikan, kulit, kering, olahan lain)',
  PAKAN_ALAMI: 'Pakan ikan alami (artemia, bloodworm, daphnia) – hidup/kista/segar/beku',
  PAKAN_BUATAN: 'Pakan ikan buatan (kemasan, kering, pellet)',
  BAHAN_PAKAN_BASAH: 'Bahan pembuat pakan ikan – mentah/basah/larutan/pasta',
  BAHAN_PAKAN_KERING: 'Bahan pembuat pakan ikan – kering/ekstrak bubuk/kemasan kedap udara',
  MP_LAIN_BELUM: 'Media Pembawa Lain – bahan patogenik/biologik/biakan BELUM teregister',
  MP_LAIN_SUDAH: 'Media Pembawa Lain – bahan patogenik/biologik/biakan SUDAH teregister',
  MP_LAIN_NONPATOGEN: 'Media Pembawa Lain – selain bahan patogenik dan biologik',
  BENTUK_LAIN: 'Bentuk lain di luar Ikan, Produk Ikan, dan MP Lain (kering, kedap udara, cair, bubuk)'
};

const r = (req, kat) => ({ req, kat });
const fixed = (k) => ({ TB: k, B: k });
const ANY_AREA = (k) => ({ rentan: fixed(k), tidakRentan: fixed(k) });

/* ---------- TABEL 4: IMPOR ----------
 * Setiap aturan dicek berurutan; baris pertama yang syaratnya terpenuhi dipakai.
 * req = daftar flag status yang harus dimiliki negara asal.
 */
const PRODUK_UTUH_RENTAN = [
  r(['NW'], TINGGI), r(['TB', 'BP'], TINGGI), r(['TB', 'SP'], SEDANG),
  r(['B', 'BP'], TINGGI), r(['B', 'SP'], SEDANG)
];
const PRODUK_UTUH_TIDAK = [
  r(['NW'], SEDANG), r(['TB', 'BP'], SEDANG), r(['TB', 'SP'], RENDAH),
  r(['B', 'BP'], SEDANG), r(['B', 'SP'], RENDAH)
];
const ORGAN_HILANG = [
  r(['NW'], SEDANG), r(['TB', 'BP'], SEDANG), r(['TB', 'SP'], SEDANG),
  r(['B', 'BP'], SEDANG), r(['B', 'SP'], RENDAH)
];

const RULE_IMPOR = {
  IKAN_HIDUP: {
    rentan: [
      r(['NW'], TINGGI), r(['TB', 'BP'], TINGGI), r(['TB', 'SP'], TINGGI),
      r(['B', 'BP'], TINGGI), r(['B', 'SP'], SEDANG)
    ],
    tidakRentan: [
      r(['NW'], SEDANG), r(['TB', 'BP'], SEDANG), r(['TB', 'SP'], RENDAH),
      r(['B', 'BP'], SEDANG), r(['B', 'SP'], RENDAH)
    ]
  },
  PRODUK_UTUH: { rentan: PRODUK_UTUH_RENTAN, tidakRentan: PRODUK_UTUH_TIDAK },
  PRODUK_ORGAN_HILANG: { rentan: ORGAN_HILANG, tidakRentan: ORGAN_HILANG },
  PRODUK_OLAHAN: {
    rentan: [
      r(['NW'], SEDANG), r(['TB', 'BP'], SEDANG), r(['TB', 'SP'], SEDANG),
      r(['B', 'BP'], SEDANG), r(['SP'], RENDAH)
    ],
    tidakRentan: [
      r(['NW'], SEDANG), r(['TB', 'BP'], SEDANG), r(['TB', 'SP'], SEDANG),
      r(['B', 'BP'], SEDANG), r(['SP'], RENDAH)
    ]
  },
  PAKAN_ALAMI: {
    rentan: [
      r(['NW'], TINGGI), r(['TB', 'BP'], TINGGI), r(['TB', 'SP'], TINGGI),
      r(['B', 'BP'], TINGGI), r(['B', 'SP'], SEDANG)
    ],
    tidakRentan: [r([], RENDAH)]
  },
  PAKAN_BUATAN: { any: [r([], RENDAH)] },
  BAHAN_PAKAN_BASAH: { rentan: [r([], TINGGI)], tidakRentan: [r([], RENDAH)] },
  BAHAN_PAKAN_KERING: { any: [r([], RENDAH)] },
  MP_LAIN_BELUM: { any: [r([], TINGGI)] },
  MP_LAIN_SUDAH: { any: [r([], SEDANG)] },
  MP_LAIN_NONPATOGEN: { any: [r([], RENDAH)] },
  BENTUK_LAIN: { any: [r([], RENDAH)] }
};

/* ---------- TABEL 5: PENGELUARAN ANTAR AREA ---------- */
const RULE_ANTAR = {
  IKAN_HIDUP: { rentan: fixed(TINGGI), tidakRentan: fixed(SEDANG) },
  PRODUK_UTUH: { rentan: fixed(TINGGI), tidakRentan: { TB: SEDANG, B: RENDAH } },
  PRODUK_ORGAN_HILANG: { rentan: { TB: SEDANG, B: RENDAH }, tidakRentan: fixed(RENDAH) },
  PRODUK_OLAHAN: ANY_AREA(RENDAH),
  PAKAN_ALAMI: { rentan: fixed(TINGGI), tidakRentan: fixed(RENDAH) },
  PAKAN_BUATAN: ANY_AREA(RENDAH),
  BAHAN_PAKAN_BASAH: { rentan: fixed(TINGGI), tidakRentan: fixed(RENDAH) },
  BAHAN_PAKAN_KERING: ANY_AREA(RENDAH),
  MP_LAIN_BELUM: ANY_AREA(TINGGI),
  MP_LAIN_SUDAH: ANY_AREA(SEDANG),
  MP_LAIN_NONPATOGEN: ANY_AREA(RENDAH),
  BENTUK_LAIN: ANY_AREA(RENDAH)
};

/* ---------- Fungsi penentuan kategori ---------- */
function resolveImpor(grup, rentan, woah, psi) {
  const rule = RULE_IMPOR[grup];
  const rows = rule.any || (rentan ? rule.rentan : rule.tidakRentan);
  const flags = [woah, psi];
  const hit = rows.find((x) => x.req.every((f) => flags.includes(f)));
  if (!hit) return null;
  const kond = hit.req.length ? hit.req.map((f) => FLAG_TXT[f]).join(' + ') : 'berlaku umum';
  return {
    kat: hit.kat,
    aturan: `Tabel 4 – ${GROUPS[grup]}; ${rentan ? 'Inang Rentan' : 'Non Inang Rentan'}; kondisi: ${kond}`
  };
}

function resolveAntar(grup, rentan, area) {
  const rule = RULE_ANTAR[grup];
  const kat = (rentan ? rule.rentan : rule.tidakRentan)[area];
  return {
    kat,
    aturan: `Tabel 5 – ${GROUPS[grup]}; ${rentan ? 'Inang Rentan' : 'Non Inang Rentan'}; Area asal ${area === 'TB' ? 'tidak bebas' : 'bebas'} HPIK`
  };
}

/* ---------- BAB III: TINDAKAN KARANTINA ---------- */
const TINDAKAN = {
  TINGGI: {
    langkah: [
      'Pemeriksaan administratif dan kesesuaian dokumen (kelengkapan, kebenaran, keabsahan, jenis & jumlah, keutuhan kemasan & label)',
      'Pengawalan ke Instalasi Karantina Ikan/Tempat Lain untuk pengasingan; Media Pembawa disegel',
      'Pemeriksaan kesesuaian jenis, jumlah, dan ukuran Media Pembawa',
      'Pemeriksaan kesehatan secara fisik dan klinis; pengambilan contoh uji',
      'Pemeriksaan kesehatan Ikan secara laboratoris (bebas/tidak bebas HPIK)',
      'Uji Keamanan dan Mutu Pangan/Pakan secara laboratoris (untuk Produk Ikan/pakan)',
      'Pembebasan: {PEMBEBASAN}'
    ]
  },
  SEDANG: {
    langkah: [
      'Pemeriksaan administratif dan kesesuaian dokumen',
      'Pengawalan ke Instalasi Karantina Ikan/Tempat Lain untuk pengasingan',
      'Pemeriksaan kesesuaian jenis, jumlah, dan ukuran Media Pembawa (visual)',
      'Pemeriksaan kesehatan Ikan atau pengujian mutu dan keamanan Produk Ikan SECARA PARSIAL (fisik, klinis, visual, dan/atau laboratoris)',
      'Pengambilan contoh uji hanya jika dipandang perlu oleh Pejabat Karantina Ikan',
      'Pembebasan: {PEMBEBASAN}'
    ]
  },
  RENDAH: {
    langkah: [
      'Pemeriksaan administratif dan kesesuaian dokumen',
      'Pemeriksaan kesesuaian jenis, jumlah, dan ukuran Media Pembawa (visual)',
      'Pemeriksaan kesehatan secara fisik saja (tidak busuk, tidak rusak)',
      'Pembebasan: {PEMBEBASAN} (tanpa pengasingan)'
    ]
  }
};

const PERSYARATAN = {
  impor: [
    'Media Pembawa dilaporkan dan diserahkan kepada Pejabat Karantina Ikan di Tempat Pemasukan yang ditetapkan',
    'Media Pembawa dimasukkan melalui Tempat Pemasukan yang ditetapkan',
    'Ikan dan Produk Ikan: Sertifikat Kesehatan dari otoritas berwenang negara asal (cetak atau elektronik sesuai kesepakatan)',
    'Media Pembawa Lain: Surat Keterangan Media Pembawa Lain',
    'Dokumen lain bila dipersyaratkan: Keamanan & Mutu Pangan/Pakan, PRG, SDG, agensia hayati, jenis asing invasif, Ikan dilindungi, pemberitahuan awal (prior notice)',
    'Transit: Sertifikat Kesehatan Ikan atau surat keterangan transit'
  ],
  antar: [
    'Media Pembawa dilaporkan dan diserahkan kepada Pejabat Karantina Ikan di Tempat Pengeluaran yang ditetapkan',
    'Media Pembawa dikeluarkan melalui Tempat Pengeluaran yang ditetapkan',
    'Ikan dan Produk Ikan: Sertifikat Kesehatan Ikan dari Area asal',
    'Media Pembawa Lain: Surat Keterangan Media Pembawa Lain',
    'Dokumen lain bila dipersyaratkan: Keamanan & Mutu Pangan/Pakan, PRG, SDG, agensia hayati, jenis asing invasif, Ikan dilindungi',
    'Transit: surat keterangan transit'
  ]
};

const KEWAJIBAN_TAMBAHAN = {
  impor: [
    'Penerapan sistem biosekuriti, sanitasi, dan ketertelusuran (traceability)',
    'Registrasi eksportir di negara asal',
    'Surat keterangan lembaga berkompeten: negara asal memiliki program manajemen penyakit, dan Media Pembawa berasal dari zona bebas HPIK dalam 2 tahun terakhir (hasil surveilans)',
    'Larangan diturunkan di negara transit (Surat Muat Udara / Bill of Lading)',
    'Sertifikat SPF/SPR untuk induk, calon induk, atau benih hasil budidaya',
    'Hasil analisis risiko importasi, jika Media Pembawa menjadi objek analisis risiko importasi'
  ],
  antar: [
    'Penerapan sistem biosekuriti',
    'Ketertelusuran (traceability)'
  ]
};

/* ---------- BAB III.C: KONDISI KHUSUS ---------- */
const KONDISI_KHUSUS = [
  '<b>Penahanan:</b> dokumen belum lengkap; pemenuhan paling lama 3 hari kerja; Media Pembawa disegel.',
  '<b>Penolakan:</b> persyaratan tidak terpenuhi; dokumen tidak sah atau jenis/jumlah tidak sesuai; tertular HPIK Golongan I; busuk atau rusak; tidak memenuhi keamanan/mutu.',
  '<b>Perlakuan:</b> jika ditemukan HPIK Golongan II (vaksinasi, desinfeksi, antibiotik, obat ikan, vitamin, atau imbuhan pakan).',
  '<b>Pemusnahan:</b> busuk/rusak; tertular HPIK; tidak dapat disucihamakan; tidak dibawa keluar dalam batas waktu. Untuk jenis dilindungi, koordinasi dengan instansi konservasi.'
];

/* ---------- BAB IV: KEPATUHAN PELAKU USAHA ---------- */
const KEPATUHAN = {
  patuh:  { label: 'Pelaku usaha patuh', persen: 10 },
  kurang: { label: 'Pelaku usaha kurang patuh', persen: 30 },
  tidak:  { label: 'Pelaku usaha tidak patuh', persen: 100 },
  belum:  { label: 'Belum ada rekaman kepatuhan', persen: null }
};