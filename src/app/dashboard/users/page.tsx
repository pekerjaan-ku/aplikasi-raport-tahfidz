import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { UserManager } from "@/components/organisms/UserManager";

async function UsersContent() {
  const session = await getSession();
  if (!session || session.role !== "SUPERADMIN") {
    redirect("/dashboard");
  }

  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      nip: true,
      isActive: true,
    },
    orderBy: [{ role: "desc" }, { name: "asc" }],
  });

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">Manajemen Akun Pengguna</h1>
        <p className="text-sm text-gray-600">
          Khusus Superadmin (Kepala Sekolah): kelola akun Ustadz/Ustadzah,
          Admin LPTQ, dan Kepala Sekolah.
        </p>
      </div>

      <UserManager users={users} currentUserId={session.id} />
    </div>
  );
}

export default function UsersPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 bg-white border-2 border-black rounded-xl font-bold">
          Memuat daftar pengguna...
        </div>
      }
    >
      <UsersContent />
    </Suspense>
  );
}
