import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Rapor Tahfidz MI — Sistem Penilaian & Pelaporan Hafalan",
  description:
    "Aplikasi full-stack Rapor Tahfidz Madrasah Ibtidaiyah berbasis Next.js, MySQL, dan Memphis Atomic Design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col memphis-bg text-gray-900">
        {children}
      </body>
    </html>
  );
}
