import { Suspense } from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, ClipboardList, Users } from "lucide-react";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StatCard } from "@/components/molecules/StatCard";
import { AdabBadge, PredikatBadge } from "@/components/molecules/StatusBadge";
import { MemphisBadge } from "@/components/atoms/MemphisBadge";

async function DashboardOverviewContent() {
  const session = await getSession();
  if (!session) return null;

  let config = null;
  let totalSantri = 0;
  let totalHalaqoh = 0;
  let totalRapor = 0;
  let mumtazCount = 0;
  let recentReports: Array<{
    id: string;
    tilawahNilaiAkhir: number;
    tahfidzRataRata: number;
    tahfidzPredikat: string;
    adabPredikat: string;
    santri: { nama: string; tingkatRombel: string };
    halaqoh: { nama: string } | null;
  }> = [];
  let dbError = false;

  try {
    config = await prisma.schoolReportConfig.findFirst({
      where: { isActive: true },
    });

    const halaqohFilter =
      session.role === "USER" ? { ustadzId: session.id } : undefined;

    totalHalaqoh = await prisma.halaqoh.count({
      where: halaqohFilter,
    });

    totalSantri = await prisma.santri.count({
      where:
        session.role === "USER"
          ? { halaqoh: { ustadzId: session.id } }
          : undefined,
    });

    const reportWhere = {
      ...(config ? { configId: config.id } : {}),
      ...(session.role === "USER" ? { halaqoh: { ustadzId: session.id } } : {}),
    };

    totalRapor = await prisma.tahfidzReport.count({ where: reportWhere });
    mumtazCount = await prisma.tahfidzReport.count({
      where: { ...reportWhere, tahfidzPredikat: "Mumtaz" },
    });

    recentReports = await prisma.tahfidzReport.findMany({
      where: reportWhere,
      take: 5,
      orderBy: { tahfidzRataRata: "desc" },
      select: {
        id: true,
        tilawahNilaiAkhir: true,
        tahfidzRataRata: true,
        tahfidzPredikat: true,
        adabPredikat: true,
        santri: { select: { nama: true, tingkatRombel: true } },
        halaqoh: { select: { nama: true } },
      },
    });
  } catch {
    dbError = true;
  }

  return (
    <div className="flex flex-col gap-6">
      {dbError && (
        <div className="p-4 bg-[#FF6B6B] text-white border-2 border-black rounded-xl memphis-shadow font-bold text-sm">
          Koneksi MySQL belum aktif. Jalankan MySQL Server di localhost:3306,
          lalu jalankan <code>npm run db:push</code> dan{" "}
          <code>npm run db:seed</code>.
        </div>
      )}

      {/* Banner Data Rapor dari CSV */}
      <section className="p-6 bg-[#FFD166] border-2 border-black rounded-2xl memphis-shadow">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <MemphisBadge color="white">Data Rapor Aktif</MemphisBadge>
            <h2 className="text-2xl font-bold mt-2">
              Rapor Tahfidz &amp; Tilawah MI
            </h2>
            <p className="text-sm font-medium mt-1">
              Semester <strong>{config?.semester ?? "(1) Ganjil"}</strong> •
              Tahun Ajaran{" "}
              <strong>{config?.tahunAjaran ?? "2026 / 2027"}</strong> •{" "}
              {config?.tanggalRapor ?? "Berebes, 20 Desember 2026"}
            </p>
          </div>
          <div className="bg-white p-3.5 border-2 border-black rounded-xl text-xs space-y-1">
            <p>
              <span className="font-bold">Kepala LPTQ:</span>{" "}
              {config?.kepalaLptq ?? "Ahmad Mujahidin S.Pd.I"}
            </p>
            <p>
              <span className="font-bold">Kepala Sekolah:</span>{" "}
              {config?.kepalaSekolah ?? "Nurhasan Andi Permana S.Pd.I"}
            </p>
            <p className="font-mono text-gray-600">
              {config?.nipKepalaSekolah ?? "NIP.197604062005011002"}
            </p>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Siswa"
          value={totalSantri}
          subtitle="Data siswa aktif"
          color="mint"
          icon={<Users className="w-5 h-5" />}
        />
        <StatCard
          title="Total Halaqoh"
          value={totalHalaqoh}
          subtitle="Kelompok binaan"
          color="blue"
          icon={<BookOpen className="w-5 h-5" />}
        />
        <StatCard
          title="Rapor Terinput"
          value={totalRapor}
          subtitle="Tilawah, Tahfidz, Tasmi'"
          color="lilac"
          icon={<ClipboardList className="w-5 h-5" />}
        />
        <StatCard
          title="Predikat Mumtaz"
          value={mumtazCount}
          subtitle="Nilai rata-rata ≥ 90"
          color="white"
          icon={<CheckCircle2 className="w-5 h-5" />}
        />
      </section>

      {/* Top Ranking */}
      <section className="bg-white border-2 border-black rounded-xl p-5 memphis-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Peringkat Nilai Tahfidz</h3>
          <Link
            href="/dashboard/rapor"
            className="text-xs font-bold underline hover:text-[#3A86FF]"
          >
            Lihat &amp; Cetak Semua Rapor →
          </Link>
        </div>

        {recentReports.length === 0 ? (
          <p className="text-sm text-gray-600">
            Belum ada data rapor untuk periode ini.
          </p>
        ) : (
          <div className="divide-y divide-gray-200">
            {recentReports.map((r, idx) => (
              <div
                key={r.id}
                className="py-3 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <p className="font-bold text-sm">
                    #{idx + 1} {r.santri.nama}{" "}
                    <span className="text-gray-500 font-normal">
                      ({r.santri.tingkatRombel})
                    </span>
                  </p>
                  <p className="text-xs text-gray-600">
                    Tilawah: <strong>{r.tilawahNilaiAkhir}</strong> • Tahfidz
                    Rata-rata:{" "}
                    <strong className="font-mono">{r.tahfidzRataRata}</strong>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <PredikatBadge predikat={r.tahfidzPredikat} />
                  <AdabBadge adab={r.adabPredikat} />
                  <Link
                    href={`/dashboard/rapor/${r.id}`}
                    className="px-2.5 py-1 text-xs font-bold bg-[#FFD166] border-2 border-black rounded-lg"
                  >
                    Rapor
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 bg-white border-2 border-black rounded-xl font-bold">
          Memuat ringkasan dashboard...
        </div>
      }
    >
      <DashboardOverviewContent />
    </Suspense>
  );
}
