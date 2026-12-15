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
    tahfidzPendapatan: number;
    tahfidzTargetSurat: number;
    tasmiTanggal: string;
    tasmiJuz: string;
    tasmiNilai: number;
    tasmiPredikat: string;
    rataRataAkhir: number;
    predikatAkhir: string;
    adabPredikat: string;
    adabCatatan: string;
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
      juz: number;
      namaSurah: string;
      nilai: number;
      predikat: string;
      keterangan: string | null;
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
          <h2 className="font-bold mb-2">B. Materi Tahfizh</h2>
          <table className="w-full border-2 border-black border-collapse">
            <thead>
              <tr className="bg-[#06D6A0] print:bg-gray-100 border-b-2 border-black">
                <th className="p-2 border-r-2 border-black w-12 text-center">
                  No
                </th>
                <th className="p-2 border-r-2 border-black text-center w-16">
                  Juz
                </th>
                <th className="p-2 border-r-2 border-black text-left">
                  Surat (Capaian Hafalan)
                </th>
                <th className="p-2 border-r-2 border-black text-center w-20">
                  Nilai
                </th>
                <th className="p-2 border-r-2 border-black text-center w-32">
                  Predikat
                </th>
                <th className="p-2 text-left">
                  Keterangan Ustadz/Ustadzah
                </th>
              </tr>
            </thead>
            <tbody>
              {report.surahItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-3 text-center text-gray-500">
                    Belum ada surat tahfidz yang dinilai.
                  </td>
                </tr>
              ) : (
                report.surahItems.map((item, idx) => (
                  <tr key={item.id} className="border-b border-black">
                    <td className="p-1.5 border-r-2 border-black text-center">
                      {idx + 1}
                    </td>
                    <td className="p-1.5 border-r-2 border-black text-center font-mono font-bold">
                      {item.juz}
                    </td>
                    <td className="p-1.5 border-r-2 border-black">
                      {item.namaSurah}
                    </td>
                    <td className="p-1.5 border-r-2 border-black text-center font-mono font-bold">
                      {item.nilai}
                    </td>
                    <td className="p-1.5 border-r-2 border-black text-center">
                      {item.predikat}
                    </td>
                    <td className="p-1.5 text-xs leading-relaxed align-top">
                      {item.keterangan || "-"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* C. Nilai Tasmi' */}
        <div className="mb-5">
          <h2 className="font-bold mb-2">C. Nilai Tasmi&apos;</h2>
          <table className="w-full border-2 border-black border-collapse">
            <thead>
              <tr className="bg-[#FFD166] print:bg-gray-100 border-b-2 border-black text-left">
                <th className="p-2 border-r-2 border-black w-40">Tanggal</th>
                <th className="p-2 border-r-2 border-black w-32">Juz</th>
                <th className="p-2 border-r-2 border-black w-32">Nilai</th>
                <th className="p-2">Predikat</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black">
                <td className="p-2 border-r-2 border-black">
                  {report.tasmiTanggal}
                </td>
                <td className="p-2 border-r-2 border-black font-mono font-bold">
                  {report.tasmiJuz}
                </td>
                <td className="p-2 border-r-2 border-black font-mono font-bold">
                  {report.tasmiNilai}
                </td>
                <td className="p-2">{report.tasmiPredikat}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* D. Nilai Tahfidz */}
        <div className="mb-5">
          <h2 className="font-bold mb-2">D. Nilai Tahfidz</h2>
          <table className="w-full border-2 border-black border-collapse">
            <thead>
              <tr className="bg-[#06D6A0] print:bg-gray-100 border-b-2 border-black text-left">
                <th className="p-2 border-r-2 border-black w-48">
                  Pendapatan / Target Surat
                </th>
                <th className="p-2 border-r-2 border-black w-32">
                  Rata-rata Tahfidz
                </th>
                <th className="p-2 border-r-2 border-black w-32">
                  Predikat Tahfidz
                </th>
                <th className="p-2 border-r-2 border-black w-32">
                  Rata-rata Akhir
                </th>
                <th className="p-2">Predikat Akhir</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black">
                <td className="p-2 border-r-2 border-black font-mono font-bold">
                  {report.tahfidzPendapatan} / {report.tahfidzTargetSurat}
                </td>
                <td className="p-2 border-r-2 border-black font-mono font-bold">
                  {report.tahfidzRataRata}
                </td>
                <td className="p-2 border-r-2 border-black">
                  {report.tahfidzPredikat}
                </td>
                <td className="p-2 border-r-2 border-black font-mono font-bold">
                  {report.rataRataAkhir}
                </td>
                <td className="p-2">{report.predikatAkhir}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* E. Adab */}
        <div className="mb-6">
          <h2 className="font-bold mb-2">E. Adab</h2>
          <table className="w-full border-2 border-black border-collapse">
            <thead>
              <tr className="bg-[#FFD166] print:bg-gray-100 border-b-2 border-black text-left">
                <th className="p-2 border-r-2 border-black w-32">Predikat</th>
                <th className="p-2">
                  Keterangan Ustadz/Ustadzah (Musyrif Halaqoh)
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black align-top">
                <td className="p-2 border-r-2 border-black text-center text-2xl font-bold font-mono">
                  {report.adabPredikat}
                </td>
                <td className="p-2 text-xs leading-relaxed">
                  {report.adabCatatan || "-"}
                </td>
              </tr>
            </tbody>
          </table>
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
