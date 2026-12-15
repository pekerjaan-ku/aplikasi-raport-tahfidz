"use client";

import React, { useTransition } from "react";
import { Calendar, RefreshCw } from "lucide-react";
import type { Role } from "@/generated/prisma/enums";
import { activateReportConfigAction } from "@/app/actions/config";

export interface PeriodOption {
  id: string;
  semester: string;
  tahunAjaran: string;
  isActive: boolean;
}

interface PeriodSwitcherProps {
  role: Role;
  configs: PeriodOption[];
  activeSemester: string;
  activeTahunAjaran: string;
}

export function PeriodSwitcher({
  role,
  configs,
  activeSemester,
  activeTahunAjaran,
}: PeriodSwitcherProps) {
  const [isPending, startTransition] = useTransition();
  const activeId = configs.find((c) => c.isActive)?.id ?? configs[0]?.id ?? "";

  if (role !== "SUPERADMIN" || configs.length === 0) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#B388EB] border-2 border-black rounded-lg text-xs font-bold">
        <Calendar className="w-3.5 h-3.5" />
        {activeSemester} • {activeTahunAjaran}
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-gray-700">
        <Calendar className="w-3.5 h-3.5" />
        Periode Aktif:
      </span>
      <select
        aria-label="Ganti Tahun Ajaran dan Semester"
        value={activeId}
        disabled={isPending}
        onChange={(e) => {
          const id = e.target.value;
          if (!id) return;
          const fd = new FormData();
          fd.set("id", id);
          startTransition(async () => {
            await activateReportConfigAction(fd);
          });
        }}
        className="px-3 py-1.5 bg-[#FFD166] text-black text-xs font-bold border-2 border-black rounded-lg memphis-shadow-sm cursor-pointer disabled:opacity-60"
      >
        {configs.map((c) => (
          <option key={c.id} value={c.id}>
            {c.semester} — {c.tahunAjaran}
          </option>
        ))}
      </select>
      {isPending && (
        <RefreshCw className="w-3.5 h-3.5 animate-spin text-gray-700" />
      )}
    </div>
  );
}
