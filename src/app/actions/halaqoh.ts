"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth";
import type { ActionResult } from "./config";

export async function upsertHalaqohAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireSession(["ADMIN", "SUPERADMIN"]);

    const id = String(formData.get("id") ?? "").trim();
    const nama = String(formData.get("nama") ?? "").trim();
    const kelompok = String(formData.get("kelompok") ?? "Kelas 1A").trim();
    const targetJuz = String(formData.get("targetJuz") ?? "Juz 30").trim();
    const ustadzId = String(formData.get("ustadzId") ?? "").trim() || null;

    if (!nama) {
      return { error: "Nama Halaqoh wajib diisi." };
    }

    if (id) {
      await prisma.halaqoh.update({
        where: { id },
        data: { nama, kelompok, targetJuz, ustadzId },
      });
      revalidatePath("/dashboard/halaqoh");
      revalidatePath("/dashboard");
      return { success: true, message: `Halaqoh "${nama}" berhasil diperbarui.` };
    }

    await prisma.halaqoh.create({
      data: { nama, kelompok, targetJuz, ustadzId },
    });

    revalidatePath("/dashboard/halaqoh");
    revalidatePath("/dashboard");
    return { success: true, message: `Halaqoh "${nama}" berhasil ditambahkan.` };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Gagal menyimpan halaqoh.",
    };
  }
}

export async function deleteHalaqohAction(formData: FormData): Promise<void> {
  await requireSession(["ADMIN", "SUPERADMIN"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.halaqoh.delete({ where: { id } });
  revalidatePath("/dashboard/halaqoh");
  revalidatePath("/dashboard");
}
