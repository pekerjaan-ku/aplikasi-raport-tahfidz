"use client";

import React, { useActionState, useState } from "react";
import { Check, Eye, Plus, Save, Trash2 } from "lucide-react";
import {
  activateReportConfigAction,
  deleteReportConfigAction,
  upsertReportConfigAction,
  type ActionResult,
} from "@/app/actions/config";
import { FormField } from "@/components/molecules/FormField";
import { DetailModal } from "@/components/molecules/DetailModal";
import { MemphisInput } from "@/components/atoms/MemphisInput";
import { MemphisButton } from "@/components/atoms/MemphisButton";
import { MemphisBadge } from "@/components/atoms/MemphisBadge";

interface ConfigItem {
  id: string;
  semester: string;
  tahunAjaran: string;
  tanggalRapor: string;
  kepalaLptq: string;
  kepalaSekolah: string;
  nipKepalaSekolah: string;
  isActive: boolean;
}

const initialState: ActionResult = {};

export function DataRaporConfigForm({
  configs,
}: {
  configs: ConfigItem[];
}) {
  const [state, formAction, isPending] = useActionState(
    upsertReportConfigAction,
    initialState
  );

  const activeConfig = configs.find((c) => c.isActive) ?? configs[0];
  const [editing, setEditing] = useState<ConfigItem | null>(
    activeConfig ?? null
  );
  const [viewing, setViewing] = useState<ConfigItem | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <form
        action={formAction}
        key={editing?.id ?? "new"}
        className="bg-white border-2 border-black rounded-xl p-6 memphis-shadow flex flex-col gap-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold">
            {editing ? "Edit Data Rapor" : "Tambah Periode Data Rapor Baru"}
          </h2>
          {editing && (
            <MemphisButton
              type="button"
              variant="white"
              size="sm"
              onClick={() => setEditing(null)}
            >
              <Plus className="w-3.5 h-3.5" />
              Buat Periode Baru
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="Semester"
            htmlFor="semester"
            hint="Sesuai CSV: (1) Ganjil atau (2) Genap"
            required
          >
            <MemphisInput
              id="semester"
              name="semester"
              defaultValue={editing?.semester ?? "(1) Ganjil"}
              required
            />
          </FormField>

          <FormField
            label="Tahun Ajaran"
            htmlFor="tahunAjaran"
            hint="Sesuai CSV: 2026 / 2027"
            required
          >
            <MemphisInput
              id="tahunAjaran"
              name="tahunAjaran"
              defaultValue={editing?.tahunAjaran ?? "2026 / 2027"}
              required
            />
          </FormField>

          <FormField
            label="Tanggal Rapor"
            htmlFor="tanggalRapor"
            hint="Sesuai CSV: Berebes, 20 Desember 2026"
            required
          >
            <MemphisInput
              id="tanggalRapor"
              name="tanggalRapor"
              defaultValue={editing?.tanggalRapor ?? "Berebes, 20 Desember 2026"}
              required
            />
          </FormField>

          <FormField
            label="Kepala LPTQ"
            htmlFor="kepalaLptq"
            required
          >
            <MemphisInput
              id="kepalaLptq"
              name="kepalaLptq"
              defaultValue={editing?.kepalaLptq ?? "Ahmad Mujahidin S.Pd.I"}
              required
            />
          </FormField>

          <FormField
            label="Kepala Sekolah / Madrasah"
            htmlFor="kepalaSekolah"
            required
          >
            <MemphisInput
              id="kepalaSekolah"
              name="kepalaSekolah"
              defaultValue={
                editing?.kepalaSekolah ?? "Nurhasan Andi Permana S.Pd.I"
              }
              required
            />
          </FormField>

          <FormField
            label="NIP Kepala Sekolah"
            htmlFor="nipKepalaSekolah"
            hint="Sesuai CSV: NIP.197604062005011002"
          >
            <MemphisInput
              id="nipKepalaSekolah"
              name="nipKepalaSekolah"
              defaultValue={
                editing?.nipKepalaSekolah ?? "NIP.197604062005011002"
              }
            />
          </FormField>
        </div>

        <div className="flex justify-end pt-2">
          <MemphisButton type="submit" variant="mint" disabled={isPending}>
            <Save className="w-4 h-4" />
            {isPending ? "Menyimpan..." : "Simpan Data Rapor"}
          </MemphisButton>
        </div>
      </form>

      {/* Daftar Semua Periode */}
      <div className="bg-white border-2 border-black rounded-xl overflow-hidden memphis-shadow">
        <div className="p-4 bg-[#FFD166] border-b-2 border-black font-bold text-sm uppercase">
          Daftar Periode Data Rapor
        </div>
        <div className="divide-y divide-gray-200">
          {configs.map((c) => (
            <div
              key={c.id}
              className="p-4 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2">
                <p className="font-bold text-sm">
                  {c.semester} — {c.tahunAjaran}
                </p>
                {c.isActive && <MemphisBadge color="mint">Aktif</MemphisBadge>}
              </div>
              <div className="flex items-center gap-2">
                <MemphisButton
                  type="button"
                  variant="blue"
                  size="sm"
                  title="Lihat Detail Data Rapor"
                  onClick={() => setViewing(c)}
                >
                  <Eye className="w-3.5 h-3.5" />
                </MemphisButton>
                <MemphisButton
                  type="button"
                  variant="white"
                  size="sm"
                  onClick={() => setEditing(c)}
                >
                  Edit
                </MemphisButton>
                {!c.isActive && (
                  <>
                    <form action={activateReportConfigAction}>
                      <input type="hidden" name="id" value={c.id} />
                      <MemphisButton type="submit" variant="blue" size="sm">
                        <Check className="w-3.5 h-3.5" />
                        Aktifkan
                      </MemphisButton>
                    </form>
                    <form action={deleteReportConfigAction}>
                      <input type="hidden" name="id" value={c.id} />
                      <MemphisButton type="submit" variant="coral" size="sm">
                        <Trash2 className="w-3.5 h-3.5" />
                      </MemphisButton>
                    </form>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <DetailModal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title={`Detail Periode Data Rapor`}
        accentColor="bg-[#FFD166]"
      >
        {viewing && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {[
              ["Semester", viewing.semester],
              ["Tahun Ajaran", viewing.tahunAjaran],
              ["Tanggal Rapor", viewing.tanggalRapor],
              ["Kepala LPTQ", viewing.kepalaLptq],
              ["Kepala Sekolah", viewing.kepalaSekolah],
              ["NIP Kepala Sekolah", viewing.nipKepalaSekolah || "-"],
              ["Status Periode", viewing.isActive ? "Aktif" : "Arsip"],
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
