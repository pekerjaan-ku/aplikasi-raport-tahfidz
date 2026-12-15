import type { Role } from "@/generated/prisma/enums";
import { MemphisBadge } from "@/components/atoms/MemphisBadge";
import { ROLE_LABELS } from "@/lib/tahfidz-utils";

export function RoleBadge({ role }: { role: Role }) {
  const colorMap: Record<Role, "mint" | "yellow" | "coral"> = {
    USER: "mint",
    ADMIN: "yellow",
    SUPERADMIN: "coral",
  };
  return <MemphisBadge color={colorMap[role]}>{ROLE_LABELS[role]}</MemphisBadge>;
}

export function PredikatBadge({ predikat }: { predikat: string }) {
  const color =
    predikat === "Mumtaz"
      ? "mint"
      : predikat === "Jayyid Jiddan"
        ? "blue"
        : predikat === "Jayyid"
          ? "yellow"
          : predikat === "Maqbul"
            ? "coral"
            : "white";
  return <MemphisBadge color={color}>{predikat}</MemphisBadge>;
}

export function AdabBadge({ adab }: { adab: string }) {
  const color =
    adab === "SB"
      ? "mint"
      : adab === "B"
        ? "blue"
        : adab === "PB"
          ? "coral"
          : "white";
  return <MemphisBadge color={color}>Adab: {adab}</MemphisBadge>;
}
