"use client";

import React, { useActionState, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import {
  addSurahScoreAction,
  deleteSurahScoreAction,
  updateSurahKeteranganAction,
  upsertReportAction,
} from "@/app/actions/report";
import type { ActionResult } from "@/app/actions/config";
import {
  ADAB_DESCRIPTIONS,
  calculatePredikat,
  TAHFIDZ_SURAH_PRESETS,
  TILAWAH_CATATAN_PRESETS,
  groupSurahByJuz,
} from "@/lib/tahfidz-utils";
import { FormField } from "@/components/molecules/FormField";
import { MemphisInput } from "@/components/atoms/MemphisInput";
import { MemphisSelect } from "@/components/atoms/MemphisSelect";
import { MemphisTextarea } from "@/components/atoms/MemphisTextarea";
import { MemphisButton } from "@/components/atoms/MemphisButton";
import { AdabBadge, PredikatBadge } from "@/components/molecules/StatusBadge";

interface SantriOption {
  id: string;
  nisn: string;
  nama: string;
  tingkatRombel: string;
  halaqohName: string;
}

export interface ExistingReportData {
  id: string;
  santriId: string;
  tilawahCapaianJilid: number;
  tilawahCapaianHal: number;
  tilawahTargetJilid: number;
  tilawahTargetHal: number;
  tilawahNilaiDasar: number;
  tilawahPoin: number;
  tilawahCatatan: string;
  tahfidzTargetSurat: number;
  tahfidzPendapatan: number;
  tahfidzPoinTarget: number;
  tahfidzJumlah: number;
  tahfidzRataRata: number;
  tahfidzPredikat: string;
  tasmiTanggal: string;
  tasmiJuz: string;
  tasmiNilai: number;
  tasmiPredikat: string;
  absenIjin: number;
  absenSakit: number;
  absenAlfa: number;
  adabPredikat: string;
  adabCatatan: string;
  surahItems: Array<{
    id: string;
    juz: number;
    namaSurah: string;
    nilai: number;
    predikat: string;
    keterangan: string;
  }>;
}

const initialState: ActionResult = {};

export function ReportInputForm({
  santris,
  configId,
  existingReports,
}: {
  santris: SantriOption[];
  configId: string;
  existingReports: ExistingReportData[];
}) {
  const [state, formAction, isPending] = useActionState(
    upsertReportAction,
    initialState
  );

  const [selectedSantriId, setSelectedSantriId] = useState(
    santris[0]?.id ?? ""
  );

  const currentExisting = existingReports.find(
    (r) => r.santriId === selectedSantriId
  );

  const [tilawahDasar, setTilawahDasar] = useState(
    currentExisting?.tilawahNilaiDasar ?? 90
  );
  const [tilawahPoin, setTilawahPoin] = useState(
    currentExisting?.tilawahPoin ?? 0
  );
  const [tilawahCatatan, setTilawahCatatan] = useState(
    currentExisting?.tilawahCatatan ?? TILAWAH_CATATAN_PRESETS[0]
  );
  const [adabPredikat, setAdabPredikat] = useState(
    currentExisting?.adabPredikat ?? "B"
  );
  const [adabCatatan, setAdabCatatan] = useState(
    currentExisting?.adabCatatan ?? ADAB_DESCRIPTIONS.B
  );

  // State untuk melacak juz dari surat yang dipilih di panel tambah surat cepat
  const [quickSurahJuz, setQuickSurahJuz] = useState(30);

  // State untuk melacak juz dari surat yang dipilih di form utama (opsional)
  const [mainSurahJuz, setMainSurahJuz] = useState(30);

  const handleSantriChange = (newId: string) => {
    setSelectedSantriId(newId);
    const found = existingReports.find((r) => r.santriId === newId);
    setTilawahDasar(found?.tilawahNilaiDasar ?? 90);
    setTilawahPoin(found?.tilawahPoin ?? 0);
    setTilawahCatatan(found?.tilawahCatatan ?? TILAWAH_CATATAN_PRESETS[0]);
    const nextAdab = found?.adabPredikat ?? "B";
    setAdabPredikat(nextAdab);
    setAdabCatatan(found?.adabCatatan ?? ADAB_DESCRIPTIONS[nextAdab] ?? "");
  };

  const tilawahAkhir = tilawahDasar + tilawahPoin;

  return (
    <div className="flex flex-col gap-6">
      <form
        action={formAction}
        key={selectedSantriId}
        className="bg-white border-2 border-black rounded-xl p-6 memphis-shadow flex flex-col gap-6"
      >
        <input type="hidden" name="configId" value={configId} />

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

        {/* Pilih Siswa */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-[#FFF3C4] border-2 border-black rounded-xl">
          <div className="flex-1 min-w-[260px]">
            <FormField label="Pilih Siswa" htmlFor="santriId" required>
              <MemphisSelect
                id="santriId"
                name="santriId"
                value={selectedSantriId}
                onChange={(e) => handleSantriChange(e.target.value)}
                required
              >
                {santris.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nama} ({s.nisn}) — {s.tingkatRombel}
                  </option>
                ))}
              </MemphisSelect>
            </FormField>
          </div>

          {currentExisting && (
            <div className="flex flex-wrap items-center gap-3">
              <PredikatBadge predikat={currentExisting.tahfidzPredikat} />
              <AdabBadge adab={adabPredikat} />
            </div>
          )}
        </div>

        {/* A. Tilawah (Tartili) */}
        <div className="p-4 bg-[#E0F2FE] border-2 border-black rounded-xl flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold uppercase tracking-wider">
              A. Tilawah (Tartili)
            </h3>
            <span className="px-3 py-1 bg-white border-2 border-black rounded-lg text-xs font-bold font-mono">
              Nilai Akhir Tilawah: {tilawahAkhir}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            <FormField label="Capaian Jilid" htmlFor="tilawahCapaianJilid">
              <MemphisInput
                id="tilawahCapaianJilid"
                name="tilawahCapaianJilid"
                type="number"
                defaultValue={currentExisting?.tilawahCapaianJilid ?? 1}
              />
            </FormField>
            <FormField label="Capaian Hal" htmlFor="tilawahCapaianHal">
              <MemphisInput
                id="tilawahCapaianHal"
                name="tilawahCapaianHal"
                type="number"
                defaultValue={currentExisting?.tilawahCapaianHal ?? 1}
              />
            </FormField>
            <FormField label="Target Jilid" htmlFor="tilawahTargetJilid">
              <MemphisInput
                id="tilawahTargetJilid"
                name="tilawahTargetJilid"
                type="number"
                defaultValue={currentExisting?.tilawahTargetJilid ?? 2}
              />
            </FormField>
            <FormField label="Target Hal" htmlFor="tilawahTargetHal">
              <MemphisInput
                id="tilawahTargetHal"
                name="tilawahTargetHal"
                type="number"
                defaultValue={currentExisting?.tilawahTargetHal ?? 1}
              />
            </FormField>
            <FormField label="Nilai Dasar" htmlFor="tilawahNilaiDasar">
              <MemphisInput
                id="tilawahNilaiDasar"
                name="tilawahNilaiDasar"
                type="number"
                min={0}
                max={100}
                value={tilawahDasar}
                onChange={(e) => setTilawahDasar(Number(e.target.value))}
              />
            </FormField>
            <FormField
              label="Poin (-)(+)"
              htmlFor="tilawahPoin"
              hint="±10 per jilid"
            >
              <MemphisInput
                id="tilawahPoin"
                name="tilawahPoin"
                type="number"
                value={tilawahPoin}
                onChange={(e) => setTilawahPoin(Number(e.target.value))}
              />
            </FormField>
          </div>

          <FormField label="Catatan Tilawah" htmlFor="tilawahCatatan">
            <MemphisTextarea
              id="tilawahCatatan"
              name="tilawahCatatan"
              rows={2}
              value={tilawahCatatan}
              onChange={(e) => setTilawahCatatan(e.target.value)}
            />
          </FormField>
        </div>

        {/* B. Nilai Tahfidz */}
        <div className="p-4 bg-[#DCFCE7] border-2 border-black rounded-xl flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold uppercase tracking-wider">
              B. Nilai Tahfidz (Target &amp; Tambah Surat)
            </h3>
            {currentExisting && (
              <span className="px-3 py-1 bg-white border-2 border-black rounded-lg text-xs font-bold font-mono">
                Pendapatan: {currentExisting.tahfidzPendapatan}/
                {currentExisting.tahfidzTargetSurat} • Rata-rata:{" "}
                {currentExisting.tahfidzRataRata} (
                {currentExisting.tahfidzPredikat})
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <FormField label="Target Surat" htmlFor="tahfidzTargetSurat">
              <MemphisInput
                id="tahfidzTargetSurat"
                name="tahfidzTargetSurat"
                type="number"
                min={1}
                defaultValue={currentExisting?.tahfidzTargetSurat ?? 12}
              />
            </FormField>
            <FormField label="Poin Target" htmlFor="tahfidzPoinTarget">
              <MemphisInput
                id="tahfidzPoinTarget"
                name="tahfidzPoinTarget"
                type="number"
                defaultValue={currentExisting?.tahfidzPoinTarget ?? 100}
              />
            </FormField>
            <FormField label="Tambah Surat (Opsional)" htmlFor="newSurahNama">
              <MemphisSelect
                id="newSurahNama"
                name="newSurahNama"
                onChange={(e) => {
                  const found = TAHFIDZ_SURAH_PRESETS.find(
                    (s) => s.nama === e.target.value
                  );
                  if (found) setMainSurahJuz(found.juz);
                }}
              >
                <option value="">-- Pilih Surat --</option>
                {groupSurahByJuz(TAHFIDZ_SURAH_PRESETS).map(({ juz, surahs }) => (
                  <optgroup key={juz} label={`Juz ${juz}`}>
                    {surahs.map((s) => (
                      <option key={s.nama} value={s.nama}>
                        {s.nama}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </MemphisSelect>
              <input type="hidden" name="newSurahJuz" value={mainSurahJuz} />
            </FormField>
            <FormField label="Nilai Surat Baru" htmlFor="newSurahNilai">
              <MemphisInput
                id="newSurahNilai"
                name="newSurahNilai"
                type="number"
                min={0}
                max={100}
                defaultValue={90}
              />
            </FormField>
          </div>

          <FormField
            label="Keterangan Surat Baru (dari Ustadz/Ustadzah)"
            htmlFor="newSurahKeterangan"
            hint="Catatan musyrif halaqoh untuk surat yang dipilih, tampil di rapor"
          >
            <MemphisTextarea
              id="newSurahKeterangan"
              name="newSurahKeterangan"
              rows={2}
              placeholder="Contoh: Hafalan lancar, perlu dijaga kestabilan makhraj huruf."
            />
          </FormField>
        </div>

        {/* C. Nilai Tasmi' */}
        <div className="p-4 bg-[#F3E8FF] border-2 border-black rounded-xl flex flex-col gap-3">
          <h3 className="text-sm font-bold uppercase tracking-wider">
            C. Nilai Tasmi&apos;
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FormField label="Tanggal Tasmi'" htmlFor="tasmiTanggal">
              <MemphisInput
                id="tasmiTanggal"
                name="tasmiTanggal"
                placeholder="20 Desember 2026"
                defaultValue={currentExisting?.tasmiTanggal ?? "-"}
              />
            </FormField>
            <FormField label="Juz Tasmi'" htmlFor="tasmiJuz">
              <MemphisInput
                id="tasmiJuz"
                name="tasmiJuz"
                defaultValue={currentExisting?.tasmiJuz ?? "30"}
              />
            </FormField>
            <FormField label="Nilai Tasmi' (0-100)" htmlFor="tasmiNilai">
              <MemphisInput
                id="tasmiNilai"
                name="tasmiNilai"
                type="number"
                min={0}
                max={100}
                defaultValue={currentExisting?.tasmiNilai ?? 0}
              />
            </FormField>
          </div>
        </div>

        {/* Absensi & Adab */}
        <div className="p-4 bg-[#FFE4E6] border-2 border-black rounded-xl flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wider">
            D. Absensi (Ijin, Sakit, Alfa) &amp; Adab (SB / B / PB)
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <FormField label="Ijin" htmlFor="absenIjin">
              <MemphisInput
                id="absenIjin"
                name="absenIjin"
                type="number"
                min={0}
                defaultValue={currentExisting?.absenIjin ?? 0}
              />
            </FormField>
            <FormField label="Sakit" htmlFor="absenSakit">
              <MemphisInput
                id="absenSakit"
                name="absenSakit"
                type="number"
                min={0}
                defaultValue={currentExisting?.absenSakit ?? 0}
              />
            </FormField>
            <FormField label="Alfa" htmlFor="absenAlfa">
              <MemphisInput
                id="absenAlfa"
                name="absenAlfa"
                type="number"
                min={0}
                defaultValue={currentExisting?.absenAlfa ?? 0}
              />
            </FormField>
            <FormField label="Predikat Adab" htmlFor="adabPredikat">
              <MemphisSelect
                id="adabPredikat"
                name="adabPredikat"
                value={adabPredikat}
                onChange={(e) => {
                  const val = e.target.value;
                  setAdabPredikat(val);
                  setAdabCatatan(ADAB_DESCRIPTIONS[val] ?? "-");
                }}
              >
                <option value="SB">SB — Sangat Baik</option>
                <option value="B">B — Baik</option>
                <option value="PB">PB — Perlu Bimbingan</option>
                <option value="-">- (Belum Dinilai)</option>
              </MemphisSelect>
            </FormField>
          </div>

          <FormField label="Catatan Adab" htmlFor="adabCatatan">
            <MemphisTextarea
              id="adabCatatan"
              name="adabCatatan"
              rows={2}
              value={adabCatatan}
              onChange={(e) => setAdabCatatan(e.target.value)}
            />
          </FormField>
        </div>

        <div className="flex justify-end">
          <MemphisButton type="submit" variant="mint" disabled={isPending}>
            <Save className="w-4 h-4" />
            {isPending ? "Menyimpan..." : "Simpan Semua Nilai Siswa"}
          </MemphisButton>
        </div>
      </form>

      {/* Daftar Surat yang Sudah Dinilai untuk Siswa Terpilih */}
      {currentExisting && (
        <div className="bg-white border-2 border-black rounded-xl p-5 memphis-shadow flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold">
              Rincian Nilai Per-Surat (Tahfidz)
            </h3>
            <span className="text-xs font-mono font-bold">
              Total Nilai Surat: {currentExisting.tahfidzJumlah} • Rata-rata:{" "}
              {currentExisting.tahfidzRataRata} (
              {calculatePredikat(currentExisting.tahfidzRataRata)})
            </span>
          </div>

          <form
            action={addSurahScoreAction}
            className="flex flex-wrap items-end gap-3 p-3 bg-[#FFFDF0] border-2 border-black rounded-lg"
          >
            <input type="hidden" name="reportId" value={currentExisting.id} />
            <div className="flex-1 min-w-[200px]">
              <FormField label="Tambah Surat" htmlFor="quickSurah">
                <MemphisSelect
                  id="quickSurah"
                  name="namaSurah"
                  required
                  onChange={(e) => {
                    const found = TAHFIDZ_SURAH_PRESETS.find(
                      (s) => s.nama === e.target.value
                    );
                    if (found) setQuickSurahJuz(found.juz);
                  }}
                >
                  <option value="">-- Pilih Surat --</option>
                  {groupSurahByJuz(TAHFIDZ_SURAH_PRESETS).map(({ juz, surahs }) => (
                    <optgroup key={juz} label={`Juz ${juz}`}>
                      {surahs.map((s) => (
                        <option key={s.nama} value={s.nama}>
                          {s.nama}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </MemphisSelect>
                <input type="hidden" name="juz" value={quickSurahJuz} />
              </FormField>
            </div>
            <div className="w-28">
              <FormField label="Nilai" htmlFor="quickNilai">
                <MemphisInput
                  id="quickNilai"
                  name="nilai"
                  type="number"
                  min={0}
                  max={100}
                  defaultValue={90}
                  required
                />
              </FormField>
            </div>
            <div className="flex-1 min-w-[240px]">
              <FormField
                label="Keterangan (dari Ustadz/Ustadzah)"
                htmlFor="quickKeterangan"
              >
                <MemphisTextarea
                  id="quickKeterangan"
                  name="keterangan"
                  rows={2}
                  placeholder="Catatan musyrif halaqoh untuk surat ini, tampil di rapor."
                />
              </FormField>
            </div>
            <MemphisButton type="submit" variant="yellow" size="md">
              <Plus className="w-4 h-4" />
              Tambah
            </MemphisButton>
          </form>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#FFD166] border-b-2 border-black text-xs uppercase font-bold">
                  <th className="p-2.5">No</th>
                  <th className="p-2.5">Juz</th>
                  <th className="p-2.5">Nama Surat</th>
                  <th className="p-2.5">Nilai</th>
                  <th className="p-2.5">Predikat</th>
                  <th className="p-2.5">Keterangan Ustadz/Ustadzah</th>
                  <th className="p-2.5 text-right">Hapus</th>
                </tr>
              </thead>
              <tbody>
                {currentExisting.surahItems.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="p-4 text-center text-gray-500 text-xs"
                    >
                      Belum ada nilai surat tahfidz yang ditambahkan.
                    </td>
                  </tr>
                ) : (
                  currentExisting.surahItems.map((item, idx) => (
                    <tr key={item.id} className="border-b border-gray-200 align-top">
                      <td className="p-2.5 font-mono text-xs">{idx + 1}</td>
                      <td className="p-2.5 font-mono font-bold">{item.juz}</td>
                      <td className="p-2.5 font-bold">{item.namaSurah}</td>
                      <td className="p-2.5 font-mono font-bold">{item.nilai}</td>
                      <td className="p-2.5">
                        <PredikatBadge predikat={item.predikat} />
                      </td>
                      <td className="p-2.5">
                        <form
                          action={updateSurahKeteranganAction}
                          className="flex items-end gap-2"
                        >
                          <input type="hidden" name="scoreId" value={item.id} />
                          <input
                            type="hidden"
                            name="reportId"
                            value={currentExisting.id}
                          />
                          <div className="flex-1">
                            <MemphisTextarea
                              aria-label={`Keterangan ${item.namaSurah}`}
                              name="keterangan"
                              rows={2}
                              defaultValue={item.keterangan}
                              placeholder="Catatan musyrif untuk surat ini..."
                            />
                          </div>
                          <MemphisButton type="submit" variant="mint" size="sm">
                            <Save className="w-3.5 h-3.5" />
                          </MemphisButton>
                        </form>
                      </td>
                      <td className="p-2.5 text-right">
                        <form action={deleteSurahScoreAction}>
                          <input type="hidden" name="scoreId" value={item.id} />
                          <input
                            type="hidden"
                            name="reportId"
                            value={currentExisting.id}
                          />
                          <MemphisButton
                            type="submit"
                            variant="coral"
                            size="sm"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </MemphisButton>
                        </form>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
