"use client";

import React, { useActionState, useState } from "react";
import { Eye, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { deleteSantriAction, upsertSantriAction } from "@/app/actions/santri";
import type { ActionResult } from "@/app/actions/config";
import { FormField } from "@/components/molecules/FormField";
import { DetailModal } from "@/components/molecules/DetailModal";
import { SantriImportExport } from "@/components/organisms/SantriImportExport";
import { MemphisInput } from "@/components/atoms/MemphisInput";
import { MemphisSelect } from "@/components/atoms/MemphisSelect";
import { MemphisButton } from "@/components/atoms/MemphisButton";
import { MemphisBadge } from "@/components/atoms/MemphisBadge";

export interface SantriItem {
  id: string;
  nisn: string;
  nama: string;
  nik: string | null;
  tempatLahir: string | null;
  tanggalLahir: string | null;
  tingkatRombel: string;
  umur: string | null;
  status: string;
  jenisKelamin: string;
  alamat: string | null;
  noTelepon: string | null;
  kebutuhanKhusus: string | null;
  disabilitas: string | null;
  nomorKipPip: string | null;
  namaAyah: string | null;
  namaIbu: string | null;
  namaWali: string | null;
  halaqoh: { id: string; nama: string } | null;
}

interface HalaqohOption {
  id: string;
  nama: string;
}

const initialState: ActionResult = {};

export function SantriManager({
  santris,
  halaqohs,
  canManage,
}: {
  santris: SantriItem[];
  halaqohs: HalaqohOption[];
  canManage: boolean;
}) {
  const [state, formAction, isPending] = useActionState(
    upsertSantriAction,
    initialState
  );
  const [editing, setEditing] = useState<SantriItem | null>(null);
  const [viewing, setViewing] = useState<SantriItem | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = santris.filter(
    (s) =>
      s.nama.toLowerCase().includes(search.toLowerCase()) ||
      s.nisn.includes(search) ||
      s.tingkatRombel.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <SantriImportExport santris={santris} canManage={canManage} />

      {canManage && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="w-full sm:w-80">
            <MemphisInput
              placeholder="Cari nama siswa, NISN, atau rombel..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <MemphisButton
            type="button"
            variant={showForm ? "white" : "mint"}
            onClick={() => {
              setEditing(null);
              setShowForm(!showForm);
            }}
          >
            {showForm ? (
              <>
                <X className="w-4 h-4" />
                Tutup Form
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Tambah Data Siswa
              </>
            )}
          </MemphisButton>
        </div>
      )}

      {canManage && (showForm || editing) && (
        <form
          action={formAction}
          key={editing?.id ?? "new"}
          className="bg-white border-2 border-black rounded-xl p-5 memphis-shadow flex flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">
              {editing ? `Edit Siswa: ${editing.nama}` : "Tambah Data Siswa (17 Kolom CSV)"}
            </h2>
            {editing && (
              <MemphisButton
                type="button"
                variant="white"
                size="sm"
                onClick={() => {
                  setEditing(null);
                  setShowForm(false);
                }}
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
            <FormField label="Nama Lengkap" htmlFor="nama" required>
              <MemphisInput
                id="nama"
                name="nama"
                defaultValue={editing?.nama ?? ""}
                required
              />
            </FormField>

            <FormField label="NISN" htmlFor="nisn" required>
              <MemphisInput
                id="nisn"
                name="nisn"
                defaultValue={editing?.nisn ?? ""}
                required
              />
            </FormField>

            <FormField label="NIK" htmlFor="nik">
              <MemphisInput
                id="nik"
                name="nik"
                defaultValue={editing?.nik ?? ""}
              />
            </FormField>

            <FormField label="Tempat Lahir" htmlFor="tempatLahir">
              <MemphisInput
                id="tempatLahir"
                name="tempatLahir"
                defaultValue={editing?.tempatLahir ?? ""}
              />
            </FormField>

            <FormField label="Tanggal Lahir" htmlFor="tanggalLahir">
              <MemphisInput
                id="tanggalLahir"
                name="tanggalLahir"
                type="date"
                defaultValue={editing?.tanggalLahir ?? ""}
              />
            </FormField>

            <FormField label="Tingkat - Rombel" htmlFor="tingkatRombel" required>
              <MemphisInput
                id="tingkatRombel"
                name="tingkatRombel"
                placeholder="Kelas 1 - kelas 1 A"
                defaultValue={editing?.tingkatRombel ?? "Kelas 1 - kelas 1 A"}
                required
              />
            </FormField>

            <FormField label="Umur" htmlFor="umur">
              <MemphisInput
                id="umur"
                name="umur"
                placeholder="7 th, 6 bln"
                defaultValue={editing?.umur ?? ""}
              />
            </FormField>

            <FormField label="Status" htmlFor="status">
              <MemphisSelect
                id="status"
                name="status"
                defaultValue={editing?.status ?? "Aktif"}
              >
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">Nonaktif</option>
                <option value="Lulus">Lulus</option>
              </MemphisSelect>
            </FormField>

            <FormField label="Jenis Kelamin" htmlFor="jenisKelamin">
              <MemphisSelect
                id="jenisKelamin"
                name="jenisKelamin"
                defaultValue={editing?.jenisKelamin ?? "Laki-laki"}
              >
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </MemphisSelect>
            </FormField>

            <FormField label="Halaqoh" htmlFor="halaqohId">
              <MemphisSelect
                id="halaqohId"
                name="halaqohId"
                defaultValue={editing?.halaqoh?.id ?? ""}
              >
                <option value="">-- Pilih Halaqoh --</option>
                {halaqohs.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.nama}
                  </option>
                ))}
              </MemphisSelect>
            </FormField>

            <FormField label="No Telepon" htmlFor="noTelepon">
              <MemphisInput
                id="noTelepon"
                name="noTelepon"
                defaultValue={editing?.noTelepon ?? ""}
              />
            </FormField>

            <FormField label="Nomor KIP/PIP" htmlFor="nomorKipPip">
              <MemphisInput
                id="nomorKipPip"
                name="nomorKipPip"
                defaultValue={editing?.nomorKipPip ?? ""}
              />
            </FormField>

            <FormField label="Kebutuhan Khusus" htmlFor="kebutuhanKhusus">
              <MemphisInput
                id="kebutuhanKhusus"
                name="kebutuhanKhusus"
                defaultValue={editing?.kebutuhanKhusus ?? "Tidak Ada"}
              />
            </FormField>

            <FormField label="Disabilitas" htmlFor="disabilitas">
              <MemphisInput
                id="disabilitas"
                name="disabilitas"
                defaultValue={editing?.disabilitas ?? "Tidak Ada"}
              />
            </FormField>

            <FormField label="Nama Ayah Kandung" htmlFor="namaAyah">
              <MemphisInput
                id="namaAyah"
                name="namaAyah"
                defaultValue={editing?.namaAyah ?? ""}
              />
            </FormField>

            <FormField label="Nama Ibu Kandung" htmlFor="namaIbu">
              <MemphisInput
                id="namaIbu"
                name="namaIbu"
                defaultValue={editing?.namaIbu ?? ""}
              />
            </FormField>

            <FormField label="Nama Wali" htmlFor="namaWali">
              <MemphisInput
                id="namaWali"
                name="namaWali"
                defaultValue={editing?.namaWali ?? ""}
              />
            </FormField>

            <div className="md:col-span-3">
              <FormField label="Alamat Lengkap" htmlFor="alamat">
                <MemphisInput
                  id="alamat"
                  name="alamat"
                  defaultValue={editing?.alamat ?? ""}
                />
              </FormField>
            </div>
          </div>

          <div className="flex justify-end">
            <MemphisButton type="submit" variant="mint" disabled={isPending}>
              <Save className="w-4 h-4" />
              {isPending
                ? "Menyimpan..."
                : editing
                  ? "Simpan Perubahan Siswa"
                  : "Simpan Siswa Baru"}
            </MemphisButton>
          </div>
        </form>
      )}

      <div className="bg-white border-2 border-black rounded-xl overflow-hidden memphis-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#FFD166] border-b-2 border-black text-xs uppercase font-bold">
                <th className="p-3">No</th>
                <th className="p-3">Nama Lengkap</th>
                <th className="p-3">NISN</th>
                <th className="p-3">Rombel</th>
                <th className="p-3">Halaqoh</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="p-6 text-center text-sm font-medium text-gray-500"
                  >
                    Belum ada data siswa.
                  </td>
                </tr>
              ) : (
                filtered.map((s, idx) => (
                  <tr
                    key={s.id}
                    className="border-b border-gray-200 hover:bg-[#FFFDF0]"
                  >
                    <td className="p-3 font-mono text-xs">{idx + 1}</td>
                    <td className="p-3 font-bold">{s.nama}</td>
                    <td className="p-3 font-mono text-xs text-gray-700">
                      {s.nisn}
                    </td>
                    <td className="p-3 text-xs font-medium">
                      {s.tingkatRombel}
                    </td>
                    <td className="p-3">
                      <MemphisBadge color="lilac">
                        {s.halaqoh?.nama ?? "Belum Diatur"}
                      </MemphisBadge>
                    </td>
                    <td className="p-3">
                      <MemphisBadge color="mint">{s.status}</MemphisBadge>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <MemphisButton
                          type="button"
                          variant="blue"
                          size="sm"
                          title="Lihat Detail Siswa"
                          onClick={() => setViewing(s)}
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </MemphisButton>
                        {canManage && (
                          <>
                            <MemphisButton
                              type="button"
                              variant="white"
                              size="sm"
                              title="Edit Siswa"
                              onClick={() => {
                                setEditing(s);
                                setShowForm(true);
                              }}
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </MemphisButton>
                            <form action={deleteSantriAction}>
                              <input type="hidden" name="id" value={s.id} />
                              <MemphisButton
                                type="submit"
                                variant="coral"
                                size="sm"
                                title="Hapus Siswa"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </MemphisButton>
                            </form>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DetailModal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title={`Detail Data Siswa: ${viewing?.nama ?? ""}`}
        accentColor="bg-[#06D6A0]"
      >
        {viewing && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {[
              ["Nama Lengkap", viewing.nama],
              ["NISN", viewing.nisn],
              ["NIK", viewing.nik ?? "-"],
              [
                "Tempat / Tgl Lahir",
                `${viewing.tempatLahir ?? "-"}, ${viewing.tanggalLahir ?? "-"}`,
              ],
              ["Tingkat - Rombel", viewing.tingkatRombel],
              ["Umur", viewing.umur ?? "-"],
              ["Status", viewing.status],
              ["Jenis Kelamin", viewing.jenisKelamin],
              ["Halaqoh", viewing.halaqoh?.nama ?? "Belum Diatur"],
              ["No Telepon", viewing.noTelepon ?? "-"],
              ["Kebutuhan Khusus", viewing.kebutuhanKhusus ?? "-"],
              ["Disabilitas", viewing.disabilitas ?? "-"],
              ["Nomor KIP/PIP", viewing.nomorKipPip ?? "-"],
              ["Nama Ayah Kandung", viewing.namaAyah ?? "-"],
              ["Nama Ibu Kandung", viewing.namaIbu ?? "-"],
              ["Nama Wali", viewing.namaWali ?? "-"],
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
            <div className="sm:col-span-2 p-2.5 bg-[#FFFDF5] border border-black rounded-lg">
              <p className="text-[11px] font-bold uppercase text-gray-500">
                Alamat Lengkap
              </p>
              <p className="font-medium mt-0.5">{viewing.alamat ?? "-"}</p>
            </div>
          </div>
        )}
      </DetailModal>
    </div>
  );
}
