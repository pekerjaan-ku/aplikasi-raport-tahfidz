"use client";

import React from "react";
import { X } from "lucide-react";

interface DetailModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  accentColor?: string;
  children: React.ReactNode;
}

export function DetailModal({
  open,
  onClose,
  title,
  accentColor = "bg-[#FFD166]",
  children,
}: DetailModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col bg-white border-[3px] border-black rounded-2xl memphis-shadow-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`flex items-center justify-between gap-3 px-5 py-3.5 border-b-2 border-black ${accentColor}`}
        >
          <h3 className="text-base sm:text-lg font-bold">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 bg-white border-2 border-black rounded-lg memphis-press cursor-pointer"
            aria-label="Tutup detail"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
