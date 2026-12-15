"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { hashPassword, requireSession } from "@/lib/auth";
import type { Role } from "@/generated/prisma/enums";
import type { ActionResult } from "./config";

export async function upsertUserAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireSession(["SUPERADMIN"]);

    const id = String(formData.get("id") ?? "").trim();
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const password = String(formData.get("password") ?? "");
    const role = String(formData.get("role") ?? "USER") as Role;
    const nip = String(formData.get("nip") ?? "").trim() || null;

    if (!name || !email) {
      return { error: "Nama dan Email wajib diisi." };
    }

    if (id) {
      const updateData: {
        name: string;
        email: string;
        role: Role;
        nip: string | null;
        passwordHash?: string;
      } = { name, email, role, nip };

      if (password.trim()) {
        updateData.passwordHash = await hashPassword(password);
      }

      await prisma.user.update({ where: { id }, data: updateData });
      revalidatePath("/dashboard/users");
      revalidatePath("/dashboard/halaqoh");
      return { success: true, message: `Akun "${name}" berhasil diperbarui.` };
    }

    if (!password) {
      return { error: "Password wajib diisi untuk akun baru." };
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return { error: `Email ${email} sudah terdaftar.` };
    }

    const passwordHash = await hashPassword(password);
    await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role,
        nip,
        isActive: true,
      },
    });

    revalidatePath("/dashboard/users");
    revalidatePath("/dashboard/halaqoh");
    return { success: true, message: `Akun "${name}" (${role}) berhasil dibuat.` };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Gagal menyimpan akun.",
    };
  }
}

export async function toggleUserActiveAction(formData: FormData): Promise<void> {
  const session = await requireSession(["SUPERADMIN"]);
  const userId = String(formData.get("userId") ?? "");
  if (!userId || userId === session.id) return;

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return;

  await prisma.user.update({
    where: { id: userId },
    data: { isActive: !user.isActive },
  });

  revalidatePath("/dashboard/users");
}

export async function deleteUserAction(formData: FormData): Promise<void> {
  const session = await requireSession(["SUPERADMIN"]);
  const userId = String(formData.get("userId") ?? "");
  if (!userId || userId === session.id) return;

  await prisma.user.delete({ where: { id: userId } });
  revalidatePath("/dashboard/users");
  revalidatePath("/dashboard/halaqoh");
}
