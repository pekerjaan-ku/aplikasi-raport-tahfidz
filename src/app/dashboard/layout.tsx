import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardTemplate } from "@/components/templates/DashboardTemplate";

async function DashboardShell({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  let configs: Array<{
    id: string;
    semester: string;
    tahunAjaran: string;
    isActive: boolean;
  }> = [];

  try {
    configs = await prisma.schoolReportConfig.findMany({
      select: {
        id: true,
        semester: true,
        tahunAjaran: true,
        isActive: true,
      },
      orderBy: [{ isActive: "desc" }, { createdAt: "desc" }],
    });
  } catch {
    configs = [];
  }

  const activeConfig = configs.find((c) => c.isActive) ?? configs[0] ?? null;

  return (
    <DashboardTemplate
      user={session}
      semesterLabel={activeConfig?.semester ?? "(1) Ganjil"}
      tahunAjaran={activeConfig?.tahunAjaran ?? "2026 / 2027"}
      configs={configs}
    >
      {children}
    </DashboardTemplate>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="px-6 py-4 bg-[#FFD166] border-2 border-black rounded-xl font-bold memphis-shadow">
            Memuat Dashboard Rapor Tahfidz...
          </div>
        </div>
      }
    >
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
