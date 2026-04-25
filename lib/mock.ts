// ==================== TYPES ====================

export type Tema =
  | "Lingkungan & Alam"
  | "Pendidikan"
  | "Kesehatan"
  | "Infrastruktur"
  | "Sosial & Gotong Royong"
  | "Ekonomi"
  | "Keamanan"
  | "Budaya & Spiritual"
  | "Keluarga & Anak"
  | "Lainnya";

export type KekuatanEmosi = "Lembut" | "Sedang" | "Kuat";

export type Daun = {
  id: string;
  teks: string;
  tema: Tema;
  emoji: string;
  kekuatan_emosi: KekuatanEmosi;
  posisi_index: number;
};

export type ManifestoTema = {
  nama: Tema;
  emoji: string;
  jumlah_suara: number;
  intisari: string;
  aksi: string[];
};

export type Manifesto = {
  judul: string;
  subjudul: string;
  pembuka: string;
  tema_utama: ManifestoTema[];
  tema_minor: string;
  penutup: string;
  tanda: string;
};

// ==================== THEMES ====================

export const THEMES: Record<Tema, { emoji: string; warna: string; warnaTeks: string }> = {
  "Lingkungan & Alam":      { emoji: "🌱", warna: "#4a5a36", warnaTeks: "#2c3720" },
  "Pendidikan":             { emoji: "📚", warna: "#3a4a5e", warnaTeks: "#1d2738" },
  "Kesehatan":              { emoji: "❤️", warna: "#a04a4a", warnaTeks: "#582525" },
  "Infrastruktur":          { emoji: "🏗️", warna: "#7a5a3c", warnaTeks: "#3f2f1f" },
  "Sosial & Gotong Royong": { emoji: "🤝", warna: "#c8932a", warnaTeks: "#6b4d10" },
  "Ekonomi":                { emoji: "💼", warna: "#5a6f3e", warnaTeks: "#34421f" },
  "Keamanan":               { emoji: "🛡️", warna: "#2c3a55", warnaTeks: "#161e2c" },
  "Budaya & Spiritual":     { emoji: "🎭", warna: "#b8412c", warnaTeks: "#7d2a1a" },
  "Keluarga & Anak":        { emoji: "👨‍👩‍👧", warna: "#c2745a", warnaTeks: "#6e3b29" },
  "Lainnya":                { emoji: "✨", warna: "#6c6a63", warnaTeks: "#3b3d44" },
};

export const SIZE_BY_EMOSI: Record<KekuatanEmosi, number> = {
  Lembut: 28,
  Sedang: 36,
  Kuat: 44,
};

// ==================== CLASSIFIER ====================

const KEYWORDS: Array<[Tema, RegExp, string[]]> = [
  ["Lingkungan & Alam", /sampah|sungai|pohon|hijau|polusi|banjir|alam|udara|tanaman|kebun|sawah|laut|daur ulang|lingkungan/i, ["🌳","🌊","♻️","🌿","🍃"]],
  ["Pendidikan",        /sekolah|belajar|guru|baca|buku|kuliah|pendidikan|murid|siswa|paud|sd|smp|sma|literasi/i, ["📚","✏️","🎓","🏫"]],
  ["Kesehatan",         /sakit|sehat|posyandu|gizi|olahraga|imunisasi|dokter|puskesmas|bugar|stunting|imun/i, ["❤️","💊","🏥","🩺"]],
  ["Infrastruktur",     /jalan|lampu|drainase|trotoar|jembatan|saluran|fasilitas|gedung|got|aspal|berlubang/i, ["🏗️","💡","🛣️","🔧"]],
  ["Sosial & Gotong Royong", /tetangga|gotong|kerja bakti|sapa|akrab|rukun|kekeluargaan|bareng|kompak|silaturahmi/i, ["🤝","👋","🫂"]],
  ["Ekonomi",           /warung|umkm|pasar|usaha|kerja|pekerjaan|jualan|dagang|pengangguran|ekonomi|mart|toko/i, ["💼","🛒","💰"]],
  ["Keamanan",          /aman|maling|siskamling|jaga|ronda|kriminal|narkoba|pencuri|kekerasan|begal/i, ["🛡️","🚨","🔒"]],
  ["Budaya & Spiritual", /adat|ibadah|masjid|gereja|pura|tradisi|budaya|agama|religi|tahlil|ngaji|musholla/i, ["🎭","🕌","⛪","🙏"]],
  ["Keluarga & Anak",   /anak|main|lansia|ibu|bapak|keluarga|bayi|balita|orang tua|kakek|nenek|gadis|teman/i, ["👨‍👩‍👧","🛝","🧒","👶"]],
];

