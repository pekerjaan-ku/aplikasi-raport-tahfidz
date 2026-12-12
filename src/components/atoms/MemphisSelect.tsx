import React from "react";

export function MemphisSelect({
  className = "",
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={`w-full px-3.5 py-2.5 bg-white text-gray-900 font-medium border-2 border-black rounded-lg focus:outline-none focus:shadow-[3px_3px_0px_0px_#000] focus:bg-[#FFFDF0] transition-shadow ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}
