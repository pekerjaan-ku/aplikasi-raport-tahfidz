import React from "react";
import type { SessionUser } from "@/lib/auth";
import { Sidebar } from "@/components/organisms/Sidebar";
import { Navbar } from "@/components/organisms/Navbar";
import type { PeriodOption } from "@/components/organisms/PeriodSwitcher";

interface DashboardTemplateProps {
  user: SessionUser;
  semesterLabel?: string;
  tahunAjaran?: string;
  configs?: PeriodOption[];
  children: React.ReactNode;
}

export function DashboardTemplate({
  user,
  semesterLabel,
  tahunAjaran,
  configs,
  children,
}: DashboardTemplateProps) {
  return (
    <div className="min-h-screen max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col lg:flex-row gap-6">
      <Sidebar role={user.role} />
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        <Navbar
          user={user}
          semesterLabel={semesterLabel}
          tahunAjaran={tahunAjaran}
          configs={configs}
        />
        <main className="flex-1 flex flex-col gap-6">{children}</main>
      </div>
    </div>
  );
}