function detectEmosi(teks: string): KekuatanEmosi {
  const exclamations = (teks.match(/!/g) || []).length;
  const hasUrgent = /stop|jangan|harus|wajib|cukup|sudah|udah|ga\s|gak\s/i.test(teks);
  if (exclamations >= 2 || (hasUrgent && exclamations >= 1)) return "Kuat";
  if (exclamations >= 1 || hasUrgent || teks.length > 60) return "Sedang";
  return "Lembut";
}

export function classifyMock(teks: string): { tema: Tema; emoji: string; kekuatan_emosi: KekuatanEmosi } {
  for (const [tema, regex, emojis] of KEYWORDS) {
    if (regex.test(teks)) {
      return {
        tema,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        kekuatan_emosi: detectEmosi(teks),
      };
    }
  }
  return { tema: "Sosial & Gotong Royong", emoji: "🤝", kekuatan_emosi: detectEmosi(teks) };
}

// ==================== MANIFESTO GENERATOR ====================

const PEMBUKA = "Kami warga {NAMA} bersepakat: harapan saja tidak cukup. Pamflet ini merangkum {N} suara warga menjadi rencana yang akan dijalankan bersama — satu langkah, lalu langkah berikutnya — dimulai bulan ini.";

const PENUTUP = "Pamflet ini bukan daftar permintaan kepada siapa-siapa. Ini janji kami kepada diri sendiri dan tetangga sebelah. Setiap tindakan di atas akan ditinjau pada rapat warga berikutnya: apa yang sudah jalan, apa yang masih tersendat, apa yang perlu dirumuskan ulang. {N} suara hari ini, langkah pertama besok pagi.";

const INTISARI: Record<Tema, string> = {
  "Lingkungan & Alam": "Kami sepakat menjadikan kampung yang lestari sebagai tanggung jawab tiap rumah, bukan sekadar harapan.",
  "Pendidikan": "Kami sepakat memastikan tidak ada anak kampung yang tertinggal dari sekolahnya, apapun keadaan keluarganya.",
  "Kesehatan": "Kami sepakat membangun kampung yang sehat secara aktif, bukan menunggu sakit datang lebih dulu.",
  "Infrastruktur": "Kami sepakat memperjuangkan fasilitas dasar yang layak — lewat swadaya, dan tekanan kolektif kepada pengambil keputusan.",
  "Sosial & Gotong Royong": "Kami sepakat menghidupkan kembali kebiasaan saling tahu, saling bantu, dan saling jaga sebagai dasar kehidupan kampung.",
  "Ekonomi": "Kami sepakat memutar uang di dalam kampung sebelum keluar, dan saling menopang usaha tetangga.",
  "Keamanan": "Kami sepakat menjaga kampung sendiri — bukan menyerahkan rasa aman kepada orang lain.",
  "Budaya & Spiritual": "Kami sepakat menjaga tradisi dan ibadah tetap menjadi nadi keseharian, bukan sekadar peringatan tahunan.",
  "Keluarga & Anak": "Kami sepakat memberi tempat yang aman dan teduh bagi yang termuda dan yang tertua, sebagai cermin kampung.",
  "Lainnya": "Suara-suara di luar kategori utama tetap dibawa ke rapat warga berikutnya untuk dirumuskan menjadi rencana konkret.",
};

