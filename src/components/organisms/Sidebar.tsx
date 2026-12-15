"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role } from "@/generated/prisma/enums";
import {
  BookOpen,
  ClipboardEdit,
  FileCheck2,
  LayoutDashboard,
  Menu,
  Settings2,
  Users,
  UserCog,
  X,
} from "lucide-react";

interface SidebarProps {
  role: Role;
}

interface NavEntry {
  href: string;
  label: string;
  icon: React.ReactNode;
  roles: Role[];
}

const NAV_ITEMS: NavEntry[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard className="w-4 h-4" />,
    roles: ["USER", "ADMIN", "SUPERADMIN"],
  },
  {
    href: "/dashboard/input-nilai",
    label: "Input Nilai Tahfidz",
    icon: <ClipboardEdit className="w-4 h-4" />,
    roles: ["USER", "ADMIN", "SUPERADMIN"],
  },
  {
    href: "/dashboard/rapor",
    label: "Daftar & Cetak Rapor",
    icon: <FileCheck2 className="w-4 h-4" />,
    roles: ["USER", "ADMIN", "SUPERADMIN"],
  },
  {
    href: "/dashboard/santri",
    label: "Data Santri",
    icon: <Users className="w-4 h-4" />,
    roles: ["USER", "ADMIN", "SUPERADMIN"],
  },
  {
    href: "/dashboard/halaqoh",
    label: "Data Halaqoh",
    icon: <BookOpen className="w-4 h-4" />,
    roles: ["ADMIN", "SUPERADMIN"],
  },
  {
    href: "/dashboard/data-rapor",
    label: "Data Rapor (CSV)",
    icon: <Settings2 className="w-4 h-4" />,
    roles: ["ADMIN", "SUPERADMIN"],
  },
  {
    href: "/dashboard/users",
    label: "Manajemen Akun",
    icon: <UserCog className="w-4 h-4" />,
    roles: ["SUPERADMIN"],
  },
];

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(role));

  const renderLinks = () => (
    <nav className="flex flex-col gap-2">
      {visibleItems.map((item) => {
        const isActive =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 px-3.5 py-2.5 text-sm font-bold border-2 border-black rounded-lg transition-all ${
              isActive
                ? "bg-[#FFD166] text-black memphis-shadow-sm translate-x-0.5"
                : "bg-white text-gray-800 hover:bg-[#FFF3C4]"
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <div className="lg:hidden no-print mb-3">
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center gap-2 px-3 py-2 bg-[#FFD166] border-2 border-black rounded-lg font-bold text-sm memphis-shadow-sm"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          Menu Navigasi
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden no-print mb-4 p-4 bg-[#FFFDF5] border-2 border-black rounded-xl memphis-shadow">
          {renderLinks()}
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex no-print flex-col w-64 shrink-0 gap-5">
        <div className="p-4 bg-[#06D6A0] border-2 border-black rounded-xl memphis-shadow">
          <p className="text-xs font-bold uppercase tracking-widest">
            MI Tahfidz
          </p>
          <h1 className="text-xl font-bold leading-tight mt-0.5">
            Rapor Tahfidz 2026
          </h1>
          <p className="text-xs font-medium mt-1 opacity-90">
            Sistem Pelaporan Hafalan
          </p>
        </div>

        <div className="p-3 bg-white border-2 border-black rounded-xl memphis-shadow">
          {renderLinks()}
        </div>
      </aside>
    </>
  );
}
