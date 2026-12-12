import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { HalaqohManager } from "@/components/organisms/HalaqohManager";

async function HalaqohContent() {
  const session = await getSession();
  if (!session || (session.role !== "ADMIN" && session.role !== "SUPERADMIN")) {
    redirect("/dashboard");
  }

  const [halaqohs, ustadzList] = await Promise.all([
    prisma.halaqoh.findMany({
      include: {
        ustadz: { select: { id: true, name: true } },
        santris: {
          select: { id: true, nisn: true, nama: true, tingkatRombel: true },
          orderBy: { nama: "asc" },
        },
        _count: { select: { santris: true } },
      },
      orderBy: { nama: "asc" },
    }),
    prisma.user.findMany({
      where: { isActive: true },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">Manajemen Halaqoh</h1>
        <p className="text-sm text-gray-600">
          Kelola kelompok halaqoh dan pembimbing (Ustadz/Ustadzah).
        </p>
      </div>

      <HalaqohManager halaqohs={halaqohs} ustadzList={ustadzList} />
    </div>
  );
}

export default function HalaqohPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 bg-white border-2 border-black rounded-xl font-bold">
          Memuat data halaqoh...
        </div>
      }
    >
      <HalaqohContent />
    </Suspense>
  );
}
