import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const connectionString =
  process.env.DATABASE_URL ??
  "mysql://root:@localhost:3306/raport_tahfidz_mi";

const adapter = new PrismaMariaDb(connectionString);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding Rapor Tahfidz MI (sesuai data XLSX/CSV)...");

  const passwordHash = await bcrypt.hash("tahfidz2026", 10);

  await prisma.user.upsert({
    where: { email: "kepsek@mitahfidz.sch.id" },
    update: {},
    create: {
      name: "Nurhasan Andi Permana S.Pd.I",
      email: "kepsek@mitahfidz.sch.id",
      passwordHash,
      role: "SUPERADMIN",
      nip: "NIP.197604062005011002",
      isActive: true,
    },
  });

  await prisma.user.upsert({
    where: { email: "lptq@mitahfidz.sch.id" },
    update: {},
    create: {
      name: "Ahmad Mujahidin S.Pd.I",
      email: "lptq@mitahfidz.sch.id",
      passwordHash,
      role: "ADMIN",
      isActive: true,
    },
  });

  const ustadz = await prisma.user.upsert({
    where: { email: "ustadz@mitahfidz.sch.id" },
    update: {},
    create: {
      name: "Ahmad Mujahidin",
      email: "ustadz@mitahfidz.sch.id",
      passwordHash,
      role: "USER",
      isActive: true,
    },
  });

  let config = await prisma.schoolReportConfig.findFirst({
    where: { isActive: true },
  });

  if (!config) {
    config = await prisma.schoolReportConfig.create({
      data: {
        semester: "(1) Ganjil",
        tahunAjaran: "2026 / 2027",
        tanggalRapor: "Berebes, 20 Desember 2026",
        kepalaLptq: "Ahmad Mujahidin S.Pd.I",
        kepalaSekolah: "Nurhasan Andi Permana S.Pd.I",
        nipKepalaSekolah: "NIP.197604062005011002",
        isActive: true,
      },
    });
  }

  let halaqoh1 = await prisma.halaqoh.findFirst({
    where: { nama: "Ahmad Mujahidin" },
  });
  if (!halaqoh1) {
    halaqoh1 = await prisma.halaqoh.create({
      data: {
        nama: "Ahmad Mujahidin",
        kelompok: "Kelas 1 - kelas 1 A",
        targetJuz: "Juz 30",
        ustadzId: ustadz.id,
      },
    });
  }

  const siswaFromCsv = [
    {
      nisn: "3193393971",
      nama: "ABIL SIDIQ ARSALAN",
      nik: "3329011404190001",
      tempatLahir: "BREBES",
      tanggalLahir: "2019-04-14",
      tingkatRombel: "Kelas 1 - kelas 1 A",
      umur: "7 th, 6 bln",
      status: "Aktif",
      jenisKelamin: "Laki-laki",
      alamat: "Wanoja dusun Panauan WANOJA, SALEM, BREBES, JAWA TENGAH, 52275",
      namaAyah: "Rohana",
      namaIbu: "DINDA DELITA",
      namaWali: "Rohana",
      tilawah: {
        capaianJilid: 1,
        capaianHal: 1,
        targetJilid: 1,
        targetHal: 1,
        nilaiDasar: 90,
        poin: 10,
        nilaiAkhir: 100,
        catatan:
          "Ananda menunjukkan kemampuan membaca yang sangat baik dan telah mencapai target jilid yang ditetapkan. Pertahankan konsistensi latihan agar bacaan semakin lancar dan benar.",
      },
      tahfidzScore: 100,
      surahCount: 12,
      tasmiNilai: 96,
      absen: { ijin: 10, sakit: 0, alfa: 0 },
      adab: "SB",
      adabCatatan:
        "Alhamdulillah perilaku dan adab Ananda sangat baik selama mengikuti kegiatan halaqoh. Mampu menerapkan nilai-nilai kesopanan, kedisiplinan, tanggung jawab, serta penghormatan terhadap Al-Qur'an, guru, dan sesama siswa secara konsisten dan mandiri.",
    },
    {
      nisn: "3196846836",
      nama: "AFIK ZIA PURWANTO",
      nik: "3329011610190002",
      tempatLahir: "BREBES",
      tanggalLahir: "2019-10-16",
      tingkatRombel: "Kelas 1 - kelas 1 A",
      umur: "7 th, 0 bln",
      status: "Aktif",
      jenisKelamin: "Laki-laki",
      alamat: "Pabuaran PABUARAN, SALEM, BREBES, JAWA TENGAH, 52275",
      namaAyah: "Tofik Agus Purwanto",
      namaIbu: "SULISTIA NINGSIH",
      namaWali: "Tofik Agus Purwanto",
      tilawah: {
        capaianJilid: 3,
        capaianHal: 1,
        targetJilid: 2,
        targetHal: 43,
        nilaiDasar: 90,
        poin: -10,
        nilaiAkhir: 80,
        catatan:
          "Ananda menunjukkan kemampuan membaca yang istimewa, melampaui target jilid yang ditetapkan, dengan bacaan yang lancar, tepat, dan sesuai kaidah pembelajaran.",
      },
      tahfidzScore: 90,
      surahCount: 12,
      tasmiNilai: 88,
      absen: { ijin: 0, sakit: 20, alfa: 0 },
      adab: "B",
      adabCatatan:
        "Alhamdulillah perilaku dan adab Ananda baik selama mengikuti kegiatan halaqoh. Telah mampu menerapkan nilai-nilai kesopanan, kedisiplinan, tanggung jawab, serta menghormati guru dan sesama siswa, meskipun masih memerlukan arahan dalam beberapa aspek.",
    },
    {
      nisn: "3181202161",
      nama: "AGIL SHAKA DZAKIANDRA",
      nik: "3329010912180002",
      tempatLahir: "BREBES",
      tanggalLahir: "2018-12-09",
      tingkatRombel: "Kelas 1 - kelas 1 A",
      umur: "7 th, 11 bln",
      status: "Aktif",
      jenisKelamin: "Laki-laki",
      alamat: "Bentar BENTAR, SALEM, BREBES, JAWA TENGAH, 52275",
      namaAyah: "Gilap Kaul Waja",
      namaIbu: "YENI YUYUN YUNINGSIH",
      namaWali: "Gilap Kaul Waja",
      tilawah: {
        capaianJilid: 4,
        capaianHal: 3,
        targetJilid: 2,
        targetHal: 0,
        nilaiDasar: 90,
        poin: 0,
        nilaiAkhir: 90,
        catatan:
          "Ananda menunjukkan kemampuan membaca yang istimewa, melampaui target jilid yang ditetapkan, dengan bacaan yang lancar, tepat, dan sesuai kaidah pembelajaran.",
      },
      tahfidzScore: 80,
      surahCount: 11,
      tasmiNilai: 0,
      absen: { ijin: 0, sakit: 0, alfa: 30 },
      adab: "PB",
      adabCatatan:
        "Alhamdulillah Ananda sudah mulai menunjukkan perkembangan dalam penerapan adab selama kegiatan halaqoh, namun masih memerlukan pendampingan dan pembiasaan secara berkelanjutan, khususnya dalam aspek kedisiplinan, kesopanan, tanggung jawab, dan ketertiban.",
    },
    {
      nisn: "3192227803",
      nama: "AKIO HEGUN",
      nik: "3578090810190001",
      tempatLahir: "SURABAYA",
      tanggalLahir: "2019-10-08",
      tingkatRombel: "Kelas 1 - kelas 1 A",
      umur: "7 th, 1 bln",
      status: "Aktif",
      jenisKelamin: "Laki-laki",
      alamat: "Windusakti WINDUSAKTI, SALEM, BREBES, JAWA TENGAH, 52275",
      namaAyah: "Hendra Gunawan",
      namaIbu: "AVIED RAHADHIANINGTYAS",
      namaWali: "Hendra Gunawan",
      tilawah: {
        capaianJilid: 1,
        capaianHal: 3,
        targetJilid: 2,
        targetHal: 0,
        nilaiDasar: 90,
        poin: 10,
        nilaiAkhir: 100,
        catatan:
          "Ananda menunjukkan perkembangan kemampuan membaca yang baik, namun belum mencapai target jilid. Perlu meningkatkan latihan membaca secara rutin agar penguasaan materi dan kelancaran bacaan semakin optimal.",
      },
      tahfidzScore: 0,
      surahCount: 0,
      tasmiNilai: 0,
      absen: { ijin: 0, sakit: 0, alfa: 0 },
      adab: "B",
      adabCatatan:
        "Alhamdulillah perilaku dan adab Ananda baik selama mengikuti kegiatan halaqoh.",
    },
    {
      nisn: "3199384726",
      nama: "ARSHAD ISLAMI DHIAULHAQ",
      nik: "3329012012190003",
      tempatLahir: "BREBES",
      tanggalLahir: "2019-12-20",
      tingkatRombel: "Kelas 1 - kelas 1 A",
      umur: "6 th, 10 bln",
      status: "Aktif",
      jenisKelamin: "Laki-laki",
      alamat: "Bentarsari BENTARSARI, SALEM, BREBES, JAWA TENGAH, 52275",
      namaAyah: "Nur Iman Solehman",
      namaIbu: "YUNI ROSALINA",
      namaWali: "Nur Iman Solehman",
      tilawah: {
        capaianJilid: 1,
        capaianHal: 3,
        targetJilid: 2,
        targetHal: 0,
        nilaiDasar: 90,
        poin: 0,
        nilaiAkhir: 90,
        catatan:
          "Ananda menunjukkan perkembangan kemampuan membaca yang baik, namun belum mencapai target jilid.",
      },
      tahfidzScore: 0,
      surahCount: 0,
      tasmiNilai: 0,
      absen: { ijin: 0, sakit: 0, alfa: 0 },
      adab: "B",
      adabCatatan:
        "Alhamdulillah perilaku dan adab Ananda baik selama mengikuti kegiatan halaqoh.",
    },
  ];

  const defaultSurahs = [
    "Al Fatihah 1-7",
    "An-Naba 1–40",
    "An-Nazi'at 1–46",
    "Abasa 1–42",
    "At-Takwir 1–29",
    "Al-Infitar 1–19",
    "Al-Mutaffifin 1–36",
    "Al-Insyiqaq 1–25",
    "Al-Buruj 1–22",
    "At-Tariq 1–17",
    "Al-A'la 1–19",
    "Al-Gasyiyah 1–26",
  ];

  for (const s of siswaFromCsv) {
    const santri = await prisma.santri.upsert({
      where: { nisn: s.nisn },
      update: {},
      create: {
        nisn: s.nisn,
        nama: s.nama,
        nik: s.nik,
        tempatLahir: s.tempatLahir,
        tanggalLahir: s.tanggalLahir,
        tingkatRombel: s.tingkatRombel,
        umur: s.umur,
        status: s.status,
        jenisKelamin: s.jenisKelamin,
        alamat: s.alamat,
        namaAyah: s.namaAyah,
        namaIbu: s.namaIbu,
        namaWali: s.namaWali,
        halaqohId: halaqoh1.id,
      },
    });

    const jumlah = s.tahfidzScore * s.surahCount;
    const rataRata = s.surahCount > 0 ? s.tahfidzScore : 0;
    const predikat =
      rataRata >= 90
        ? "Mumtaz"
        : rataRata >= 80
          ? "Jayyid Jiddan"
          : rataRata >= 70
            ? "Jayyid"
            : rataRata > 0
              ? "Maqbul"
              : "-";

    const rataRataAkhir =
      s.tasmiNilai > 0 && rataRata > 0
        ? Math.round(((rataRata + s.tasmiNilai) / 2) * 10) / 10
        : rataRata;

    const existingReport = await prisma.tahfidzReport.findUnique({
      where: {
        santriId_configId: {
          santriId: santri.id,
          configId: config.id,
        },
      },
    });

    if (!existingReport) {
      await prisma.tahfidzReport.create({
        data: {
          santriId: santri.id,
          configId: config.id,
          halaqohId: halaqoh1.id,
          tilawahCapaianJilid: s.tilawah.capaianJilid,
          tilawahCapaianHal: s.tilawah.capaianHal,
          tilawahTargetJilid: s.tilawah.targetJilid,
          tilawahTargetHal: s.tilawah.targetHal,
          tilawahNilaiDasar: s.tilawah.nilaiDasar,
          tilawahPoin: s.tilawah.poin,
          tilawahNilaiAkhir: s.tilawah.nilaiAkhir,
          tilawahCatatan: s.tilawah.catatan,
          tahfidzTargetSurat: 12,
          tahfidzPendapatan: s.surahCount,
          tahfidzPoinTarget: 100,
          tahfidzJumlah: jumlah,
          tahfidzRataRata: rataRata,
          tahfidzTotal: jumlah + 100,
          tahfidzPredikat: predikat,
          tasmiTanggal: s.tasmiNilai > 0 ? "20 Desember 2026" : "-",
          tasmiJuz: "30",
          tasmiNilai: s.tasmiNilai,
          tasmiJumlah: s.tasmiNilai,
          tasmiRataRata: s.tasmiNilai,
          tasmiPredikat:
            s.tasmiNilai >= 90
              ? "Mumtaz"
              : s.tasmiNilai >= 80
                ? "Jayyid Jiddan"
                : s.tasmiNilai >= 70
                  ? "Jayyid"
                  : "-",
          rataRataAkhir,
          predikatAkhir:
            rataRataAkhir >= 90
              ? "Mumtaz"
              : rataRataAkhir >= 80
                ? "Jayyid Jiddan"
                : rataRataAkhir >= 70
                  ? "Jayyid"
                  : "-",
          absenIjin: s.absen.ijin,
          absenSakit: s.absen.sakit,
          absenAlfa: s.absen.alfa,
          adabPredikat: s.adab,
          adabCatatan: s.adabCatatan,
          surahItems: {
            create:
              s.surahCount > 0
                ? defaultSurahs.slice(0, s.surahCount).map((namaSurah, idx) => ({
                    kategori: "TAHFIDZ",
                    urutan: idx + 1,
                    juz: 30,
                    namaSurah,
                    nilai: s.tahfidzScore,
                    predikat,
                  }))
                : [],
          },
        },
      });
    }
  }

  console.log("Seed CSV data selesai!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
