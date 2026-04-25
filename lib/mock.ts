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
  "Lingkungan & Alam":      { emoji: "🌱", warna: "#10b981", warnaTeks: "#065f46" },
  "Pendidikan":             { emoji: "📚", warna: "#3b82f6", warnaTeks: "#1e3a8a" },
  "Kesehatan":              { emoji: "❤️", warna: "#ec4899", warnaTeks: "#9f1239" },
  "Infrastruktur":          { emoji: "🏗️", warna: "#a16207", warnaTeks: "#713f12" },
  "Sosial & Gotong Royong": { emoji: "🤝", warna: "#f59e0b", warnaTeks: "#92400e" },
  "Ekonomi":                { emoji: "💼", warna: "#16a34a", warnaTeks: "#14532d" },
  "Keamanan":               { emoji: "🛡️", warna: "#7c3aed", warnaTeks: "#4c1d95" },
  "Budaya & Spiritual":     { emoji: "🎭", warna: "#ea580c", warnaTeks: "#7c2d12" },
  "Keluarga & Anak":        { emoji: "👨‍👩‍👧", warna: "#fb7185", warnaTeks: "#9f1239" },
  "Lainnya":                { emoji: "✨", warna: "#64748b", warnaTeks: "#334155" },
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

const PEMBUKA = "Di antara halaman-halaman yang saling bertegur sapa dan dapur-dapur yang berbisik tentang hari esok, kami warga {NAMA} menyatukan suara. Apa yang kami harapkan bukan kemewahan, melainkan kampung yang utuh — bagi kami, bagi anak-anak, bagi yang akan datang.";

const PENUTUP = "Manifesto ini bukan daftar permintaan kepada siapa-siapa. Ini adalah janji kami kepada diri sendiri dan tetangga sebelah. {N} suara hari ini, semoga menjadi seratus esok hari, dan sebuah kampung yang utuh setelahnya.";

const INTISARI: Record<Tema, string> = {
  "Lingkungan & Alam": "Kami merindukan kampung yang hidup berdampingan dengan alam: sampah yang dipilah, air yang jernih, pepohonan yang tetap berdiri.",
  "Pendidikan": "Pendidikan bukan hak istimewa. Anak-anak kami berhak melaju setinggi-tingginya cita, tanpa terhalang siapa orang tuanya.",
  "Kesehatan": "Kampung yang sehat adalah kampung yang kuat. Posyandu yang aktif, gizi yang cukup, dan tubuh yang bugar adalah hak setiap warga.",
  "Infrastruktur": "Jalan yang mulus, lampu yang menyala, drainase yang tidak meluap — hal-hal kecil yang membuat hidup sehari-hari lebih bermartabat.",
  "Sosial & Gotong Royong": "Kami ingin menghidupkan kembali yang nyaris hilang — kerja bakti yang rutin, tegur sapa yang tulus, dan tetangga yang benar-benar bertetangga.",
  "Ekonomi": "Warung tetangga seharusnya tetap ramai. Kemandirian ekonomi kampung dimulai dari saling membeli, saling membutuhkan.",
  "Keamanan": "Malam yang tenang, anak gadis yang pulang ngaji tanpa takut, dan kampung yang menjaga dirinya sendiri.",
  "Budaya & Spiritual": "Tradisi adalah akar. Kami ingin tradisi yang tidak menjadi pajangan, melainkan tetap hidup dalam keseharian.",
  "Keluarga & Anak": "Yang termuda dan yang tertua adalah cermin kampung. Ruang main yang teduh untuk anak-anak, dan kunjungan rutin agar lansia tidak kesepian.",
  "Lainnya": "Suara-suara yang tak mudah dikategorikan, namun tetap bagian dari nadi kampung ini.",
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