const AKSI: Record<Tema, string[]> = {
  "Lingkungan & Alam": [
    "Pilah sampah organik dan anorganik di tiap rumah, dimulai bulan depan dengan tempat sampah dua warna.",
    "Kerja bakti pembersihan saluran air dan sungai tiap dua minggu, jadwal tetap hari Minggu pagi.",
    "Tanam minimal lima pohon per RT sebelum musim hujan tahun ini, dengan dana iuran warga.",
    "Hentikan pembakaran sampah; dirikan satu komposter komunal di tiap RT dalam tiga bulan.",
  ],
  "Pendidikan": [
    "Bentuk kelompok belajar warga untuk anak SD–SMP, dua kali seminggu di balai RW.",
    "Daftar anak-anak yang terancam putus sekolah; cari dukungan beasiswa lokal dalam tiga bulan.",
    "Sediakan rak buku komunitas di pos ronda, terbuka 24 jam, pinjam bebas dengan catatan sederhana.",
    "Undang relawan guru atau profesional sekali sebulan untuk literasi dan keterampilan praktis.",
  ],
  "Kesehatan": [
    "Aktifkan posyandu balita dan lansia setiap bulan pada tanggal tetap, dengan kader bergiliran.",
    "Pemeriksaan tensi dan gula gratis dua kali setahun, kerja sama dengan puskesmas terdekat.",
    "Senam bersama tiap Minggu pagi di lapangan kampung, terbuka untuk semua usia.",
    "Edukasi gizi dan stunting bagi ibu hamil dan menyusui di tiap rapat RT.",
  ],
  "Infrastruktur": [
    "Inventarisasi jalan rusak, lampu mati, dan saluran tersumbat dalam dua minggu, oleh tim lima warga.",
    "Ajukan proposal perbaikan ke kelurahan dengan dukungan tanda tangan minimal 50 KK.",
    "Iuran swadaya untuk perbaikan kecil yang tidak bisa menunggu — diumumkan terbuka.",
    "Pasang lampu jalan tambahan di tiga titik tergelap sebelum tiga bulan ke depan.",
  ],
  "Sosial & Gotong Royong": [
    "Kerja bakti rutin tiap bulan, hari Minggu pagi — satu jam saja, tapi konsisten.",
    "Hidupkan kembali siskamling: jadwal piket dua orang per malam, bergilir tiap RT.",
    "Halal bihalal dan acara kampung minimal dua kali setahun, panitia bergantian.",
    "Daftar warga yang butuh bantuan tiap bulan (sakit, lansia tinggal sendiri); dijenguk bergantian.",
  ],
  "Ekonomi": [
    "Bentuk paguyuban UMKM kampung; pertemuan tiap dua minggu untuk berbagi pelanggan dan keluhan.",
    "Promosi warung tetangga di grup WhatsApp warga — beli dari tetangga sebelum dari aplikasi.",
    "Pasar mini kampung tiap akhir pekan, di lapangan atau halaman balai RW.",
    "Pelatihan pembukuan sederhana untuk pemilik warung dan UMKM, satu kali per kuartal.",
  ],
  "Keamanan": [
    "Hidupkan ronda malam: dua orang per pos, jadwal bergilir tiap RT, mulai minggu depan.",
    "Pasang penerangan jalan tambahan di titik rawan dalam tiga bulan, prioritas gang sempit.",
    "Buat grup darurat WhatsApp lintas RT — aktif 24 jam, hanya untuk urusan keamanan.",
    "Edukasi pencegahan narkoba dan kekerasan untuk remaja, tiap kuartal di balai RW.",
  ],
  "Budaya & Spiritual": [
    "Pertahankan kegiatan keagamaan rutin: pengajian, ibadah bersama, perayaan hari besar.",
    "Hidupkan tradisi kampung — bersih kampung, sedekah bumi, atau yang setara — minimal sekali setahun.",
    "Libatkan anak-anak muda dalam tradisi: jadi panitia, dokumentator, atau pelaksana lapangan.",
    "Tetap sederhana — fokus pada makna dan kebersamaan, bukan kemegahan.",
  ],
  "Keluarga & Anak": [
    "Bangun atau perbaiki ruang main anak yang teduh sebelum akhir tahun, dana iuran warga.",
    "Kunjungan rutin ke lansia oleh kader RT, minimal sekali sebulan, dijadwalkan terbuka.",
    "Aturan bersama: jam pulang anak-anak, batas main di luar saat magrib, disepakati per RT.",
    "Aktivitas anak rutin tiap minggu: lomba sederhana, mengaji, atau belajar kelompok.",
  ],
  "Lainnya": [
    "Catat semua harapan yang belum masuk kategori utama dalam daftar terbuka warga.",
    "Bahas di rapat warga berikutnya untuk dijadikan rencana konkret atau dialihkan ke tema yang sesuai.",
    "Pastikan tidak ada suara yang hilang — setiap warga punya tempat dalam pamflet ini.",
  ],
};

const MINOR_PHRASE: Record<Tema, string> = {
  "Lingkungan & Alam": "lingkungan yang lestari",
  "Pendidikan": "anak-anak yang melaju jauh",
  "Kesehatan": "tubuh yang bugar",
  "Infrastruktur": "fasilitas yang layak",
  "Sosial & Gotong Royong": "kebersamaan yang tulus",
  "Ekonomi": "warung tetangga yang ramai",
  "Keamanan": "malam-malam yang aman",
  "Budaya & Spiritual": "tradisi yang tetap hidup",
  "Keluarga & Anak": "anak-anak yang bermain teduh",
  "Lainnya": "harapan-harapan lain",
};

