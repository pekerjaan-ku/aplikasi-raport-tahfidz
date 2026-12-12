import React from "react";

export function MemphisZigzag({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 20"
      fill="none"
      className={`w-24 h-4 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M2 15 L14 3 L26 15 L38 3 L50 15 L62 3 L74 15 L86 3 L98 15 L110 3"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MemphisTriangle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={`w-8 h-8 ${className}`}
      aria-hidden="true"
    >
      <polygon
        points="20,4 36,34 4,34"
        fill="currentColor"
        stroke="#000000"
        strokeWidth="3"
      />
    </svg>
  );
}
