import { Suspense } from "react";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ReportTable } from "@/components/organisms/ReportTable";

async function RaporListContent() {
  const session = await getSession();
  if (!session) return null;

  const activeConfig = await prisma.schoolReportConfig.findFirst({
    where: { isActive: true },
  });

  const reports = await prisma.tahfidzReport.findMany({
    where: {
      ...(activeConfig ? { configId: activeConfig.id } : {}),
      ...(session.role === "USER" ? { halaqoh: { ustadzId: session.id } } : {}),
    },
    include: {
      santri: { select: { nama: true, nisn: true, tingkatRombel: true } },
      halaqoh: { select: { nama: true } },
    },
    orderBy: { tahfidzRataRata: "desc" },
  });

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">Daftar &amp; Cetak Rapor Tahfidz</h1>
        <p className="text-sm text-gray-600">
          Periode:{" "}
          <strong>
            {activeConfig?.semester ?? "(1) Ganjil"} •{" "}
            {activeConfig?.tahunAjaran ?? "2026 / 2027"}
          </strong>{" "}
          — Rekap Tilawah, Tahfidz, Tasmi&apos;, Absensi, Adab, dan Peringkat.
        </p>
      </div>

      <ReportTable
        reports={reports.map((r) => ({
          id: r.id,
          santriName: r.santri.nama,
          santriNisn: r.santri.nisn,
          tingkatRombel: r.santri.tingkatRombel,
          halaqohName: r.halaqoh?.nama ?? "-",
          tilawahCapaianJilid: r.tilawahCapaianJilid,
          tilawahCapaianHal: r.tilawahCapaianHal,
          tilawahNilaiAkhir: r.tilawahNilaiAkhir,
          tilawahCatatan: r.tilawahCatatan,
          tahfidzPendapatan: r.tahfidzPendapatan,
          tahfidzTargetSurat: r.tahfidzTargetSurat,
          tahfidzRataRata: r.tahfidzRataRata,
          tahfidzPredikat: r.tahfidzPredikat,
          tasmiTanggal: r.tasmiTanggal,
          tasmiJuz: r.tasmiJuz,
          tasmiNilai: r.tasmiNilai,
          tasmiPredikat: r.tasmiPredikat,
          rataRataAkhir: r.rataRataAkhir,
          predikatAkhir: r.predikatAkhir,
          absenIjin: r.absenIjin,
          absenSakit: r.absenSakit,
          absenAlfa: r.absenAlfa,
          adabPredikat: r.adabPredikat,
          adabCatatan: r.adabCatatan,
        }))}
      />
    </div>
  );
}

export default function RaporPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 bg-white border-2 border-black rounded-xl font-bold">
          Memuat daftar rapor...
        </div>
      }
    >
      <RaporListContent />
    </Suspense>
  );
}
