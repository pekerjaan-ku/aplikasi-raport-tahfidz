import { Suspense } from "react";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { SantriManager } from "@/components/organisms/SantriManager";

async function SantriContent() {
  const session = await getSession();
  if (!session) return null;

  const canManage = session.role === "ADMIN" || session.role === "SUPERADMIN";

  const [santris, halaqohs] = await Promise.all([
    prisma.santri.findMany({
      where:
        session.role === "USER"
          ? { halaqoh: { ustadzId: session.id } }
          : undefined,
      include: { halaqoh: { select: { id: true, nama: true } } },
      orderBy: [{ tingkatRombel: "asc" }, { nama: "asc" }],
    }),
    prisma.halaqoh.findMany({
      select: { id: true, nama: true },
      orderBy: { nama: "asc" },
    }),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">Data Siswa (17 Kolom CSV)</h1>
        <p className="text-sm text-gray-600">
          {canManage
            ? "Kelola data siswa lengkap beserta penempatan halaqoh."
            : "Daftar siswa pada halaqoh yang Anda ampu."}
        </p>
      </div>

      <SantriManager
        santris={santris}
        halaqohs={halaqohs}
        canManage={canManage}
      />
    </div>
  );
}

export default function SantriPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 bg-white border-2 border-black rounded-xl font-bold">
          Memuat data siswa...
        </div>
      }
    >
      <SantriContent />
    </Suspense>
  );
}
