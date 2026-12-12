import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DataRaporConfigForm } from "@/components/organisms/DataRaporConfigForm";

async function DataRaporContent() {
  const session = await getSession();
  if (!session || (session.role !== "ADMIN" && session.role !== "SUPERADMIN")) {
    redirect("/dashboard");
  }

  const configs = await prisma.schoolReportConfig.findMany({
    orderBy: [{ isActive: "desc" }, { createdAt: "desc" }],
  });

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">Pengaturan Data Rapor</h1>
        <p className="text-sm text-gray-600">
          Kelola periode semester, tahun ajaran, tanggal rapor, Kepala LPTQ,
          dan Kepala Sekolah sesuai sheet <code>data rapot.csv</code>.
        </p>
      </div>

      <DataRaporConfigForm configs={configs} />
    </div>
  );
}

export default function DataRaporPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 bg-white border-2 border-black rounded-xl font-bold">
          Memuat pengaturan Data Rapor...
        </div>
      }
    >
      <DataRaporContent />
    </Suspense>
  );
}
