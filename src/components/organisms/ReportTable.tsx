"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye, Printer, Trash2 } from "lucide-react";
import { deleteReportAction } from "@/app/actions/report";
import { MemphisInput } from "@/components/atoms/MemphisInput";
import { MemphisButton } from "@/components/atoms/MemphisButton";
import { AdabBadge, PredikatBadge } from "@/components/molecules/StatusBadge";
import { DetailModal } from "@/components/molecules/DetailModal";

interface ReportRow {
  id: string;
  santriName: string;
  santriNisn: string;
  tingkatRombel: string;
  halaqohName: string;
  tilawahCapaianJilid: number;
  tilawahCapaianHal: number;
  tilawahNilaiAkhir: number;
  tilawahCatatan: string;
  tahfidzPendapatan: number;
  tahfidzTargetSurat: number;
  tahfidzRataRata: number;
  tahfidzPredikat: string;
  tasmiTanggal: string;
  tasmiJuz: string;
  tasmiNilai: number;
  tasmiPredikat: string;
  rataRataAkhir: number;
  predikatAkhir: string;
  absenIjin: number;
  absenSakit: number;
  absenAlfa: number;
  adabPredikat: string;
  adabCatatan: string;
}

export function ReportTable({ reports }: { reports: ReportRow[] }) {
  const [query, setQuery] = useState("");
  const [viewing, setViewing] = useState<ReportRow | null>(null);

  const filtered = reports.filter(
    (r) =>
      r.santriName.toLowerCase().includes(query.toLowerCase()) ||
      r.santriNisn.includes(query) ||
      r.halaqohName.toLowerCase().includes(query.toLowerCase())
  );

  const ranked = [...filtered].sort(
    (a, b) => b.tahfidzRataRata - a.tahfidzRataRata
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white p-4 border-2 border-black rounded-xl memphis-shadow-sm">
        <MemphisInput
          placeholder="Cari nama siswa, NISN, atau halaqoh..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="bg-white border-2 border-black rounded-xl overflow-hidden memphis-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#FFD166] border-b-2 border-black text-xs uppercase font-bold">
                <th className="p-3">Rank</th>
                <th className="p-3">Nama Siswa</th>
                <th className="p-3">Tahfidz (Rata²)</th>
                <th className="p-3">Predikat</th>
                <th className="p-3">Adab</th>
                <th className="p-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {ranked.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="p-6 text-center text-sm font-medium text-gray-500"
                  >
                    Belum ada data rapor siswa pada periode ini.
                  </td>
                </tr>
              ) : (
                ranked.map((r, idx) => (
                  <tr
                    key={r.id}
                    className="border-b border-gray-200 hover:bg-[#FFFDF0]"
                  >
                    <td className="p-3 font-mono font-bold text-center">
                      #{idx + 1}
                    </td>
                    <td className="p-3 font-bold">{r.santriName}</td>
                    <td className="p-3 font-mono font-bold">
                      {r.tahfidzRataRata}
                    </td>
                    <td className="p-3">
                      <PredikatBadge predikat={r.tahfidzPredikat} />
                    </td>
                    <td className="p-3">
                      <AdabBadge adab={r.adabPredikat} />
                    </td>
                    <td className="p-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <MemphisButton
                          type="button"
                          variant="blue"
                          size="sm"
                          title="Lihat Detail Nilai Rapor"
                          onClick={() => setViewing(r)}
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </MemphisButton>
                        <Link
                          href={`/dashboard/rapor/${r.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#06D6A0] border-2 border-black rounded-lg memphis-shadow-sm memphis-press"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          Cetak
                        </Link>
                        <form action={deleteReportAction}>
                          <input type="hidden" name="reportId" value={r.id} />
                          <MemphisButton
                            type="submit"
                            variant="coral"
                            size="sm"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </MemphisButton>
                        </form>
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
        title={`Ringkasan Rapor: ${viewing?.santriName ?? ""}`}
        accentColor="bg-[#06D6A0]"
      >
        {viewing && (
          <div className="flex flex-col gap-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-[#E0F2FE] border-2 border-black rounded-lg">
                <p className="text-xs font-bold uppercase">
                  A. Tilawah (Tartili)
                </p>
                <p className="mt-1">
                  Jilid {viewing.tilawahCapaianJilid} • Hal{" "}
                  {viewing.tilawahCapaianHal}
                </p>
                <p className="font-mono font-bold text-lg mt-1">
                  Nilai: {viewing.tilawahNilaiAkhir}
                </p>
                <p className="text-xs text-gray-700 mt-1">
                  {viewing.tilawahCatatan}
                </p>
              </div>

              <div className="p-3 bg-[#DCFCE7] border-2 border-black rounded-lg">
                <p className="text-xs font-bold uppercase">
                  B. Tahfidz &amp; C. Tasmi&apos;
                </p>
                <p className="mt-1">
                  Surat: {viewing.tahfidzPendapatan}/
                  {viewing.tahfidzTargetSurat} • Rata-rata:{" "}
                  <strong>{viewing.tahfidzRataRata}</strong> (
                  {viewing.tahfidzPredikat})
                </p>
                <p className="mt-1">
                  Tasmi&apos; (Juz {viewing.tasmiJuz}):{" "}
                  <strong>{viewing.tasmiNilai}</strong> ({viewing.tasmiPredikat}
                  )
                </p>
                <p className="mt-1 font-bold">
                  Rata-rata Akhir: {viewing.rataRataAkhir} (
                  {viewing.predikatAkhir})
                </p>
              </div>
            </div>

            <div className="p-3 bg-[#FFE4E6] border-2 border-black rounded-lg">
              <p className="text-xs font-bold uppercase">
                D. Absensi &amp; Adab
              </p>
              <p className="mt-1">
                Ijin: <strong>{viewing.absenIjin}</strong> • Sakit:{" "}
                <strong>{viewing.absenSakit}</strong> • Alfa:{" "}
                <strong>{viewing.absenAlfa}</strong> • Adab:{" "}
                <strong>{viewing.adabPredikat}</strong>
              </p>
              <p className="text-xs text-gray-700 mt-1">
                {viewing.adabCatatan}
              </p>
            </div>
          </div>
        )}
      </DetailModal>
    </div>
  );
}
