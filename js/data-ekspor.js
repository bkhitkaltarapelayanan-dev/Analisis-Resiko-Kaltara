/* =====================================================
 * data-ekspor.js - V2 Terpadu
 * - Tabel 3 Kepdep 2/2024 : hitungIndikatorMediaEkspor
 * - Perba 14/2024 Ps.259-265 : PERBA14_EKSPOR
 * - Persyaratan negara tujuan : DATA_EKSPOR_NEGARA
 * Format negara: kode, nama, otoritasTujuan, catatanUmum,
 * dokumenIndonesia, peruntukan{ konsumsi, hidup, non_konsumsi },
 * aturanKhususKomoditas[]
 * ===================================================== */

function hitungIndikatorMediaEkspor(grup, rentan) {
  var PETA = {
    IKAN_HIDUP: { rentan: 'TINGGI', tidakRentan: 'SEDANG' },
    PRODUK_UTUH: { rentan: 'TINGGI', tidakRentan: 'SEDANG' },
    PRODUK_ORGAN_HILANG: { rentan: 'SEDANG', tidakRentan: 'RENDAH' },
    PRODUK_OLAHAN: { rentan: 'RENDAH', tidakRentan: 'RENDAH' },
    PAKAN_ALAMI: { rentan: 'TINGGI', tidakRentan: 'RENDAH' },
    PAKAN_BUATAN: { rentan: 'RENDAH', tidakRentan: 'RENDAH' },
    BAHAN_PAKAN_BASAH: { rentan: 'TINGGI', tidakRentan: 'RENDAH' },
    BAHAN_PAKAN_KERING: { rentan: 'RENDAH', tidakRentan: 'RENDAH' },
    MP_LAIN_BELUM: { rentan: 'TINGGI', tidakRentan: 'TINGGI' },
    MP_LAIN_SUDAH: { rentan: 'SEDANG', tidakRentan: 'SEDANG' },
    MP_LAIN_NONPATOGEN: { rentan: 'RENDAH', tidakRentan: 'RENDAH' },
    BENTUK_LAIN: { rentan: 'RENDAH', tidakRentan: 'RENDAH' }
  };
  var JELAS = {
    IKAN_HIDUP: 'Ikan hidup seluruh stadia dapat membawa HPIK hidup.',
    PRODUK_UTUH: 'Produk segar/beku utuh atau masih ada organ target HPIK.',
    PRODUK_ORGAN_HILANG: 'Organ target HPIK sudah dihilangkan, daya bawa menurun.',
    PRODUK_OLAHAN: 'Pemasakan/pengalengan/pengeringan umumnya menonaktifkan HPIK.',
    PAKAN_ALAMI: 'Pakan alami hidup/segar/beku dapat menjadi vektor bila rentan.',
    PAKAN_BUATAN: 'Pakan kemasan kering/pellet melalui pemanasan, risiko minimal.',
    BAHAN_PAKAN_BASAH: 'Bahan pakan mentah/basah/pasta belum perlakuan panas.',
    BAHAN_PAKAN_KERING: 'Bahan kering/ekstrak bubuk/kedap udara risiko minimal.',
    MP_LAIN_BELUM: 'Bahan patogenik/biologik belum teregister, belum terkaji.',
    MP_LAIN_SUDAH: 'Bahan sudah teregister, risiko terkendali sebagian.',
    MP_LAIN_NONPATOGEN: 'Selain bahan patogenik dan biologik.',
    BENTUK_LAIN: 'Bentuk lain kering/kedap udara/cair/bubuk.'
  };
  var namaGrup = grup;
  try { if (typeof GROUPS !== 'undefined' && GROUPS[grup]) namaGrup = GROUPS[grup]; } catch (e) {}
  if (!PETA[grup]) {
    return { tingkat: 'SEDANG', dasar: 'Tabel 3 Kepdep 2/2024 - Kelompok "' + grup + '" tidak dikenali. Prinsip kehati-hatian: SEDANG.' };
  }
  var tingkat = rentan ? PETA[grup].rentan : PETA[grup].tidakRentan;
  return { tingkat: tingkat, dasar: 'Tabel 3 Kepdep 2/2024 - ' + namaGrup + '; ' + (rentan ? 'Inang Rentan' : 'Non Inang Rentan') + ' -> ' + tingkat + '. ' + (JELAS[grup] || '') };
}