function formatTanggalID(d: Date = new Date()): string {
  const bulan = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  return `${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}`;
}

export function generateMockManifesto(daun: Daun[], namaKampung: string = "Kampung Kami"): Manifesto {
  // Count by tema
  const counts = new Map<Tema, number>();
  for (const d of daun) counts.set(d.tema, (counts.get(d.tema) || 0) + 1);
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);

  // Major: 2+ suara. Minor: <2.
  let major = sorted.filter(([, c]) => c >= 2);
  const minor = sorted.filter(([, c]) => c < 2);

  // If no major (everyone unique), promote top to major
  if (major.length === 0 && sorted.length > 0) {
    major = [sorted[0]];
    minor.shift();
  }

  const tanggal = formatTanggalID();
  const namaUntukJudul = namaKampung === "Kampung Kami" ? "Kampung Kami" : `Kampung ${namaKampung}`;

  return {
    judul: `Manifesto ${namaUntukJudul}`,
    subjudul: `Disusun dari ${daun.length} suara warga · ${tanggal}`,
    pembuka: PEMBUKA.replace("{NAMA}", namaUntukJudul),
    tema_utama: major.map(([tema, count]) => ({
      nama: tema,
      emoji: THEMES[tema].emoji,
      jumlah_suara: count,
      intisari: INTISARI[tema],
      aksi: AKSI[tema],
    })),
    tema_minor: minor.length > 0
      ? `Suara-suara lain juga berbisik tentang ${minor.map(([t]) => MINOR_PHRASE[t]).join(", ")}.`
      : "",
    penutup: PENUTUP.replace("{N}", daun.length.toString()),
    tanda: `— Warga ${namaUntukJudul === "Kampung Kami" ? "Kampung Kami" : namaUntukJudul}, ${tanggal}`,
  };
}

// ==================== PRE-SEEDED DAUN ====================

export const PRE_SEEDED_DAUN: Daun[] = [
  {
    id: "seed-1",
    teks: "anak kami bisa sekolah sampai kuliah meski kami petani",
    tema: "Pendidikan",
    emoji: "🎓",
    kekuatan_emosi: "Sedang",
    posisi_index: 0,
  },
  {
    id: "seed-2",
    teks: "sampah dipilah biar bisa didaur ulang",
    tema: "Lingkungan & Alam",
    emoji: "♻️",
    kekuatan_emosi: "Lembut",
    posisi_index: 1,
  },
  {
    id: "seed-3",
    teks: "tetangga saling tegur sapa lagi seperti dulu",
    tema: "Sosial & Gotong Royong",
    emoji: "🤝",
    kekuatan_emosi: "Lembut",
    posisi_index: 2,
  },
  {
    id: "seed-4",
    teks: "tempat main anak yang aman dan teduh",
    tema: "Keluarga & Anak",
    emoji: "🛝",
    kekuatan_emosi: "Sedang",
    posisi_index: 3,
  },
];

// ==================== DEMO PRESETS ====================

export const DEMO_PRESETS = [
  "sungai depan rumah kami bersih lagi seperti dulu",
  "lansia kami tidak kesepian, ada yang menjenguk rutin",
  "warung tetangga rame, gak kalah sama mart",
  "malam aman, anak gadis pulang ngaji tanpa takut",
];

// ==================== LEAF ANCHOR POINTS ====================

export const LEAF_ANCHOR_POINTS: Array<{ x: number; y: number }> = [
  { x: 280, y: 280 }, { x: 380, y: 230 }, { x: 460, y: 250 }, { x: 540, y: 220 },
  { x: 200, y: 340 }, { x: 320, y: 200 }, { x: 420, y: 180 }, { x: 520, y: 180 },
  { x: 600, y: 260 }, { x: 240, y: 400 }, { x: 320, y: 360 }, { x: 410, y: 310 },
  { x: 490, y: 320 }, { x: 580, y: 340 }, { x: 640, y: 320 }, { x: 180, y: 280 },
  { x: 260, y: 230 }, { x: 350, y: 160 }, { x: 450, y: 140 }, { x: 560, y: 150 },
  { x: 660, y: 200 }, { x: 220, y: 460 }, { x: 300, y: 440 }, { x: 380, y: 400 },
  { x: 460, y: 400 }, { x: 540, y: 420 }, { x: 620, y: 400 }, { x: 160, y: 380 },
  { x: 700, y: 300 }, { x: 140, y: 440 },
];
