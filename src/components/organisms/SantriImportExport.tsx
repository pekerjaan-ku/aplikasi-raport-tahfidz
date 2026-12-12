"use client";

import React, { useRef, useState, useTransition } from "react";
import * as XLSX from "xlsx";
import { Download, FileSpreadsheet, HelpCircle, Upload } from "lucide-react";
import {
  importSantriAction,
  type ImportSantriRow,
} from "@/app/actions/santri";
import type { SantriItem } from "@/components/organisms/SantriManager";
import { MemphisButton } from "@/components/atoms/MemphisButton";
import { DetailModal } from "@/components/molecules/DetailModal";

const EXPORT_HEADERS = [
  "No",
  "Nama Lengkap",
  "NISN",
  "NIK",
  "Tempat Lahir",
  "Tanggal Lahir",
  "Tingkat - Rombel",
  "Umur",
  "Status",
  "Jenis Kelamin",
  "Alamat",
  "No Telepon",
  "Kebutuhan Khusus",
  "Disabilitas",
  "Nomor KIP/PIP",
  "Nama Ayah Kandung",
  "Nama Ibu Kandung",
  "Nama Wali",
  "Halaqoh",
] as const;

function toSheetRows(santris: SantriItem[]) {
  return santris.map((s, idx) => ({
    No: idx + 1,
    "Nama Lengkap": s.nama,
    NISN: s.nisn,
    NIK: s.nik ?? "",
    "Tempat Lahir": s.tempatLahir ?? "",
    "Tanggal Lahir": s.tanggalLahir ?? "",
    "Tingkat - Rombel": s.tingkatRombel,
    Umur: s.umur ?? "",
    Status: s.status,
    "Jenis Kelamin": s.jenisKelamin,
    Alamat: s.alamat ?? "",
    "No Telepon": s.noTelepon ?? "",
    "Kebutuhan Khusus": s.kebutuhanKhusus ?? "",
    Disabilitas: s.disabilitas ?? "",
    "Nomor KIP/PIP": s.nomorKipPip ?? "",
    "Nama Ayah Kandung": s.namaAyah ?? "",
    "Nama Ibu Kandung": s.namaIbu ?? "",
    "Nama Wali": s.namaWali ?? "",
    Halaqoh: s.halaqoh?.nama ?? "",
  }));
}

function normalizeHeader(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, " ");
}

function mapRawRowToSantri(rawObj: Record<string, unknown>): ImportSantriRow {
  const byKey = new Map<string, string>();
  for (const [k, v] of Object.entries(rawObj)) {
    byKey.set(normalizeHeader(k), v == null ? "" : String(v).trim());
  }

  const pick = (...keys: string[]) => {
    for (const k of keys) {
      const val = byKey.get(k);
      if (val !== undefined && val !== "") return val;
    }
    return "";
  };

  return {
    nama: pick("nama lengkap", "nama"),
    nisn: pick("nisn"),
    nik: pick("nik") || null,
    tempatLahir: pick("tempat lahir") || null,
    tanggalLahir: pick("tanggal lahir") || null,
    tingkatRombel: pick("tingkat - rombel", "rombel", "kelas") || "Kelas 1 - kelas 1 A",
    umur: pick("umur") || null,
    status: pick("status") || "Aktif",
    jenisKelamin: pick("jenis kelamin", "l/p") || "Laki-laki",
    alamat: pick("alamat") || null,
    noTelepon: pick("no telepon", "telepon", "no hp") || null,
    kebutuhanKhusus: pick("kebutuhan khusus") || null,
    disabilitas: pick("disabilitas") || null,
    nomorKipPip: pick("nomor kip/pip", "kip", "pip") || null,
    namaAyah: pick("nama ayah kandung", "nama ayah") || null,
    namaIbu: pick("nama ibu kandung", "nama ibu") || null,
    namaWali: pick("nama wali") || null,
    halaqohNama: pick("halaqoh", "nama halaqoh") || null,
  };
}

