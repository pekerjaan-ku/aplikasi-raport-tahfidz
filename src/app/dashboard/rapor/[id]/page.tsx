import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PrintableRapor } from "@/components/organisms/PrintableRapor";

async function RaporDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();
  if (!session) return null;

  const report = await prisma.tahfidzReport.findUnique({
    where: { id },
    include: {
      santri: true,
      halaqoh: { include: { ustadz: { select: { name: true } } } },
      config: true,
      surahItems: {
        where: { kategori: "TAHFIDZ" },
        orderBy: { urutan: "asc" },
      },
    },
  });

  if (!report) {
    notFound();
  }

  if (session.role === "USER" && report.halaqoh?.ustadzId !== session.id) {
    return (
      <div className="p-6 bg-[#FF6B6B] text-white border-2 border-black rounded-xl font-bold">
        Anda tidak memiliki akses untuk melihat rapor halaqoh lain.
      </div>
    );
  }

  return <PrintableRapor report={report} />;
}

export default async function RaporDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="p-6 bg-white border-2 border-black rounded-xl font-bold">
          Memuat dokumen rapor...
        </div>
      }
    >
      <RaporDetailContent params={params} />
    </Suspense>
  );
}
