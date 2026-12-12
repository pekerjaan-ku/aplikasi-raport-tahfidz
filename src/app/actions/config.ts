"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth";

export interface ActionResult {
  success?: boolean;
  error?: string;
  message?: string;
}

export async function upsertReportConfigAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireSession(["ADMIN", "SUPERADMIN"]);

    const id = String(formData.get("id") ?? "").trim();
    const semester = String(formData.get("semester") ?? "").trim();
    const tahunAjaran = String(formData.get("tahunAjaran") ?? "").trim();
    const tanggalRapor = String(formData.get("tanggalRapor") ?? "").trim();
    const kepalaLptq = String(formData.get("kepalaLptq") ?? "").trim();
    const kepalaSekolah = String(formData.get("kepalaSekolah") ?? "").trim();
    const nipKepalaSekolah = String(
      formData.get("nipKepalaSekolah") ?? ""
    ).trim();

    if (
      !semester ||
      !tahunAjaran ||
      !tanggalRapor ||
      !kepalaLptq ||
      !kepalaSekolah
    ) {
      return { error: "Semua field wajib Data Rapor harus diisi." };
    }

    if (id) {
      await prisma.schoolReportConfig.update({
        where: { id },
        data: {
          semester,
          tahunAjaran,
          tanggalRapor,
          kepalaLptq,
          kepalaSekolah,
          nipKepalaSekolah,
        },
      });
    } else {
      await prisma.schoolReportConfig.updateMany({
        data: { isActive: false },
      });
      await prisma.schoolReportConfig.create({
        data: {
          semester,
          tahunAjaran,
          tanggalRapor,
          kepalaLptq,
          kepalaSekolah,
          nipKepalaSekolah,
          isActive: true,
        },
      });
    }

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/data-rapor");
    revalidatePath("/dashboard/rapor");
    revalidatePath("/dashboard/input-nilai");
    return { success: true, message: "Data Rapor berhasil disimpan!" };
  } catch (err) {
    return {
      error:
        err instanceof Error ? err.message : "Gagal menyimpan Data Rapor.",
    };
  }
}

export async function activateReportConfigAction(formData: FormData) {
  await requireSession(["ADMIN", "SUPERADMIN"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.schoolReportConfig.updateMany({ data: { isActive: false } });
  await prisma.schoolReportConfig.update({
    where: { id },
    data: { isActive: true },
  });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/data-rapor");
  revalidatePath("/dashboard/rapor");
  revalidatePath("/dashboard/input-nilai");
}

export async function deleteReportConfigAction(formData: FormData) {
  await requireSession(["ADMIN", "SUPERADMIN"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.schoolReportConfig.delete({ where: { id } });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/data-rapor");
}