export function SantriImportExport({
  santris,
  canManage,
}: {
  santris: SantriItem[];
  canManage: boolean;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  const handleExportXlsx = () => {
    const ws = XLSX.utils.json_to_sheet(toSheetRows(santris), {
      header: [...EXPORT_HEADERS],
    });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data Siswa");
    XLSX.writeFile(wb, "data-santri-tahfidz.xlsx");
  };

  const handleExportCsv = () => {
    const ws = XLSX.utils.json_to_sheet(toSheetRows(santris), {
      header: [...EXPORT_HEADERS],
    });
    const csv = XLSX.utils.sheet_to_csv(ws);
    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data-santri-tahfidz.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadTemplate = () => {
    const sample = [
      {
        No: 1,
        "Nama Lengkap": "ABIL SIDIQ ARSALAN",
        NISN: "3193393971",
        NIK: "3329011404190001",
        "Tempat Lahir": "BREBES",
        "Tanggal Lahir": "2019-04-14",
        "Tingkat - Rombel": "Kelas 1 - kelas 1 A",
        Umur: "7 th, 6 bln",
        Status: "Aktif",
        "Jenis Kelamin": "Laki-laki",
        Alamat: "WANOJA, SALEM, BREBES, JAWA TENGAH, 52275",
        "No Telepon": "",
        "Kebutuhan Khusus": "Tidak Ada",
        Disabilitas: "Tidak Ada",
        "Nomor KIP/PIP": "",
        "Nama Ayah Kandung": "Rohana",
        "Nama Ibu Kandung": "DINDA DELITA",
        "Nama Wali": "Rohana",
        Halaqoh: "Ahmad Mujahidin",
      },
    ];
    const ws = XLSX.utils.json_to_sheet(sample, {
      header: [...EXPORT_HEADERS],
    });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Template Siswa");
    XLSX.writeFile(wb, "template-import-santri.xlsx");
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedback(null);

    try {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type: "array" });
      const firstSheet = wb.SheetNames[0];
      if (!firstSheet) {
        setFeedback({ type: "error", text: "Sheet tidak ditemukan pada file." });
        return;
      }

      const sheet = wb.Sheets[firstSheet];
      const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
        defval: "",
      });

      const parsed = rawRows
        .map(mapRawRowToSantri)
        .filter((r) => r.nama && r.nisn);

      if (parsed.length === 0) {
        setFeedback({
          type: "error",
          text: "Tidak ada baris valid. Pastikan kolom 'Nama Lengkap' dan 'NISN' terisi.",
        });
        return;
      }

      startTransition(async () => {
        const res = await importSantriAction(parsed);
        if (res.error) {
          setFeedback({ type: "error", text: res.error });
        } else {
          setFeedback({
            type: "success",
            text: res.message ?? "Import berhasil!",
          });
        }
      });
    } catch {
      setFeedback({
        type: "error",
        text: "Gagal membaca file. Gunakan format .xlsx, .xls, atau .csv.",
      });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="bg-white border-2 border-black rounded-xl p-4 memphis-shadow-sm flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <MemphisButton
            type="button"
            variant="yellow"
            size="sm"
            onClick={handleExportXlsx}
          >
            <Download className="w-3.5 h-3.5" />
            Export Excel (.xlsx)
          </MemphisButton>
          <MemphisButton
            type="button"
            variant="white"
            size="sm"
            onClick={handleExportCsv}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            Export CSV (.csv)
          </MemphisButton>
        </div>

        {canManage && (
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileChange}
              className="hidden"
            />
            <MemphisButton
              type="button"
              variant="mint"
              size="sm"
              disabled={isPending}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-3.5 h-3.5" />
              {isPending ? "Mengimport..." : "Import CSV / Excel"}
            </MemphisButton>
            <MemphisButton
              type="button"
              variant="lilac"
              size="sm"
              onClick={handleDownloadTemplate}
            >
              <Download className="w-3.5 h-3.5" />
              Template (.xlsx)
            </MemphisButton>
            <MemphisButton
              type="button"
              variant="blue"
              size="sm"
              onClick={() => setShowGuide(true)}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Ketentuan Format
            </MemphisButton>
          </div>
        )}
      </div>

      {feedback && (
        <div
          className={`p-3 text-xs sm:text-sm font-bold border-2 border-black rounded-lg ${
            feedback.type === "error"
              ? "bg-[#FF6B6B] text-white"
              : "bg-[#06D6A0] text-black"
          }`}
        >
          {feedback.text}
        </div>
      )}

      <DetailModal
        open={showGuide}
        onClose={() => setShowGuide(false)}
        title="Ketentuan Format Import Data Santri (CSV / Excel)"
        accentColor="bg-[#B388EB]"
      >
        <div className="flex flex-col gap-3 text-sm">
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Format File:</strong> <code>.xlsx</code>,{" "}
              <code>.xls</code>, atau <code>.csv</code> (UTF-8).
            </li>
            <li>
              <strong>Baris Pertama (Header):</strong> Wajib berisi nama kolom
              sesuai template.
            </li>
            <li>
              <strong>Kolom Wajib:</strong> <code>Nama Lengkap</code> dan{" "}
              <code>NISN</code> (unik; jika NISN sudah ada di database, data
              otomatis diperbarui).
            </li>
            <li>
              <strong>Kolom Opsional:</strong> <code>NIK</code>,{" "}
              <code>Tempat Lahir</code>, <code>Tanggal Lahir</code> (format{" "}
              <code>YYYY-MM-DD</code>), <code>Tingkat - Rombel</code>,{" "}
              <code>Umur</code>, <code>Status</code> (<code>Aktif</code> /{" "}
              <code>Nonaktif</code> / <code>Lulus</code>),{" "}
              <code>Jenis Kelamin</code> (<code>Laki-laki</code> /{" "}
              <code>Perempuan</code>), <code>Alamat</code>,{" "}
              <code>No Telepon</code>, <code>Kebutuhan Khusus</code>,{" "}
              <code>Disabilitas</code>, <code>Nomor KIP/PIP</code>,{" "}
              <code>Nama Ayah Kandung</code>, <code>Nama Ibu Kandung</code>,{" "}
              <code>Nama Wali</code>, dan <code>Halaqoh</code> (harus sama
              dengan nama halaqoh di sistem).
            </li>
            <li>
              <strong>Catatan NISN &amp; NIK:</strong> Jika di Excel diawali
              tanda petik tunggal (<code>&apos;332901...</code>), sistem
              otomatis membersihkannya.
            </li>
          </ul>
        </div>
      </DetailModal>
    </div>
  );
}
