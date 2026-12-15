"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth";
import { ADAB_DESCRIPTIONS, calculatePredikat } from "@/lib/tahfidz-utils";
import type { ActionResult } from "./config";

function toInt(raw: FormDataEntryValue | null, fallback = 0): number {
  if (raw === null || raw === "") return fallback;
  const num = Number(raw);
  return Number.isNaN(num) ? fallback : Math.round(num);
}

function clampScore(raw: FormDataEntryValue | null, fallback = 0): number {
  return Math.max(0, Math.min(100, toInt(raw, fallback)));
}

async function recalculateReportTotals(reportId: string) {
  const report = await prisma.tahfidzReport.findUnique({
    where: { id: reportId },
    include: { surahItems: true },
  });
  if (!report) return;

  const tahfidzItems = report.surahItems.filter(
    (s) => s.kategori === "TAHFIDZ"
  );
  const pendapatan = tahfidzItems.length;
  const jumlah = tahfidzItems.reduce((acc, s) => acc + s.nilai, 0);
  const rataRata =
    pendapatan > 0 ? Math.round((jumlah / pendapatan) * 10) / 10 : 0;
  const total = jumlah + report.tahfidzPoinTarget;
  const predikatTahfidz = calculatePredikat(rataRata);

  const rataRataAkhir =
    report.tasmiNilai > 0 && rataRata > 0
      ? Math.round(((rataRata + report.tasmiNilai) / 2) * 10) / 10
      : rataRata;
  const predikatAkhir = calculatePredikat(rataRataAkhir);

  await prisma.tahfidzReport.update({
    where: { id: reportId },
    data: {
      tahfidzPendapatan: pendapatan,
      tahfidzJumlah: jumlah,
      tahfidzRataRata: rataRata,
      tahfidzTotal: total,
      tahfidzPredikat: predikatTahfidz,
      rataRataAkhir,
      predikatAkhir,
    },
  });
}

export async function upsertReportAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  try {
    const session = await requireSession(["USER", "ADMIN", "SUPERADMIN"]);

    const santriId = String(formData.get("santriId") ?? "").trim();
    const configId = String(formData.get("configId") ?? "").trim();
    if (!santriId || !configId) {
      return { error: "Siswa dan Periode Data Rapor wajib dipilih." };
    }

    const santri = await prisma.santri.findUnique({
      where: { id: santriId },
      include: { halaqoh: true },
    });
    if (!santri) {
      return { error: "Data siswa tidak ditemukan." };
    }

    if (session.role === "USER" && santri.halaqoh?.ustadzId !== session.id) {
      return {
        error: "Anda hanya dapat menginput nilai untuk siswa di halaqoh Anda.",
      };
    }

    // A. Tilawah (Tartili)
    const tilawahCapaianJilid = toInt(formData.get("tilawahCapaianJilid"), 1);
    const tilawahCapaianHal = toInt(formData.get("tilawahCapaianHal"), 1);
    const tilawahTargetJilid = toInt(formData.get("tilawahTargetJilid"), 2);
    const tilawahTargetHal = toInt(formData.get("tilawahTargetHal"), 1);
    const tilawahNilaiDasar = clampScore(formData.get("tilawahNilaiDasar"), 90);
    const tilawahPoin = toInt(formData.get("tilawahPoin"), 0);
    const tilawahNilaiAkhir = tilawahNilaiDasar + tilawahPoin;
    const tilawahCatatan = String(
      formData.get("tilawahCatatan") ?? ""
    ).trim();

    // B. Tahfidz Target & Poin
    const tahfidzTargetSurat = Math.max(
      1,
      toInt(formData.get("tahfidzTargetSurat"), 12)
    );
    const tahfidzPoinTarget = toInt(formData.get("tahfidzPoinTarget"), 100);

    // C. Tasmi'
    const tasmiTanggal = String(formData.get("tasmiTanggal") ?? "-").trim();
    const tasmiJuz = String(formData.get("tasmiJuz") ?? "30").trim();
    const tasmiNilai = clampScore(formData.get("tasmiNilai"), 0);
    const tasmiPredikat = calculatePredikat(tasmiNilai);

    // Absensi & Adab
    const absenIjin = Math.max(0, toInt(formData.get("absenIjin"), 0));
    const absenSakit = Math.max(0, toInt(formData.get("absenSakit"), 0));
    const absenAlfa = Math.max(0, toInt(formData.get("absenAlfa"), 0));
    const adabPredikat = String(formData.get("adabPredikat") ?? "B").trim();
    const rawAdabCatatan = String(formData.get("adabCatatan") ?? "").trim();
    const adabCatatan =
      rawAdabCatatan || ADAB_DESCRIPTIONS[adabPredikat] || "-";

    const report = await prisma.tahfidzReport.upsert({
      where: { santriId_configId: { santriId, configId } },
      update: {
        halaqohId: santri.halaqohId,
        tilawahCapaianJilid,
        tilawahCapaianHal,
        tilawahTargetJilid,
        tilawahTargetHal,
        tilawahNilaiDasar,
        tilawahPoin,
        tilawahNilaiAkhir,
        tilawahCatatan,
        tahfidzTargetSurat,
        tahfidzPoinTarget,
        tasmiTanggal,
        tasmiJuz,
        tasmiNilai,
        tasmiJumlah: tasmiNilai,
        tasmiRataRata: tasmiNilai,
        tasmiPredikat,
        absenIjin,
        absenSakit,
        absenAlfa,
        adabPredikat,
        adabCatatan,
      },
      create: {
        santriId,
        configId,
        halaqohId: santri.halaqohId,
        tilawahCapaianJilid,
        tilawahCapaianHal,
        tilawahTargetJilid,
        tilawahTargetHal,
        tilawahNilaiDasar,
        tilawahPoin,
        tilawahNilaiAkhir,
        tilawahCatatan,
        tahfidzTargetSurat,
        tahfidzPoinTarget,
        tasmiTanggal,
        tasmiJuz,
        tasmiNilai,
        tasmiJumlah: tasmiNilai,
        tasmiRataRata: tasmiNilai,
        tasmiPredikat,
        absenIjin,
        absenSakit,
        absenAlfa,
        adabPredikat,
        adabCatatan,
      },
    });

    // Jika ada input surat baru langsung
    const newSurahNama = String(formData.get("newSurahNama") ?? "").trim();
    const newSurahNilai = clampScore(formData.get("newSurahNilai"), 90);
    const newSurahJuz = toInt(formData.get("newSurahJuz"), 30);
    const newSurahKeterangan = String(
      formData.get("newSurahKeterangan") ?? ""
    ).trim();

    if (newSurahNama) {
      const currentCount = await prisma.surahScore.count({
        where: { reportId: report.id, kategori: "TAHFIDZ" },
      });
      await prisma.surahScore.create({
        data: {
          reportId: report.id,
          kategori: "TAHFIDZ",
          urutan: currentCount + 1,
          juz: newSurahJuz,
          namaSurah: newSurahNama,
          nilai: newSurahNilai,
          predikat: calculatePredikat(newSurahNilai),
          keterangan: newSurahKeterangan || null,
        },
      });
    }

    await recalculateReportTotals(report.id);

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/input-nilai");
    revalidatePath("/dashboard/rapor");
    revalidatePath(`/dashboard/rapor/${report.id}`);

    return {
      success: true,
      message: `Nilai Tilawah, Tahfidz, Tasmi', dan Adab untuk ${santri.nama} berhasil disimpan.`,
    };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Gagal menyimpan data rapor.",
    };
  }
}

