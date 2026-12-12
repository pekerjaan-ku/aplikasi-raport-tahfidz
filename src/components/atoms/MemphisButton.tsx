import React from "react";

type Variant = "yellow" | "coral" | "mint" | "blue" | "lilac" | "white" | "black";
type Size = "sm" | "md" | "lg";

interface MemphisButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  yellow: "bg-[#FFD166] text-black hover:bg-[#ffc845]",
  coral: "bg-[#FF6B6B] text-white hover:bg-[#ff5252]",
  mint: "bg-[#06D6A0] text-black hover:bg-[#05c08f]",
  blue: "bg-[#3A86FF] text-white hover:bg-[#2574f5]",
  lilac: "bg-[#B388EB] text-black hover:bg-[#a270e6]",
  white: "bg-white text-black hover:bg-gray-50",
  black: "bg-black text-white hover:bg-gray-900",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export function MemphisButton({
  variant = "yellow",
  size = "md",
  className = "",
  children,
  ...props
}: MemphisButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-bold border-2 border-black rounded-lg memphis-shadow-sm memphis-press cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
