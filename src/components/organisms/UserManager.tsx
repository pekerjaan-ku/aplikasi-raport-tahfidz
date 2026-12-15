"use client";

import React, { useActionState, useState } from "react";
import type { Role } from "@/generated/prisma/enums";
import { Eye, Pencil, Save, Trash2, UserPlus, X } from "lucide-react";
import {
  deleteUserAction,
  toggleUserActiveAction,
  upsertUserAction,
} from "@/app/actions/users";
import type { ActionResult } from "@/app/actions/config";
import { FormField } from "@/components/molecules/FormField";
import { DetailModal } from "@/components/molecules/DetailModal";
import { MemphisInput } from "@/components/atoms/MemphisInput";
import { MemphisSelect } from "@/components/atoms/MemphisSelect";
import { MemphisButton } from "@/components/atoms/MemphisButton";
import { RoleBadge } from "@/components/molecules/StatusBadge";
import { MemphisBadge } from "@/components/atoms/MemphisBadge";

interface UserItem {
  id: string;
  name: string;
  email: string;
  role: Role;
  nip: string | null;
  isActive: boolean;
}

const initialState: ActionResult = {};

export function UserManager({
  users,
  currentUserId,
}: {
  users: UserItem[];
  currentUserId: string;
}) {
  const [state, formAction, isPending] = useActionState(
    upsertUserAction,
    initialState
  );
  const [editing, setEditing] = useState<UserItem | null>(null);
  const [viewing, setViewing] = useState<UserItem | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <form
        action={formAction}
        key={editing?.id ?? "new"}
        className="bg-white border-2 border-black rounded-xl p-5 memphis-shadow flex flex-col gap-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {editing ? `Edit Akun: ${editing.name}` : "Tambah Akun Pengguna"}
          </h2>
          {editing && (
            <MemphisButton
              type="button"
              variant="white"
              size="sm"
              onClick={() => setEditing(null)}
            >
              <X className="w-3.5 h-3.5" />
              Batal Edit
            </MemphisButton>
          )}
        </div>

        <input type="hidden" name="id" value={editing?.id ?? ""} />

        {state.error && (
          <div className="p-3 bg-[#FF6B6B] text-white text-sm font-bold border-2 border-black rounded-lg">
            {state.error}
          </div>
        )}
        {state.success && (
          <div className="p-3 bg-[#06D6A0] text-black text-sm font-bold border-2 border-black rounded-lg">
            {state.message}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField label="Nama Lengkap" htmlFor="name" required>
            <MemphisInput
              id="name"
              name="name"
              defaultValue={editing?.name ?? ""}
              required
            />
          </FormField>
          <FormField label="Email" htmlFor="email" required>
            <MemphisInput
              id="email"
              name="email"
              type="email"
              defaultValue={editing?.email ?? ""}
              required
            />
          </FormField>
          <FormField
            label={editing ? "Password Baru (Opsional)" : "Password"}
            htmlFor="password"
            required={!editing}
          >
            <MemphisInput
              id="password"
              name="password"
              type="password"
              placeholder={editing ? "Kosongkan jika tidak ubah" : "••••••••"}
              required={!editing}
            />
          </FormField>
          <FormField label="Role / Jabatan" htmlFor="role" required>
            <MemphisSelect
              id="role"
              name="role"
              defaultValue={editing?.role ?? "USER"}
            >
              <option value="USER">USER — Ustadz / Ustadzah</option>
              <option value="ADMIN">ADMIN — Kepala Bagian Tahfidz</option>
              <option value="SUPERADMIN">SUPERADMIN — Kepala Sekolah</option>
            </MemphisSelect>
          </FormField>
          <FormField label="NIP (Opsional)" htmlFor="nip">
            <MemphisInput
              id="nip"
              name="nip"
              placeholder="NIP...."
              defaultValue={editing?.nip ?? ""}
            />
          </FormField>
        </div>

        <div className="flex justify-end">
          <MemphisButton type="submit" variant="blue" disabled={isPending}>
            {editing ? (
              <Save className="w-4 h-4" />
            ) : (
              <UserPlus className="w-4 h-4" />
            )}
            {isPending
              ? "Menyimpan..."
              : editing
                ? "Simpan Perubahan"
                : "Buat Akun"}
          </MemphisButton>
        </div>
      </form>

      <div className="bg-white border-2 border-black rounded-xl overflow-hidden memphis-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#B388EB] border-b-2 border-black text-xs uppercase font-bold">
                <th className="p-3.5">Nama</th>
                <th className="p-3.5">Role</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr
                  key={u.id}
                  className="border-b border-gray-200 hover:bg-[#FFFDF0]"
                >
                  <td className="p-3.5 font-bold text-sm">{u.name}</td>
                  <td className="p-3.5">
                    <RoleBadge role={u.role} />
                  </td>
                  <td className="p-3.5">
                    <MemphisBadge color={u.isActive ? "mint" : "coral"}>
                      {u.isActive ? "Aktif" : "Nonaktif"}
                    </MemphisBadge>
                  </td>
                  <td className="p-3.5">
                    <div className="flex items-center justify-end gap-2">
                      <MemphisButton
                        type="button"
                        variant="blue"
                        size="sm"
                        title="Lihat Detail Akun"
                        onClick={() => setViewing(u)}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </MemphisButton>
                      <MemphisButton
                        type="button"
                        variant="white"
                        size="sm"
                        onClick={() => setEditing(u)}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </MemphisButton>

                      {u.id !== currentUserId && (
                        <>
                          <form action={toggleUserActiveAction}>
                            <input type="hidden" name="userId" value={u.id} />
                            <MemphisButton
                              type="submit"
                              variant={u.isActive ? "yellow" : "mint"}
                              size="sm"
                            >
                              {u.isActive ? "Nonaktifkan" : "Aktifkan"}
                            </MemphisButton>
                          </form>
                          <form action={deleteUserAction}>
                            <input type="hidden" name="userId" value={u.id} />
                            <MemphisButton
                              type="submit"
                              variant="coral"
                              size="sm"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </MemphisButton>
                          </form>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <DetailModal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title={`Detail Akun: ${viewing?.name ?? ""}`}
        accentColor="bg-[#B388EB]"
      >
        {viewing && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {[
              ["Nama Lengkap", viewing.name],
              ["Email", viewing.email],
              ["Role / Jabatan", viewing.role],
              ["NIP", viewing.nip ?? "-"],
              ["Status Akun", viewing.isActive ? "Aktif" : "Nonaktif"],
            ].map(([label, val]) => (
              <div
                key={label}
                className="p-2.5 bg-[#FFFDF5] border border-black rounded-lg"
              >
                <p className="text-[11px] font-bold uppercase text-gray-500">
                  {label}
                </p>
                <p className="font-bold mt-0.5">{val}</p>
              </div>
            ))}
          </div>
        )}
      </DetailModal>
    </div>
  );
}
