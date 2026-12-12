import React from "react";

type CardColor = "yellow" | "coral" | "mint" | "blue" | "lilac" | "white";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  color?: CardColor;
  icon?: React.ReactNode;
}

const BG_MAP: Record<CardColor, string> = {
  yellow: "bg-[#FFD166]",
  coral: "bg-[#FF6B6B] text-white",
  mint: "bg-[#06D6A0]",
  blue: "bg-[#3A86FF] text-white",
  lilac: "bg-[#B388EB]",
  white: "bg-white",
};

export function StatCard({
  title,
  value,
  subtitle,
  color = "white",
  icon,
}: StatCardProps) {
  return (
    <div
      className={`relative p-5 border-2 border-black rounded-xl memphis-shadow overflow-hidden ${BG_MAP[color]}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider opacity-85">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold font-mono tracking-tight">
            {value}
          </p>
          {subtitle && (
            <p className="mt-1 text-xs font-medium opacity-85">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className="p-2.5 bg-white text-black border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_#000]">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
