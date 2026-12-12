import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

async function HomeRedirect(): Promise<React.ReactNode> {
  const session = await getSession();
  if (session) {
    redirect("/dashboard");
  }
  redirect("/login");
  return null;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center font-bold">
          Memuat...
        </div>
      }
    >
      <HomeRedirect />
    </Suspense>
  );
}
