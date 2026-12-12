import { Suspense } from "react";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ReportInputForm } from "@/components/organisms/ReportInputForm";

async function InputNilaiContent() {
  const session = await getSession();
  if (!session) return null;

  const config = await prisma.schoolReportConfig.findFirst({
    where: { isActive: true },
  });

  if (!config) {
    return (
      <div className="p-6 bg-[#FFD166] border-2 border-black rounded-xl font-bold">
        Data Rapor belum dikonfigurasi. Hubungi Admin / Kepala Bagian Tahfidz.
      </div>
    );
  }

  const santris = await prisma.santri.findMany({
    where:
      session.role === "USER"
        ? { halaqoh: { ustadzId: session.id } }
        : undefined,
    include: { halaqoh: { select: { nama: true } } },
    orderBy: [{ tingkatRombel: "asc" }, { nama: "asc" }],
  });

  const existingReports = await prisma.tahfidzReport.findMany({
    where: {
      configId: config.id,
      santriId: { in: santris.map((s) => s.id) },
    },
    include: {
      surahItems: {
        where: { kategori: "TAHFIDZ" },
        orderBy: { urutan: "asc" },
      },
    },
  });

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">
          Input Data Nilai (Tilawah, Tahfidz, Tasmi&apos;, Absensi &amp; Adab)
        </h1>
        <p className="text-sm text-gray-600">
          Periode aktif: <strong>{config.semester}</strong> •{" "}
          {config.tahunAjaran}
        </p>
      </div>

      {santris.length === 0 ? (
        <div className="p-6 bg-white border-2 border-black rounded-xl font-medium">
          Belum ada siswa yang ditugaskan ke halaqoh Anda.
        </div>
      ) : (
        <ReportInputForm
          configId={config.id}
          santris={santris.map((s) => ({
            id: s.id,
            nisn: s.nisn,
            nama: s.nama,
            tingkatRombel: s.tingkatRombel,
            halaqohName: s.halaqoh?.nama ?? "Belum Diatur",
          }))}
          existingReports={existingReports.map((r) => ({
            id: r.id,
            santriId: r.santriId,
            tilawahCapaianJilid: r.tilawahCapaianJilid,
            tilawahCapaianHal: r.tilawahCapaianHal,
            tilawahTargetJilid: r.tilawahTargetJilid,
            tilawahTargetHal: r.tilawahTargetHal,
            tilawahNilaiDasar: r.tilawahNilaiDasar,
            tilawahPoin: r.tilawahPoin,
            tilawahNilaiAkhir: r.tilawahNilaiAkhir,
            tilawahCatatan: r.tilawahCatatan,
            tahfidzTargetSurat: r.tahfidzTargetSurat,
            tahfidzPendapatan: r.tahfidzPendapatan,
            tahfidzPoinTarget: r.tahfidzPoinTarget,
            tahfidzJumlah: r.tahfidzJumlah,
            tahfidzRataRata: r.tahfidzRataRata,
            tahfidzTotal: r.tahfidzTotal,
            tahfidzPredikat: r.tahfidzPredikat,
            tasmiTanggal: r.tasmiTanggal,
            tasmiJuz: r.tasmiJuz,
            tasmiNilai: r.tasmiNilai,
            tasmiPredikat: r.tasmiPredikat,
            absenIjin: r.absenIjin,
            absenSakit: r.absenSakit,
            absenAlfa: r.absenAlfa,
            adabPredikat: r.adabPredikat,
            adabCatatan: r.adabCatatan,
            surahItems: r.surahItems.map((si) => ({
              id: si.id,
              juz: si.juz,
              namaSurah: si.namaSurah,
              nilai: si.nilai,
              predikat: si.predikat,
            })),
          }))}
        />
      )}
    </div>
  );
}

export default function InputNilaiPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 bg-white border-2 border-black rounded-xl font-bold">
          Memuat form input nilai...
        </div>
      }
    >
      <InputNilaiContent />
    </Suspense>
  );
}