const PERBA14_EKSPOR = {
  tahapAwalWajib: [
    '<b>Ps.259 - Tahapan pengeluaran:</b> pelaporan & penyerahan di Tempat Pengeluaran yang ditetapkan, pemeriksaan administratif, fisik/kesesuaian, kesehatan, lalu keputusan akhir.',
    '<b>Ps.260 - Administratif & kesesuaian dokumen:</b> kelengkapan, kebenaran, keabsahan; kesesuaian jenis/jumlah/ukuran; keutuhan kemasan & label; Health Certificate draft, prior notice, import permit bila dipersyaratkan; dokumen mutu-keamanan, PRG, SDG, dilindungi bila relevan.',
    '<b>Ps.261 - Fisik kemasan berbasis kepatuhan (jo. Bab IV Kepdep 2/2024):</b> patuh 10%, kurang patuh 30%, tidak patuh 100%. Belum ada rekaman = 100% (prinsip kehati-hatian).',
    '<b>Ps.262 - Kesesuaian:</b> cek visual jenis/jumlah/ukuran, segel & label vs dokumen. Tidak sesuai -> henti ke penahanan/penolakan.'
  ],
  susunPemeriksaanKesehatan: function (tingkatRisiko, asalIKI, grup, adaSyaratUjiTujuan) {
    var out = [];
    var tingkat = String(tingkatRisiko || 'SEDANG').toUpperCase();
    var g = String(grup || '');
    var isProduk = (g === 'PRODUK_UTUH' || g === 'PRODUK_ORGAN_HILANG' || g === 'PRODUK_OLAHAN' || g.indexOf('PAKAN') === 0 || g.indexOf('BAHAN_PAKAN') === 0);
    if (asalIKI) {
      out.push('<b>Ps.265 - Jalur IKI biosekuriti tersertifikasi:</b> verifikasi sertifikat/status IKI, biosekuriti, sanitasi, traceability, dan hasil surveilans HPIK berkala sebagai pengganti uji tiap pengiriman.');
      out.push('Verifikasi dokumen surveilans: program manajemen penyakit, zona bebas HPIK 2 tahun terakhir, hasil uji terakhir, catatan mortalitas.');
      out.push('Pemeriksaan klinis/visual singkat + verifikasi kemasan/segel. Contoh uji hanya bila ada gejala, ketidaksesuaian, atau verifikasi acak.');
      if (tingkat === 'TINGGI') out.push('Indikator TINGGI: tetap ambil contoh uji lab HPIK berkala/acak walau dari IKI (kehati-hatian).');
      if (isProduk) out.push('Produk/pakan: verifikasi keamanan-mutu (organoleptik, suhu, kemasan).');
      if (adaSyaratUjiTujuan) out.push('<b>Uji syarat negara tujuan (tambahan wajib):</b> tetap uji parameter negara tujuan (histamin, mikroba, residu, penyakit tertentu) walau dari IKI.');
      return out;
    }
    if (tingkat === 'TINGGI') {
      out.push('<b>Ps.263 - Risiko TINGGI (penuh):</b> klinis lengkap (tingkah laku, morfologi, organ target HPIK) + ambil contoh uji lab HPIK wajib.');
      out.push('Media disegel & diasingkan di IKI/tempat ditetapkan menunggu hasil uji.');
      if (isProduk) out.push('Uji keamanan-mutu pangan/pakan laboratoris (mikrobiologi, histamin scombroid, residu bila syarat).');
    } else if (tingkat === 'SEDANG') {
      out.push('<b>Ps.263 - Risiko SEDANG (parsial):</b> fisik, klinis, visual; lab HPIK dan/atau mutu bila dipandang perlu Pejabat.');
      out.push('Ambil contoh hanya bila ada gejala, ketidaksesuaian, riwayat penyakit, atau diminta negara tujuan.');
    } else {
      out.push('<b>Ps.263 - Risiko RENDAH (minimal):</b> fisik/organoleptik - tidak busuk/rusak, suhu & kemasan baik - tanpa pengasingan & tanpa lab rutin.');
      out.push('Lab hanya bila ada indikasi busuk/rusak atau syarat negara tujuan.');
    }
    if (adaSyaratUjiTujuan) out.push('<b>Uji syarat negara tujuan (tambahan wajib):</b> parameter pada form diambil contoh & diuji di lab diakui. Hasil jadi lampiran Health Certificate.');
    return out;
  },
  keputusanAkhir: [
    '<b>Pembebasan (Pelepasan) - Ps.264:</b> bila memenuhi syarat administratif, fisik, kesehatan & negara tujuan. Diterbitkan <b>Health Certificate</b>.',
    '<b>Perlakuan - Ps.264:</b> bila masih bisa disucihamakan (HPIK Gol.II terobati, kemas ulang, desinfeksi, perbaiki dokumen). Ditunda sampai memenuhi syarat.',
    '<b>Penolakan - Ps.264:</b> bila syarat tak terpenuhi, dokumen tidak sah, jenis/jumlah tak sesuai, HPIK Gol.I, busuk/rusak, atau gagal mutu/syarat tujuan. Dilarang muat/keluar.'
  ]
};

