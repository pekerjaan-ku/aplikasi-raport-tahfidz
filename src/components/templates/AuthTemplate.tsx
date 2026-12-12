import React from "react";
import { MemphisTriangle, MemphisZigzag } from "@/components/atoms/MemphisShape";

export function AuthTemplate({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Decorative Memphis shapes */}
      <div className="pointer-events-none absolute top-10 left-10 text-[#FF6B6B] opacity-80 hidden sm:block">
        <MemphisZigzag />
      </div>
      <div className="pointer-events-none absolute bottom-12 right-12 text-[#06D6A0] hidden sm:block">
        <MemphisTriangle className="w-14 h-14 rotate-12" />
      </div>
      <div className="pointer-events-none absolute top-16 right-20 w-10 h-10 rounded-full bg-[#FFD166] border-2 border-black hidden md:block" />

      {children}
    </main>
  );
}
