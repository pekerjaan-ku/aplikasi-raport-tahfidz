"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth";
import type { ActionResult } from "./config";

export async function upsertSantriAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireSession(["ADMIN", "SUPERADMIN"]);

    const id = String(formData.get("id") ?? "").trim();
    const nisn = String(formData.get("nisn") ?? "").trim();
    const nama = String(formData.get("nama") ?? "").trim();
    const nik = String(formData.get("nik") ?? "").trim() || null;
    const tempatLahir = String(formData.get("tempatLahir") ?? "").trim() || null;
    const tanggalLahir = String(formData.get("tanggalLahir") ?? "").trim() || null;
    const tingkatRombel =
      String(formData.get("tingkatRombel") ?? "Kelas 1 - kelas 1 A").trim();
    const umur = String(formData.get("umur") ?? "").trim() || null;
    const status = String(formData.get("status") ?? "Aktif").trim();
    const jenisKelamin = String(formData.get("jenisKelamin") ?? "Laki-laki").trim();
    const alamat = String(formData.get("alamat") ?? "").trim() || null;
    const noTelepon = String(formData.get("noTelepon") ?? "").trim() || null;
    const kebutuhanKhusus =
      String(formData.get("kebutuhanKhusus") ?? "").trim() || null;
    const disabilitas = String(formData.get("disabilitas") ?? "").trim() || null;
    const nomorKipPip = String(formData.get("nomorKipPip") ?? "").trim() || null;
    const namaAyah = String(formData.get("namaAyah") ?? "").trim() || null;
    const namaIbu = String(formData.get("namaIbu") ?? "").trim() || null;
    const namaWali = String(formData.get("namaWali") ?? "").trim() || null;
    const halaqohId = String(formData.get("halaqohId") ?? "").trim() || null;

    if (!nisn || !nama || !tingkatRombel) {
      return { error: "NISN, Nama Lengkap, dan Tingkat-Rombel wajib diisi." };
    }

    const data = {
      nisn,
      nama,
      nik,
      tempatLahir,
      tanggalLahir,
      tingkatRombel,
      umur,
      status,
      jenisKelamin,
      alamat,
      noTelepon,
      kebutuhanKhusus,
      disabilitas,
      nomorKipPip,
      namaAyah,
      namaIbu,
      namaWali,
      halaqohId,
    };

    if (id) {
      await prisma.santri.update({ where: { id }, data });
      revalidatePath("/dashboard/santri");
      revalidatePath("/dashboard/input-nilai");
      revalidatePath("/dashboard/rapor");
      revalidatePath("/dashboard");
      return { success: true, message: `Data siswa "${nama}" berhasil diperbarui.` };
    }

    const existing = await prisma.santri.findUnique({ where: { nisn } });
    if (existing) {
      return { error: `Siswa dengan NISN ${nisn} sudah terdaftar.` };
    }

    await prisma.santri.create({ data });

    revalidatePath("/dashboard/santri");
    revalidatePath("/dashboard/input-nilai");
    revalidatePath("/dashboard");
    return { success: true, message: `Siswa "${nama}" berhasil ditambahkan.` };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Gagal menyimpan data siswa.",
    };
  }
}

export async function deleteSantriAction(formData: FormData): Promise<void> {
  await requireSession(["ADMIN", "SUPERADMIN"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.santri.delete({ where: { id } });
  revalidatePath("/dashboard/santri");
  revalidatePath("/dashboard/input-nilai");
  revalidatePath("/dashboard/rapor");
  revalidatePath("/dashboard");
}

export interface ImportSantriRow {
  nama: string;
  nisn: string;
  nik?: string | null;
  tempatLahir?: string | null;
  tanggalLahir?: string | null;
  tingkatRombel: string;
  umur?: string | null;
  status?: string;
  jenisKelamin?: string;
  alamat?: string | null;
  noTelepon?: string | null;
  kebutuhanKhusus?: string | null;
  disabilitas?: string | null;
  nomorKipPip?: string | null;
  namaAyah?: string | null;
  namaIbu?: string | null;
  namaWali?: string | null;
  halaqohNama?: string | null;
}

export async function importSantriAction(
  rows: ImportSantriRow[]
): Promise<ActionResult> {
  try {
    await requireSession(["ADMIN", "SUPERADMIN"]);

    if (!Array.isArray(rows) || rows.length === 0) {
      return { error: "File tidak berisi data siswa yang valid." };
    }

    const halaqohs = await prisma.halaqoh.findMany({
      select: { id: true, nama: true },
    });
    const halaqohMap = new Map(
      halaqohs.map((h) => [h.nama.trim().toLowerCase(), h.id])
    );

    let inserted = 0;
    let updated = 0;
    let skipped = 0;

    for (const row of rows) {
      const nisn = String(row.nisn ?? "").replace(/^'/, "").trim();
      const nama = String(row.nama ?? "").trim();
      const tingkatRombel = String(
        row.tingkatRombel ?? "Kelas 1 - kelas 1 A"
      ).trim();

      if (!nisn || !nama) {
        skipped++;
        continue;
      }

      const halaqohId = row.halaqohNama
        ? (halaqohMap.get(row.halaqohNama.trim().toLowerCase()) ?? null)
        : null;

      const payload = {
        nama,
        nik: row.nik ? String(row.nik).replace(/^'/, "").trim() : null,
        tempatLahir: row.tempatLahir ? String(row.tempatLahir).trim() : null,
        tanggalLahir: row.tanggalLahir
          ? String(row.tanggalLahir).trim()
          : null,
        tingkatRombel,
        umur: row.umur ? String(row.umur).trim() : null,
        status: row.status ? String(row.status).trim() : "Aktif",
        jenisKelamin: row.jenisKelamin
          ? String(row.jenisKelamin).trim()
          : "Laki-laki",
        alamat: row.alamat ? String(row.alamat).trim() : null,
        noTelepon: row.noTelepon ? String(row.noTelepon).trim() : null,
        kebutuhanKhusus: row.kebutuhanKhusus
          ? String(row.kebutuhanKhusus).trim()
          : null,
        disabilitas: row.disabilitas ? String(row.disabilitas).trim() : null,
        nomorKipPip: row.nomorKipPip ? String(row.nomorKipPip).trim() : null,
        namaAyah: row.namaAyah ? String(row.namaAyah).trim() : null,
        namaIbu: row.namaIbu ? String(row.namaIbu).trim() : null,
        namaWali: row.namaWali ? String(row.namaWali).trim() : null,
        ...(halaqohId ? { halaqohId } : {}),
      };

      const existing = await prisma.santri.findUnique({ where: { nisn } });
      if (existing) {
        await prisma.santri.update({ where: { nisn }, data: payload });
        updated++;
      } else {
        await prisma.santri.create({ data: { nisn, ...payload } });
        inserted++;
      }
    }

    revalidatePath("/dashboard/santri");
    revalidatePath("/dashboard/input-nilai");
    revalidatePath("/dashboard/rapor");
    revalidatePath("/dashboard");

    return {
      success: true,
      message: `Import selesai: ${inserted} siswa baru, ${updated} diperbarui, ${skipped} dilewati.`,
    };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Gagal mengimport data siswa.",
    };
  }
}