/* ---- Template dokumen & peruntukan ---- */
const DOK_ID_EKSPOR_STANDAR = [
  'Laporan & penyerahan Media Pembawa di Tempat Pengeluaran yang ditetapkan (Perba 14/2024 Ps.259).',
  'Sertifikat Kesehatan (Health Certificate) ekspor + hasil uji lab bila dipersyaratkan.',
  'Dokumen pendukung: invoice, packing list, Bill of Lading/AWB, Import Permit negara tujuan bila ada.',
  'Dokumen mutu-keamanan, PRG, SDG, jenis dilindungi/CITES bila relevan.'
];

function buatPeruntukan(ujiKonsumsi, ujiHidup, ujiNon, tambahKonsumsi, tambahHidup, tambahNon) {
  tambahKonsumsi = tambahKonsumsi || []; tambahHidup = tambahHidup || []; tambahNon = tambahNon || [];
  return {
    konsumsi: {
      label: 'Konsumsi manusia (pangan)',
      pengujianDefault: ujiKonsumsi,
      persyaratan: [
        { aspek: 'Health Certificate Indonesia', rincian: 'Diterbitkan setelah administratif, fisik kemasan 10%/30%/100% sesuai kepatuhan, dan kesehatan memenuhi syarat (Ps.259-264).' },
        { aspek: 'Kesesuaian kemasan, label & rantai dingin', rincian: 'Jenis/jumlah/ukuran sesuai dokumen; kemasan utuh & label jelas; beku <= -18C / dingin 0-4C terjaga.' }
      ].concat(tambahKonsumsi)
    },
    hidup: {
      label: 'Ikan hidup / benih / hias',
      pengujianDefault: ujiHidup,
      persyaratan: [
        { aspek: 'Health Certificate ikan hidup', rincian: 'Klinis-visual; bebas gejala HPIK; sesuai Import Permit negara tujuan.' },
        { aspek: 'Kemasan & media transport hidup', rincian: 'Oksigen, kepadatan, kualitas air memenuhi syarat; label live fish.' }
      ].concat(tambahHidup)
    },
    non_konsumsi: {
      label: 'Non konsumsi (pakan, tepung, umpan, teknis)',
      pengujianDefault: ujiNon,
      persyaratan: [
        { aspek: 'Sertifikat sanitasi / HC non-pangan', rincian: 'Bebas kontaminasi & patogen sesuai peruntukan; sesuai IP negara tujuan.' },
        { aspek: 'Pelabelan non-pangan', rincian: 'Label tegas bukan untuk konsumsi manusia bila pakan/umpan/teknis.' }
      ].concat(tambahNon)
    }
  };
}

