import React from "react";

type BadgeColor = "yellow" | "coral" | "mint" | "blue" | "lilac" | "white" | "dark";

interface MemphisBadgeProps {
  color?: BadgeColor;
  children: React.ReactNode;
  className?: string;
}

const COLOR_MAP: Record<BadgeColor, string> = {
  yellow: "bg-[#FFD166] text-black",
  coral: "bg-[#FF6B6B] text-white",
  mint: "bg-[#06D6A0] text-black",
  blue: "bg-[#3A86FF] text-white",
  lilac: "bg-[#B388EB] text-black",
  white: "bg-white text-black",
  dark: "bg-gray-900 text-white",
};

export function MemphisBadge({
  color = "yellow",
  children,
  className = "",
}: MemphisBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-bold border-2 border-black rounded-full shadow-[2px_2px_0px_0px_#000] ${COLOR_MAP[color]} ${className}`}
    >
      {children}
    </span>
  );
}
