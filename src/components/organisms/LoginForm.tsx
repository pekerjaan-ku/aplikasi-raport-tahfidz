"use client";

import React, { useActionState, useState } from "react";
import { KeyRound, LogIn } from "lucide-react";
import { loginAction, type AuthActionState } from "@/app/actions/auth";
import { MemphisInput } from "@/components/atoms/MemphisInput";
import { MemphisButton } from "@/components/atoms/MemphisButton";
import { FormField } from "@/components/molecules/FormField";

const DEMO_ACCOUNTS = [
  {
    label: "Ustadz (User)",
    email: "ustadz@mitahfidz.sch.id",
    color: "bg-[#06D6A0]",
  },
  {
    label: "Kepala LPTQ (Admin)",
    email: "lptq@mitahfidz.sch.id",
    color: "bg-[#FFD166]",
  },
  {
    label: "Kepala Sekolah (Superadmin)",
    email: "kepsek@mitahfidz.sch.id",
    color: "bg-[#FF6B6B] text-white",
  },
];

const initialState: AuthActionState = {};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="w-full max-w-md bg-white border-[3px] border-black rounded-2xl p-6 sm:p-8 memphis-shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-[#FFD166] border-2 border-black rounded-xl memphis-shadow-sm">
          <KeyRound className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-600">
            MI Tahfidz 2026 / 2027
          </p>
          <h1 className="text-2xl font-bold">Masuk Aplikasi Rapor</h1>
        </div>
      </div>

      {state.error && (
        <div className="mb-4 p-3 bg-[#FF6B6B] text-white text-sm font-bold border-2 border-black rounded-lg">
          {state.error}
        </div>
      )}

      <form action={formAction} className="flex flex-col gap-4">
        <FormField label="Email Akun" htmlFor="email" required>
          <MemphisInput
            id="email"
            name="email"
            type="email"
            placeholder="ustadz@mitahfidz.sch.id"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </FormField>

        <FormField label="Password" htmlFor="password" required>
          <MemphisInput
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </FormField>

        <MemphisButton
          type="submit"
          variant="blue"
          size="lg"
          disabled={isPending}
          className="w-full mt-1"
        >
          <LogIn className="w-4 h-4" />
          {isPending ? "Memproses..." : "Masuk Sekarang"}
        </MemphisButton>
      </form>

      <div className="mt-6 pt-5 border-t-2 border-dashed border-gray-300">
        <p className="text-xs font-bold uppercase tracking-wide text-gray-600 mb-2.5">
          Isi Cepat Akun Demo (Pass: tahfidz2026)
        </p>
        <div className="flex flex-wrap gap-2">
          {DEMO_ACCOUNTS.map((acc) => (
            <button
              key={acc.email}
              type="button"
              onClick={() => {
                setEmail(acc.email);
                setPassword("tahfidz2026");
              }}
              className={`px-2.5 py-1.5 text-xs font-bold border-2 border-black rounded-lg memphis-press cursor-pointer ${acc.color}`}
            >
              {acc.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
