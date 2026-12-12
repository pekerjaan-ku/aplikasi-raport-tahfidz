import React from "react";
import { LogOut } from "lucide-react";
import type { SessionUser } from "@/lib/auth";
import { RoleBadge } from "@/components/molecules/StatusBadge";
import { MemphisButton } from "@/components/atoms/MemphisButton";
import { logoutAction } from "@/app/actions/auth";
import {
  PeriodSwitcher,
  type PeriodOption,
} from "@/components/organisms/PeriodSwitcher";

interface NavbarProps {
  user: SessionUser;
  semesterLabel?: string;
  tahunAjaran?: string;
  configs?: PeriodOption[];
}

export function Navbar({
  user,
  semesterLabel = "(1) Ganjil",
  tahunAjaran = "2026 / 2027",
  configs = [],
}: NavbarProps) {
  return (
    <header className="no-print flex flex-wrap items-center justify-between gap-3 p-4 bg-white border-2 border-black rounded-xl memphis-shadow">
      <PeriodSwitcher
        role={user.role}
        configs={configs}
        activeSemester={semesterLabel}
        activeTahunAjaran={tahunAjaran}
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-bold leading-tight">{user.name}</p>
          <div className="mt-0.5 flex justify-end">
            <RoleBadge role={user.role} />
          </div>
        </div>

        <form action={logoutAction}>
          <MemphisButton type="submit" variant="coral" size="sm">
            <LogOut className="w-3.5 h-3.5" />
            Keluar
          </MemphisButton>
        </form>
      </div>
    </header>
  );
}
