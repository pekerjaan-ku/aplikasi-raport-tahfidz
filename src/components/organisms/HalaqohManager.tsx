"use client";

import React, { useActionState, useState } from "react";
import { Eye, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import {
  deleteHalaqohAction,
  upsertHalaqohAction,
} from "@/app/actions/halaqoh";
import type { ActionResult } from "@/app/actions/config";
import { FormField } from "@/components/molecules/FormField";
import { DetailModal } from "@/components/molecules/DetailModal";
import { MemphisInput } from "@/components/atoms/MemphisInput";
import { MemphisSelect } from "@/components/atoms/MemphisSelect";
import { MemphisButton } from "@/components/atoms/MemphisButton";
import { MemphisBadge } from "@/components/atoms/MemphisBadge";

interface HalaqohItem {
  id: string;
  nama: string;
  kelompok: string;
  targetJuz: string;
  ustadz: { id: string; name: string } | null;
  santris: Array<{
    id: string;
    nisn: string;
    nama: string;
    tingkatRombel: string;
  }>;
  _count: { santris: number };
}

interface UstadzOption {
  id: string;
  name: string;
}

const initialState: ActionResult = {};

export function HalaqohManager({
  halaqohs,
  ustadzList,
}: {
  halaqohs: HalaqohItem[];
  ustadzList: UstadzOption[];
}) {
  const [state, formAction, isPending] = useActionState(
    upsertHalaqohAction,
    initialState
  );
  const [editing, setEditing] = useState<HalaqohItem | null>(null);
  const [viewing, setViewing] = useState<HalaqohItem | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <form
        action={formAction}
        key={editing?.id ?? "new"}
        className="bg-white border-2 border-black rounded-xl p-5 memphis-shadow flex flex-col gap-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold">
            {editing ? `Edit Halaqoh: ${editing.nama}` : "Tambah Halaqoh Baru"}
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

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <FormField label="Nama Halaqoh" htmlFor="nama" required>
            <MemphisInput
              id="nama"
              name="nama"
              placeholder="Contoh: Ahmad Mujahidin"
              defaultValue={editing?.nama ?? ""}
              required
            />
          </FormField>

          <FormField label="Kelompok / Rombel" htmlFor="kelompok">
            <MemphisInput
              id="kelompok"
              name="kelompok"
              placeholder="Kelas 1 - kelas 1 A"
              defaultValue={editing?.kelompok ?? "Kelas 1 - kelas 1 A"}
            />
          </FormField>

          <FormField label="Target Juz" htmlFor="targetJuz">
            <MemphisInput
              id="targetJuz"
              name="targetJuz"
              placeholder="Juz 30"
              defaultValue={editing?.targetJuz ?? "Juz 30"}
            />
          </FormField>

          <FormField label="Pengampu (Ustadz/ah)" htmlFor="ustadzId">
            <MemphisSelect
              id="ustadzId"
              name="ustadzId"
              defaultValue={editing?.ustadz?.id ?? ""}
            >
              <option value="">-- Pilih Pengampu --</option>
              {ustadzList.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </MemphisSelect>
          </FormField>
        </div>

        <div className="flex justify-end">
          <MemphisButton type="submit" variant="yellow" disabled={isPending}>
            {editing ? (
              <Save className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            {isPending
              ? "Menyimpan..."
              : editing
                ? "Simpan Perubahan"
                : "Tambah Halaqoh"}
          </MemphisButton>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {halaqohs.map((h) => (
          <div
            key={h.id}
            className="bg-white border-2 border-black rounded-xl p-5 memphis-shadow flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold">{h.nama}</h3>
                <MemphisBadge color="blue">
                  {h._count.santris} Siswa
                </MemphisBadge>
              </div>
              <p className="text-xs font-bold mt-2 text-gray-600">
                Pengampu:{" "}
                <span className="text-[#3A86FF]">
                  {h.ustadz?.name ?? "Belum ditentukan"}
                </span>
              </p>
            </div>

            <div className="flex justify-end gap-2">
              <MemphisButton
                type="button"
                variant="blue"
                size="sm"
                title="Lihat Detail Halaqoh"
                onClick={() => setViewing(h)}
              >
                <Eye className="w-3.5 h-3.5" />
                View
              </MemphisButton>
              <MemphisButton
                type="button"
                variant="white"
                size="sm"
                onClick={() => setEditing(h)}
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit
              </MemphisButton>
              <form action={deleteHalaqohAction}>
                <input type="hidden" name="id" value={h.id} />
                <MemphisButton type="submit" variant="coral" size="sm">
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus
                </MemphisButton>
              </form>
            </div>
          </div>
        ))}
      </div>

      <DetailModal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title={`Detail Halaqoh: ${viewing?.nama ?? ""}`}
        accentColor="bg-[#FFD166]"
      >
        {viewing && (
          <div className="flex flex-col gap-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-2.5 bg-[#FFFDF5] border border-black rounded-lg">
                <p className="text-[11px] font-bold uppercase text-gray-500">
                  Kelompok
                </p>
                <p className="font-bold">{viewing.kelompok}</p>
              </div>
              <div className="p-2.5 bg-[#FFFDF5] border border-black rounded-lg">
                <p className="text-[11px] font-bold uppercase text-gray-500">
                  Target Juz
                </p>
                <p className="font-bold">{viewing.targetJuz}</p>
              </div>
              <div className="p-2.5 bg-[#FFFDF5] border border-black rounded-lg">
                <p className="text-[11px] font-bold uppercase text-gray-500">
                  Pengampu
                </p>
                <p className="font-bold">
                  {viewing.ustadz?.name ?? "Belum ditentukan"}
                </p>
              </div>
            </div>

            <div>
              <p className="font-bold mb-2">
                Daftar Siswa ({viewing.santris.length})
              </p>
              {viewing.santris.length === 0 ? (
                <p className="text-gray-500 text-xs">
                  Belum ada siswa di halaqoh ini.
                </p>
              ) : (
                <div className="border-2 border-black rounded-lg overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#06D6A0] border-b border-black font-bold">
                        <th className="p-2">No</th>
                        <th className="p-2">NISN</th>
                        <th className="p-2">Nama</th>
                        <th className="p-2">Rombel</th>
                      </tr>
                    </thead>
                    <tbody>
                      {viewing.santris.map((s, idx) => (
                        <tr key={s.id} className="border-b border-gray-200">
                          <td className="p-2 font-mono">{idx + 1}</td>
                          <td className="p-2 font-mono">{s.nisn}</td>
                          <td className="p-2 font-bold">{s.nama}</td>
                          <td className="p-2">{s.tingkatRombel}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </DetailModal>
    </div>
  );
}
