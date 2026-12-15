import type { Role } from "@/generated/prisma/enums";

export const ROLE_LABELS: Record<Role, string> = {
  USER: "Ustadz / Ustadzah",
  ADMIN: "Kepala Bagian Tahfidz (LPTQ)",
  SUPERADMIN: "Kepala Sekolah",
};

export function calculatePredikat(score: number): string {
  if (score <= 0) return "-";
  if (score >= 90) return "Mumtaz";
  if (score >= 80) return "Jayyid Jiddan";
  if (score >= 70) return "Jayyid";
  return "Maqbul";
}

export const ADAB_DESCRIPTIONS: Record<string, string> = {
  SB: "Alhamdulillah perilaku dan adab Ananda sangat baik selama mengikuti kegiatan halaqoh. Mampu menerapkan nilai-nilai kesopanan, kedisiplinan, tanggung jawab, serta penghormatan terhadap Al-Qur'an, guru, dan sesama siswa secara konsisten dan mandiri.",
  B: "Alhamdulillah perilaku dan adab Ananda baik selama mengikuti kegiatan halaqoh. Telah mampu menerapkan nilai-nilai kesopanan, kedisiplinan, tanggung jawab, serta menghormati guru dan sesama siswa, meskipun masih memerlukan arahan dalam beberapa aspek.",
  PB: "Alhamdulillah Ananda sudah mulai menunjukkan perkembangan dalam penerapan adab selama kegiatan halaqoh, namun masih memerlukan pendampingan dan pembiasaan secara berkelanjutan, khususnya dalam aspek kedisiplinan, kesopanan, tanggung jawab, dan ketertiban.",
  "-": "-",
};

export const TILAWAH_CATATAN_PRESETS = [
  "Ananda menunjukkan kemampuan membaca yang sangat baik dan telah mencapai target jilid yang ditetapkan. Pertahankan konsistensi latihan agar bacaan semakin lancar dan benar.",
  "Ananda menunjukkan kemampuan membaca yang istimewa, melampaui target jilid yang ditetapkan, dengan bacaan yang lancar, tepat, dan sesuai kaidah pembelajaran.",
  "Ananda menunjukkan perkembangan kemampuan membaca yang baik, namun belum mencapai target jilid. Perlu meningkatkan latihan membaca secara rutin agar penguasaan materi dan kelancaran bacaan semakin optimal.",
];

// Daftar surat persis dari sheet Nilai Tahfidz & Tasmi' CSV
export const TAHFIDZ_SURAH_PRESETS: Array<{ juz: number; nama: string }> = [
  // ── Juz 28 ──────────────────────────────────────────────────────────────
  { juz: 28, nama: "Al-Mujadilah 1–22" },
  { juz: 28, nama: "Al-Hasyr 1–24" },
  { juz: 28, nama: "Al-Mumtahanah 1–13" },
  { juz: 28, nama: "As-Saf 1–14" },
  { juz: 28, nama: "Al-Jumu'ah 1–11" },
  { juz: 28, nama: "Al-Munafiqun 1–11" },
  { juz: 28, nama: "At-Tagabun 1–18" },
  { juz: 28, nama: "At-Talaq 1–12" },
  { juz: 28, nama: "At-Tahrim 1–12" },
  // ── Juz 29 ──────────────────────────────────────────────────────────────
  { juz: 29, nama: "Al-Mulk 1–30" },
  { juz: 29, nama: "Al-Qalam 1–52" },
  { juz: 29, nama: "Al-Haqqah 1–52" },
  { juz: 29, nama: "Al-Ma'arij 1–44" },
  { juz: 29, nama: "Nuh 1–28" },
  { juz: 29, nama: "Al-Jin 1–28" },
  { juz: 29, nama: "Al-Muzzammil 1–20" },
  { juz: 29, nama: "Al-Muddassir 1–56" },
  { juz: 29, nama: "Al-Qiyamah 1–40" },
  { juz: 29, nama: "Al-Insan 1–31" },
  { juz: 29, nama: "Al-Mursalat 1–50" },
  // ── Juz 30 ──────────────────────────────────────────────────────────────
  { juz: 30, nama: "Al Fatihah 1-7" },
  { juz: 30, nama: "An-Naba 1–40" },
  { juz: 30, nama: "An-Nazi'at 1–46" },
  { juz: 30, nama: "Abasa 1–42" },
  { juz: 30, nama: "At-Takwir 1–29" },
  { juz: 30, nama: "Al-Infitar 1–19" },
  { juz: 30, nama: "Al-Mutaffifin 1–36" },
  { juz: 30, nama: "Al-Insyiqaq 1–25" },
  { juz: 30, nama: "Al-Buruj 1–22" },
  { juz: 30, nama: "At-Tariq 1–17" },
  { juz: 30, nama: "Al-A'la 1–19" },
  { juz: 30, nama: "Al-Gasyiyah 1–26" },
  { juz: 30, nama: "Al-Fajr 1–30" },
  { juz: 30, nama: "Al-Balad 1–20" },
  { juz: 30, nama: "Asy-Syams 1–15" },
  { juz: 30, nama: "Al-Lail 1–21" },
  { juz: 30, nama: "Ad-Duha 1–11" },
  { juz: 30, nama: "Asy-Syarh 1–8" },
  { juz: 30, nama: "At-Tin 1–8" },
  { juz: 30, nama: "Al-'Alaq 1–19" },
  { juz: 30, nama: "Al-Qadr 1–5" },
  { juz: 30, nama: "Al-Bayyinah 1–8" },
  { juz: 30, nama: "Az-Zalzalah 1–8" },
  { juz: 30, nama: "Al-Adiyat 1–11" },
  { juz: 30, nama: "Al-Qari'ah 1–11" },
  { juz: 30, nama: "At-Takasur 1–8" },
  { juz: 30, nama: "Al-Asr 1–3" },
  { juz: 30, nama: "Al-Humazah 1–9" },
  { juz: 30, nama: "Al-Fil 1–5" },
  { juz: 30, nama: "Quraisy 1–4" },
  { juz: 30, nama: "Al-Ma'un 1–7" },
  { juz: 30, nama: "Al-Kautsar 1–3" },
  { juz: 30, nama: "Al-Kafirun 1–6" },
  { juz: 30, nama: "An-Nasr 1–3" },
  { juz: 30, nama: "Al-Lahab 1–5" },
  { juz: 30, nama: "Al-Ikhlas 1–4" },
  { juz: 30, nama: "Al-Falaq 1–5" },
  { juz: 30, nama: "An-Nas 1–6" },
];

/** Mengelompokkan TAHFIDZ_SURAH_PRESETS berdasarkan juz, urut dari kecil ke besar */
export function groupSurahByJuz(
  presets: Array<{ juz: number; nama: string }>
): Array<{ juz: number; surahs: Array<{ juz: number; nama: string }> }> {
  const map = new Map<number, Array<{ juz: number; nama: string }>>();
  for (const s of presets) {
    if (!map.has(s.juz)) map.set(s.juz, []);
    map.get(s.juz)!.push(s);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => a - b)
    .map(([juz, surahs]) => ({ juz, surahs }));
}
