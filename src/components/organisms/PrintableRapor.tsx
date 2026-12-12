"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { MemphisButton } from "@/components/atoms/MemphisButton";

interface PrintableRaporProps {
  report: {
    id: string;
    tilawahCapaianJilid: number;
    tilawahCapaianHal: number;
    tilawahCatatan: string;
    tahfidzRataRata: number;
    tahfidzPredikat: string;
    tasmiTanggal: string;
    tasmiJuz: string;
    tasmiNilai: number;
    tasmiPredikat: string;
    rataRataAkhir: number;
    predikatAkhir: string;
    adabPredikat: string;
    santri: {
      nisn: string;
      nama: string;
      tingkatRombel: string;
    };
    halaqoh: {
      nama: string;
      ustadz: { name: string } | null;
    } | null;
    config: {
      semester: string;
      tahunAjaran: string;
      tanggalRapor: string;
      kepalaLptq: string;
      kepalaSekolah: string;
      nipKepalaSekolah: string;
    };
    surahItems: Array<{
      id: string;
      urutan: number;
      juz: number;
      namaSurah: string;
      nilai: number;
      predikat: string;
    }>;
  };
}

export function PrintableRapor({ report }: PrintableRaporProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/dashboard/rapor"
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border-2 border-black rounded-lg text-sm font-bold memphis-shadow-sm memphis-press"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Daftar Rapor
        </Link>

        <MemphisButton
          type="button"
          variant="yellow"
          onClick={() => window.print()}
        >
          <Printer className="w-4 h-4" />
          Cetak / Simpan PDF
        </MemphisButton>
      </div>

      {/* Format Persis Sheet Rapor CSV */}
      <article className="print-only-card bg-white border-[3px] border-black rounded-2xl p-6 sm:p-10 memphis-shadow-lg max-w-4xl mx-auto w-full text-sm">
        {/* Keterangan Sekolah */}
        <div className="mb-4">
          <Image
            src="/template_keterangan_sekolah.png"
            alt="Keterangan Sekolah"
            width={1200}
            height={300}
            className="w-full h-auto"
            priority
          />
        </div>

        <div className="border-b-[3px] border-black pb-3 mb-5 text-center">
          <h1 className="text-lg sm:text-xl font-bold uppercase tracking-wide">
            LAPORAN HASIL PENILAIAN AKHIR SEMESTER
          </h1>
        </div>

        {/* Identitas Siswa */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          <table className="w-full">
            <tbody>
              <tr>
                <td className="py-1 font-semibold w-28">Nama</td>
                <td className="py-1 font-bold">: {report.santri.nama}</td>
              </tr>
              <tr>
                <td className="py-1 font-semibold">NISN</td>
                <td className="py-1 font-mono">: {report.santri.nisn}</td>
              </tr>
              <tr>
                <td className="py-1 font-semibold">Kelas</td>
                <td className="py-1">: {report.santri.tingkatRombel}</td>
              </tr>
            </tbody>
          </table>

          <table className="w-full">
            <tbody>
              <tr>
                <td className="py-1 font-semibold w-32">Semester</td>
                <td className="py-1">: {report.config.semester}</td>
              </tr>
              <tr>
                <td className="py-1 font-semibold">Tahun Ajaran</td>
                <td className="py-1">: {report.config.tahunAjaran}</td>
              </tr>
              <tr>
                <td className="py-1 font-semibold">Nama Halaqoh</td>
                <td className="py-1">: {report.halaqoh?.nama ?? "-"}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* A. Kemampuan Tilawah (Al-Qur'an/Tartili) */}
        <div className="mb-5">
          <h2 className="font-bold mb-2">
            A. Kemampuan Tilawah (Al-Qur&apos;an/Tartili)
          </h2>
          <table className="w-full border-2 border-black border-collapse">
            <thead>
              <tr className="bg-[#FFD166] print:bg-gray-100 border-b-2 border-black">
                <th className="p-2 border-r-2 border-black w-12 text-center">
                  No.
                </th>
                <th className="p-2 border-r-2 border-black text-left">
                  Capaian
                </th>
                <th className="p-2 border-r-2 border-black text-center w-24">
                  Hasil
                </th>
                <th className="p-2 text-left">Catatan</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black">
                <td className="p-2 border-r-2 border-black text-center">1</td>
                <td className="p-2 border-r-2 border-black">Juz/Jilid Ke</td>
                <td className="p-2 border-r-2 border-black text-center font-mono font-bold">
                  {report.tilawahCapaianJilid}
                </td>
                <td rowSpan={2} className="p-2 align-top text-xs leading-relaxed">
                  {report.tilawahCatatan}
                </td>
              </tr>
              <tr>
                <td className="p-2 border-r-2 border-black text-center">2</td>
                <td className="p-2 border-r-2 border-black">
                  Surat/Halaman Ke
                </td>
                <td className="p-2 border-r-2 border-black text-center font-mono font-bold">
                  {report.tilawahCapaianHal}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* B. Materi Tahfizh */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-bold">B. Materi Tahfizh</h2>
            <span className="font-bold text-xs">
              JUZ : {report.tasmiJuz || "30"}
            </span>
          </div>
          <table className="w-full border-2 border-black border-collapse">
            <thead>
              <tr className="bg-[#06D6A0] print:bg-gray-100 border-b-2 border-black">
                <th className="p-2 border-r-2 border-black w-12 text-center">
                  No
                </th>
                <th className="p-2 border-r-2 border-black text-left">
                  Surat (Capaian Hafalan)
                </th>
                <th className="p-2 border-r-2 border-black text-center w-20">
                  Nilai
                </th>
                <th className="p-2 text-center w-36">Predikat</th>
              </tr>
            </thead>
            <tbody>
              {report.surahItems.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-3 text-center text-gray-500">
                    Belum ada surat tahfidz yang dinilai.
                  </td>
                </tr>
              ) : (
                report.surahItems.map((item, idx) => (
                  <tr key={item.id} className="border-b border-black">
                    <td className="p-1.5 border-r-2 border-black text-center">
                      {idx + 1}
                    </td>
                    <td className="p-1.5 border-r-2 border-black">
                      {item.namaSurah}
                    </td>
                    <td className="p-1.5 border-r-2 border-black text-center font-mono font-bold">
                      {item.nilai}
                    </td>
                    <td className="p-1.5 text-center">{item.predikat}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* C. TASMI' & Rekap */}
        <div className="mb-6">
          <h2 className="font-bold mb-2">C. TASMI&apos;</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-2 border-black p-3 rounded-lg">
            <div>
              <p>
                Tanggal: <strong>{report.tasmiTanggal}</strong>
              </p>
              <p>
                Juz: <strong>{report.tasmiJuz}</strong>
              </p>
              <p>
                Nilai: <strong>{report.tasmiNilai}</strong>
              </p>
              <p>
                Predikat: <strong>{report.tasmiPredikat}</strong>
              </p>
            </div>
            <div className="flex flex-col justify-center sm:items-center border-t sm:border-t-0 sm:border-l border-black pt-2 sm:pt-0 sm:pl-3">
              <p>
                Nilai Tahfidz: <strong>{report.tahfidzRataRata}</strong>
              </p>
              <p>
                Nilai Tasmi&apos;: <strong>{report.tasmiNilai}</strong>
              </p>
              <p>
                Rata-rata: <strong>{report.rataRataAkhir}</strong>
              </p>
              <p>
                Predikat: <strong>{report.predikatAkhir}</strong>
              </p>
            </div>
            <div className="flex flex-col justify-center sm:items-center border-t sm:border-t-0 sm:border-l border-black pt-2 sm:pt-0 sm:pl-3">
              <p className="text-xs uppercase font-bold">Adab</p>
              <p className="text-2xl font-bold font-mono">
                {report.adabPredikat}
              </p>
            </div>
          </div>
        </div>

        {/* Tanggal & 4 Tanda Tangan sesuai CSV */}
        <div className="text-right font-medium mb-4">
          {report.config.tanggalRapor}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-xs sm:text-sm pt-2 mb-6">
          <div>
            <p className="font-medium">Kepala Madrasah,</p>
            <div className="h-16" />
            <p className="font-bold underline">{report.config.kepalaSekolah}</p>
            <p className="text-xs font-mono">
              {report.config.nipKepalaSekolah}
            </p>
          </div>
          <div>
            <p className="font-medium">Kepala LPTQ,</p>
            <div className="h-16" />
            <p className="font-bold underline">{report.config.kepalaLptq}</p>
          </div>
          <div>
            <p className="font-medium">Guru Tahfiz,</p>
            <div className="h-16" />
            <p className="font-bold underline">
              {report.halaqoh?.ustadz?.name ?? report.halaqoh?.nama ?? "-"}
            </p>
          </div>
          <div>
            <p className="font-medium">Orang Tua/Wali,</p>
            <div className="h-16" />
            <p className="font-bold">(__________________)</p>
          </div>
        </div>

        {/* Keterangan Predikat Penilaian Tahfidz */}
        <div className="border-t-2 border-dashed border-gray-400 pt-3 text-xs text-gray-700">
          <p className="font-bold mb-1">
            Keterangan Predikat Penilaian Tahfidz:
          </p>
          <p>
            <strong>Mumtaz (90–100):</strong> Hafalan sangat lancar, makhrajul
            huruf tepat, tajwid sangat baik. •{" "}
            <strong>Jayyid Jiddan (80–89):</strong> Hafalan lancar, makhrajul
            huruf &amp; tajwid baik. • <strong>Jayyid (70–79):</strong> Hafalan
            cukup baik, perlu peningkatan rutin. •{" "}
            <strong>Maqbul (&lt;70):</strong> Perlu bimbingan dan pengulangan
            intensif.
          </p>
        </div>
      </article>
    </div>
  );
}