export async function addSurahScoreAction(formData: FormData): Promise<void> {
  await requireSession(["USER", "ADMIN", "SUPERADMIN"]);
  const reportId = String(formData.get("reportId") ?? "");
  const namaSurah = String(formData.get("namaSurah") ?? "").trim();
  const juz = toInt(formData.get("juz"), 30);
  const nilai = clampScore(formData.get("nilai"), 90);
  const keterangan = String(formData.get("keterangan") ?? "").trim();

  if (!reportId || !namaSurah) return;

  const count = await prisma.surahScore.count({
    where: { reportId, kategori: "TAHFIDZ" },
  });

  await prisma.surahScore.create({
    data: {
      reportId,
      kategori: "TAHFIDZ",
      urutan: count + 1,
      juz,
      namaSurah,
      nilai,
      predikat: calculatePredikat(nilai),
      keterangan: keterangan || null,
    },
  });

  await recalculateReportTotals(reportId);
  revalidatePath("/dashboard/input-nilai");
  revalidatePath("/dashboard/rapor");
  revalidatePath(`/dashboard/rapor/${reportId}`);
}

export async function updateSurahKeteranganAction(
  formData: FormData
): Promise<void> {
  await requireSession(["USER", "ADMIN", "SUPERADMIN"]);
  const scoreId = String(formData.get("scoreId") ?? "");
  const reportId = String(formData.get("reportId") ?? "");
  const keterangan = String(formData.get("keterangan") ?? "").trim();
  if (!scoreId || !reportId) return;

  await prisma.surahScore.update({
    where: { id: scoreId },
    data: { keterangan: keterangan || null },
  });

  revalidatePath("/dashboard/input-nilai");
  revalidatePath("/dashboard/rapor");
  revalidatePath(`/dashboard/rapor/${reportId}`);
}

export async function deleteSurahScoreAction(formData: FormData): Promise<void> {
  await requireSession(["USER", "ADMIN", "SUPERADMIN"]);
  const scoreId = String(formData.get("scoreId") ?? "");
  const reportId = String(formData.get("reportId") ?? "");
  if (!scoreId || !reportId) return;

  await prisma.surahScore.delete({ where: { id: scoreId } });
  await recalculateReportTotals(reportId);

  revalidatePath("/dashboard/input-nilai");
  revalidatePath("/dashboard/rapor");
  revalidatePath(`/dashboard/rapor/${reportId}`);
}

export async function deleteReportAction(formData: FormData): Promise<void> {
  await requireSession(["USER", "ADMIN", "SUPERADMIN"]);
  const reportId = String(formData.get("reportId") ?? "");
  if (!reportId) return;

  await prisma.tahfidzReport.delete({ where: { id: reportId } });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/input-nilai");
  revalidatePath("/dashboard/rapor");
}
