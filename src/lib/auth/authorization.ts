import "server-only";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/auth-options";

export type AdministratorSession = {
  adminId: string;
  email: string;
  name: string | null;
};

export async function requireAdministrator(locale: "my" | "en" = "my") {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    redirect(`/${locale}/admin/login`);
  }

  return {
    adminId: session.user.id,
    email: session.user.email ?? "",
    name: session.user.name ?? null,
  } satisfies AdministratorSession;
}