const DATA_EKSPOR_NEGARA = {
  US: {
    kode: 'US', nama: 'Amerika Serikat (USA)',
    otoritasTujuan: 'FDA, NOAA Fisheries (SIMP), USFWS, USDA APHIS, CBP',
    catatanUmum: 'Umum AS: IFTP permit (SIMP), FDA FFR + U.S. Agent, Prior Notice tiap kiriman, HACCP pemasok, pelabelan FDA. Verifikasi ke FDA, NOAA, USFWS & importir.',
    dokumenIndonesia: DOK_ID_EKSPOR_STANDAR,
    peruntukan: buatPeruntukan(
      'Organoleptik + suhu; mikrobiologi; histamin <50 ppm untuk scombroid; sesuai IP/buyer.',
      'Klinis + verifikasi spesies; uji HPIK sesuai Import Permit USDA APHIS/USFWS.',
      'Mikrobiologi pakan; bebas Salmonella; sesuai IP.',
      [
        { aspek: 'FDA: FFR + U.S. Agent + Prior Notice', rincian: 'Fasilitas terdaftar FDA; importir kirim Prior Notice tiap kiriman; tanpa PN kargo ditahan.' },
        { aspek: 'HACCP Seafood 21 CFR 123 + FSVP', rincian: 'Pemasok wajib HACCP; importir AS wajib verifikasi pemasok (FSVP).' }
      ],
      [{ aspek: 'USFWS: pelabuhan ditetapkan + FWS 3-177', rincian: 'Masuk via pelabuhan USFWS; FWS Form 3-177; bukan injurious wildlife (Lacey Act).' }],
      [{ aspek: 'FDA/CBP: komposisi & bahan', rincian: 'Komposisi jelas; bebas bahan dilarang; sesuai regulasi pakan AS.' }]
    ),
    aturanKhususKomoditas: [
      { id: 'US-SHRIMP-609', aspek: 'Section 609 TED + Form DS-2031 (Udang)', rincian: 'Udang liar wajib TED tersertifikasi. Tiap kiriman wajib Form DS-2031 ditandatangani eksportir & disahkan pejabat. Budidaya bebas TED tapi wajib deklarasi budidaya. Tanpa DS-2031 sah = detention.', kataKunci: ['shrimp','udang','windu','vaname','vannamei','monodon','merguiensis','indicus','ensis','affinis','penaeus','litopenaeus','metapenaeus','ebi','rebon','papai','nobashi'], awalanHS: ['0306.17','0306.36','0306.95','0306.99','1605.21','1605.29'], hanyaPeruntukan: ['konsumsi'] },
      { id: 'US-NOAA-SIMP', aspek: 'NOAA SIMP - Ketertelusuran IUU', rincian: 'Wajib lapor kapal/area/tanggal/pendaratan/rantai kustodi. Spesies prioritas: tuna, todak, udang, kakap, kerapu, kepiting, lobster, dll. Importir wajib IFTP & input ACE/ITDS.', kataKunci: ['tuna','tongkol','cakalang','skipjack','yellowfin','bigeye','albacore','thunnus','katsuwonus','euthynnus','shrimp','udang','snapper','kakap','grouper','kerapu','sunu','crab','kepiting','rajungan','lobster','swordfish','mahi','cod','barramundi'], awalanHS: ['0302','0303','0304','0306','1604'], hanyaPeruntukan: ['konsumsi'] },
      { id: 'US-HISTAMINE', aspek: 'FDA Histamine + HACCP 21 CFR 123 (Scombroid)', rincian: 'Tuna, cakalang, tongkol, tenggiri, kembung, sarden, mahi: kontrol waktu-suhu, HACCP, histamin <50 ppm, sampling per lot.', kataKunci: ['tuna','tongkol','cakalang','tenggiri','kembung','layang','lemuru','sarden','sardine','mackerel','mahi','histamine','scomberomorus','thunnus','katsuwonus','euthynnus','sardinella','rastrelliger','decapterus'], awalanHS: ['0302.31','0302.32','0302.33','0302.34','0302.35','0302.36','0302.39','0303.41','0303.42','0303.43','0303.44','0303.45','0303.46','0303.49','0302.43','0302.44','0302.49','0303.53','0303.59','0304'], hanyaPeruntukan: ['konsumsi'], parameterUji: 'Kadar Histamin (Scombrotoxin)' },
      { id: 'US-LACF', aspek: 'FDA LACF/AF Kaleng 21 CFR 113/114 (FCE-SID)', rincian: 'Tuna/sarden kaleng wajib pabrik FCE + tiap produk-proses SID + proses termal tervalidasi + kode retort. Tanpa FCE-SID = DWPE (tahan otomatis).', kataKunci: ['canned','kaleng','tuna','sarden','sardine','mackerel','lacf','fce','sid','retort','pouch','aseptic'], awalanHS: ['1604.13','1604.14','1604.15','1604.19','1604.20'], hanyaPeruntukan: ['konsumsi'] },
      { id: 'US-APHIS-LIVE', aspek: 'USFWS + APHIS - Ikan Hidup/Benih/Hias', rincian: 'Via pelabuhan USFWS, FWS 3-177, cek spesies bukan injurious wildlife + Health Certificate. Sebagian spesies perlu izin negara bagian.', kataKunci: ['live','hidup','benih','induk','juvenil','larva','fry','fingerling','seed','broodstock','ornamental','hias','cupang','betta','koi','mas','koki','lele','nila','patin','kerapu','lobster','crab','kepiting','rajungan','galah'], awalanHS: ['0301','0306.31','0306.32','0306.33','0306.36','0307.71','0307.81'], hanyaPeruntukan: ['hidup'], parameterUji: 'Uji lab bebas HPIK sesuai Import Permit USDA APHIS' },
      { id: 'US-SNAKEHEAD-BAN', aspek: 'LARANGAN - Snakehead/Gabus (Lacey Act)', rincian: 'DILARANG MASUK AS. Channidae (Channa spp., Parachanna spp. - gabus, toman, haruan) = injurious wildlife. Impor hidup/telur tanpa izin federal = sita + denda/pidana.', kataKunci: ['snakehead','gabus','channa','toman','haruan','parachanna','betutu'], awalanHS: ['0301','0302.89','0303.89'], hanyaPeruntukan: ['hidup'] }
    ]
  },
  EU: {
    kode: 'EU', nama: 'Uni Eropa (EU)',
    otoritasTujuan: 'DG-SANTE, otoritas negara anggota, TRACES-NT',
    catatanUmum: 'Hanya dari establishment approved + TRACES + HC model EU. Awasi kontaminan & IUU.',
    dokumenIndonesia: DOK_ID_EKSPOR_STANDAR,
    peruntukan: buatPeruntukan(
      'Mikrobiologi EU Reg 2073/2005; histamin; kontaminan logam/PAH; CoA.',
      'Klinis + HC hewan hidup model EU; TRACES.',
      'Sesuai regulasi ABP/pakan EU.',
      [
        { aspek: 'Establishment approved + TRACES-NT', rincian: 'UPI/kapal/gudang harus approved EU; tiap kiriman didaftar TRACES-NT sebelum tiba.' },
        { aspek: 'Health Certificate model EU', rincian: 'Gunakan model terbaru; nomor approval tercantum.' }
      ], [], []
    ),
    aturanKhususKomoditas: [
      { id: 'EU-HEALTH-TRACES', aspek: 'EU HC + Approved + TRACES', rincian: 'Produk konsumsi wajib HC model EU dari unit approved & terdaftar TRACES-NT.', kataKunci: ['fillet','frozen','beku','fresh','segar','tuna','shrimp','udang','crab','kepiting','rajungan','squid','cumi','octopus','gurita','surimi','canned','kaleng','konsumsi'], awalanHS: ['0302','0303','0304','0305','0306','0307','1604','1605'], hanyaPeruntukan: ['konsumsi'] },
      { id: 'EU-IUU-CATCH', aspek: 'EU IUU - Catch Certificate', rincian: 'Tangkapan liar wajib Catch Certificate tervalidasi negara bendera: kapal, area FAO, tanggal, berat. Tanpa CC = tolak.', kataKunci: ['tuna','tongkol','cakalang','snapper','kakap','grouper','kerapu','tenggiri','kembung','layang','wild','tangkap','liar','vessel','kapal'], awalanHS: ['0302','0303','0304'], hanyaPeruntukan: ['konsumsi'] }
    ]
  },
  JP: {
    kode: 'JP', nama: 'Jepang',
    otoritasTujuan: 'MHLW (Food Sanitation), MAFF/Animal Quarantine',
    catatanUmum: 'Positive List MRL. Import Notification ke MHLW. Pelanggaran = Inspection Order (uji 100%).',
    dokumenIndonesia: DOK_ID_EKSPOR_STANDAR,
    peruntukan: buatPeruntukan(
      'Residu antibiotik, histamin, Vibrio; pre-shipment lab terakreditasi.',
      'Klinis + karantina hewan MAFF sesuai IP.',
      'Sesuai regulasi pakan Jepang.',
      [{ aspek: 'Positive List & Import Notification', rincian: 'Penuhi MRL; importir ajukan Import Notification; siapkan CoA pre-shipment.' }], [], []
    ),
    aturanKhususKomoditas: [
      { id: 'JP-FOOD-MRL', aspek: 'Japan Food Sanitation - Positive List', rincian: 'Udang/tuna/budidaya diawasi residu (nitrofuran, kloramfenikol), histamin, mikroba. Gunakan bahan bersertifikat & uji pre-shipment.', kataKunci: ['shrimp','udang','vaname','vannamei','windu','monodon','tuna','fillet','beku','frozen','konsumsi','residue','residu'], awalanHS: ['0304','0306.17','0306.36','1604','1605'], hanyaPeruntukan: ['konsumsi'] }
    ]
  },
  CN: {
    kode: 'CN', nama: 'China (Tiongkok)',
    otoritasTujuan: 'GACC (CIFER, CIQ), MARA',
    catatanUmum: 'Registrasi CIFER + HC + label GB wajib. Tanpa CIFER valid = tolak/return/destroy.',
    dokumenIndonesia: DOK_ID_EKSPOR_STANDAR,
    peruntukan: buatPeruntukan(
      'Mikrobiologi, histamin, kontaminan sesuai GB; inspeksi CIQ tiap kiriman.',
      'Klinis + protokol GACC hewan hidup.',
      'Sesuai regulasi pakan GACC.',
      [{ aspek: 'GACC CIFER + label GB', rincian: 'Unit wajib teregistrasi CIFER; nomor registrasi di kemasan & HC; label sesuai standar GB.' }], [], []
    ),
    aturanKhususKomoditas: [
      { id: 'CN-GACC-CIFER', aspek: 'GACC CIFER + HC', rincian: 'Pengolah/pengepak wajib CIFER-GACC; nomor di kemasan & HC; inspeksi CIQ di pelabuhan masuk.', kataKunci: ['frozen','beku','fresh','segar','shrimp','udang','crab','kepiting','fish','ikan','fillet','konsumsi'], awalanHS: ['0302','0303','0304','0306','0307','1604','1605'], hanyaPeruntukan: ['konsumsi'] }
    ]
  },
  AU: {
    kode: 'AU', nama: 'Australia',
    otoritasTujuan: 'DAFF (Biosecurity), BICON',
    catatanUmum: 'Ketat WSSV/YHV udang. Udang konsumsi wajib cooked atau head-off/deveined + bebas patogen. Hias wajib BICON permit + karantina.',
    dokumenIndonesia: DOK_ID_EKSPOR_STANDAR,
    peruntukan: buatPeruntukan(
      'Bebas WSSV/YHV (udang); mikrobiologi; verifikasi masak/head-off.',
      'Bebas Megalocytivirus/Iridovirus, SVCV (Cyprinidae); BICON permit.',
      'Sesuai BICON pakan.',
      [{ aspek: 'BICON - Udang konsumsi', rincian: 'Beku mentah wajib kepala dipotong & kupas hingga ruas ekor + deklarasi bebas WSSV/YHV; olahan/matang verifikasi suhu inti.' }],
      [{ aspek: 'BICON Live Ornamental', rincian: 'Dari fasilitas teregistrasi; IP BICON sebelum berangkat; karantina di stasiun terakreditasi.' }],
      []
    ),
    aturanKhususKomoditas: [
      { id: 'AU-BICON-SHRIMP', aspek: 'DAFF BICON - Udang Konsumsi', rincian: 'Head-off + deveined/peel + bebas WSSV/YHV, atau cooked sesuai standar.', kataKunci: ['shrimp','udang','vaname','windu','monodon','vannamei','penaeus','litopenaeus'], awalanHS: ['0306.17','1605.21','1605.29'], hanyaPeruntukan: ['konsumsi'] },
      { id: 'AU-ORNAMENTAL', aspek: 'BICON Live Ornamental Fish', rincian: 'Fasilitas teregistrasi; bebas Megalocytivirus & SVCV; IP BICON + karantina.', kataKunci: ['live','hidup','hias','ornamental','betta','cupang','guppy','koi','cyprinidae','cichlid'], awalanHS: ['0301'], hanyaPeruntukan: ['hidup'] }
    ]
  },
  SG: {
    kode: 'SG', nama: 'Singapura',
    otoritasTujuan: 'SFA, NParks/AVS (hewan hidup)',
    catatanUmum: 'Importir wajib izin SFA. Penuhi residu, logam berat, mikroba SFA + HC Indonesia.',
    dokumenIndonesia: DOK_ID_EKSPOR_STANDAR,
    peruntukan: buatPeruntukan('Mikrobiologi/logam/residu SFA; bebas formalin.', 'Klinis + AVS sesuai IP.', 'Sesuai regulasi pakan SFA.',
      [{ aspek: 'SFA Import Requirement', rincian: 'HC Karantina + penuhi batas SFA; kemasan & label jelas.' }], [], []),
    aturanKhususKomoditas: [
      { id: 'SG-SFA-FISH', aspek: 'SFA Fishery Products', rincian: 'Segar/beku/hidup wajib HC, bebas pengawet berbahaya, penuhi mikroba/logam SFA.', kataKunci: ['fish','ikan','udang','kepiting','crab','lobster','cumi','squid','kerang','shellfish','konsumsi','hidup','segar','beku'], awalanHS: ['0301','0302','0303','0304','0306','0307'] }
    ]
  },
  MY: {
    kode: 'MY', nama: 'Malaysia',
    otoritasTujuan: 'MAQIS, DOF Malaysia, KKM',
    catatanUmum: 'Wajib e-Permit MAQIS + HC. Ikan hidup/benih wajib izin khusus.',
    dokumenIndonesia: DOK_ID_EKSPOR_STANDAR,
    peruntukan: buatPeruntukan('Mikrobiologi & residu KKM.', 'Klinis + permit MAQIS/DOF.', 'Sesuai regulasi pakan.',
      [{ aspek: 'e-Permit MAQIS + Sijil Kesihatan', rincian: 'Permit sah sebelum tiba + HC Indonesia tiap konsinyasi.' }], [], []),
    aturanKhususKomoditas: [
      { id: 'MY-MAQIS-HC', aspek: 'Kemasukan Hasil Perikanan MAQIS', rincian: 'Wajib permit import MAQIS + Sijil Kesihatan Ikan.', kataKunci: ['ikan','udang','kepiting','segar','beku','hidup','konsumsi','benih'], awalanHS: ['0301','0302','0303','0304','0306','0307'] }
    ]
  },
  KR: {
    kode: 'KR', nama: 'Korea Selatan',
    otoritasTujuan: 'MOF/NFQS, MFDS',
    catatanUmum: 'Unit wajib terdaftar NFQS. Ketat parasit, mikroba, residu. Uji acak di Busan/Incheon.',
    dokumenIndonesia: DOK_ID_EKSPOR_STANDAR,
    peruntukan: buatPeruntukan('Parasit, mikroba, residu MFDS/NFQS.', 'Klinis + sesuai IP.', 'Sesuai regulasi pakan.',
      [{ aspek: 'Registrasi NFQS + HC', rincian: 'Pabrik tercatat di NFQS Korea; HC tiap kiriman.' }], [], []),
    aturanKhususKomoditas: [
      { id: 'KR-NFQS-REG', aspek: 'NFQS Facility + HC', rincian: 'Eksportir dari fasilitas approved NFQS; uji acak di pelabuhan.', kataKunci: ['fillet','beku','frozen','segar','fish','ikan','udang','shrimp','gurita','octopus','cumi','squid'], awalanHS: ['0302','0303','0304','0306','0307'], hanyaPeruntukan: ['konsumsi'] }
    ]
  },
  VN: {
    kode: 'VN', nama: 'Vietnam',
    otoritasTujuan: 'MARD/DAH, NAFIQAD',
    catatanUmum: 'Eksportir wajib terdaftar di MARD/DAH Vietnam.',
    dokumenIndonesia: DOK_ID_EKSPOR_STANDAR,
    peruntukan: buatPeruntukan('Mikrobiologi & residu NAFIQAD.', 'Klinis + DAH.', 'Sesuai DAH; fishmeal jelas.',
      [{ aspek: 'Registrasi DAH + HC', rincian: 'UPI terdaftar MARD/DAH; HC tiap kiriman.' }], [], []),
    aturanKhususKomoditas: [
      { id: 'VN-DAH-HC', aspek: 'Sertifikasi DAH Vietnam', rincian: 'HC + UPI terdaftar; fishmeal/pakan sertifikat tambahan bila diminta.', kataKunci: ['ikan','udang','tepung','fishmeal','pakan','segar','beku'], awalanHS: ['0302','0303','0304','0306','2301'] }
    ]
  },
  TH: {
    kode: 'TH', nama: 'Thailand',
    otoritasTujuan: 'DOF Thailand, FDA Thailand',
    catatanUmum: 'Perlu DOF Import Permit + HC. Awasi penyakit krustasea & air tawar.',
    dokumenIndonesia: DOK_ID_EKSPOR_STANDAR,
    peruntukan: buatPeruntukan('Mikrobiologi & residu Thai FDA.', 'Klinis + bebas penyakit DOF.', 'Sesuai regulasi pakan.',
      [{ aspek: 'DOF Import Permit + HC', rincian: 'Hidup/benih/segar/beku penuhi bebas penyakit DOF + HC.' }], [], []),
    aturanKhususKomoditas: [
      { id: 'TH-DOF-IMPORT', aspek: 'Thailand DOF HC', rincian: 'Bebas penyakit menular DOF + Sertifikat Pelepasan Karantina.', kataKunci: ['live','hidup','benih','udang','ikan','segar','beku'], awalanHS: ['0301','0302','0303','0306'] }
    ]
  },
  SA: {
    kode: 'SA', nama: 'Arab Saudi (KSA)',
    otoritasTujuan: 'SFDA',
    catatanUmum: 'Fasilitas wajib approved SFDA; patuhi residu & halal olahan; beku <-18C terpantau.',
    dokumenIndonesia: DOK_ID_EKSPOR_STANDAR,
    peruntukan: buatPeruntukan('Mikrobiologi, residu, halal (olahan) SFDA.', 'Klinis + sesuai IP.', 'Sesuai SFDA.',
      [{ aspek: 'SFDA Approval + HC', rincian: 'Pabrik terdaftar SFDA; tanggal produksi/kedaluwarsa jelas; suhu terpantau.' }], [], []),
    aturanKhususKomoditas: [
      { id: 'SA-SFDA-APPROVAL', aspek: 'SFDA Approval + HC', rincian: 'Approved SFDA; kemasan & suhu sesuai; HC tiap kiriman.', kataKunci: ['ikan','fish','udang','shrimp','tuna','beku','fillet','canned','kaleng'], awalanHS: ['0303','0304','0306','1604','1605'], hanyaPeruntukan: ['konsumsi'] }
    ]
  },
  LAIN: {
    kode: 'LAIN', nama: 'Negara Lain / Belum terdaftar (Protokol Standar)',
    otoritasTujuan: 'Otoritas kompeten negara tujuan sesuai Import Permit (IP)',
    catatanUmum: 'Gunakan HC standar Indonesia + verifikasi langsung ke Import Permit / buyer. Isi parameter uji tambahan pada form bila diminta.',
    dokumenIndonesia: DOK_ID_EKSPOR_STANDAR,
    peruntukan: buatPeruntukan(
      'Organoleptik, suhu, mikrobiologi dasar; tambahan sesuai IP/buyer.',
      'Klinis-visual; uji HPIK bila diminta IP.',
      'Mikrobiologi dasar pakan; tambahan sesuai IP.',
      [], [], []
    ),
    aturanKhususKomoditas: [
      { id: 'GEN-HC-EXPORT', aspek: 'Sertifikat Kesehatan Standar Ekspor', rincian: 'Administratif + fisik kemasan 10%/30%/100% + uji kesehatan/mutu bebas HPIK Gol.I & II. Tambah parameter uji bila IP mensyaratkan.', kataKunci: [], awalanHS: [] }
    ]
  }
};