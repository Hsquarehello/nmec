import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { locale as getRootLocale } from "next/root-params";
import { authOptions } from "@/lib/auth/auth-options";
import { LoginForm } from "@/components/auth/login-form";

export const instant = false;

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
}) {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") redirect("/my");

  const session = await getServerSession(authOptions);
  if (session?.user?.id && session.user.role === "ADMIN") {
    redirect(`/${locale}/admin/dashboard`);
  }

  const params = await searchParams;
  const callbackValue = Array.isArray(params.callbackUrl)
    ? params.callbackUrl[0]
    : params.callbackUrl;
  const callbackUrl =
    callbackValue?.startsWith(`/${locale}/admin/`)
      ? callbackValue
      : `/${locale}/admin/dashboard`;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--nmec-cream)] px-6 py-12">
      <LoginForm locale={locale} callbackUrl={callbackUrl} />
    </main>
  );
}
