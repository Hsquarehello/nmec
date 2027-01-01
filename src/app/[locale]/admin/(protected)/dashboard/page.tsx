import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";

export const instant = false;

export default async function AdminDashboardPage() {
  const locale = await getRootLocale();
  const copy = locale === "my" ? my.Admin.dashboard : en.Admin.dashboard;

  return (
    <section>
      <p className="section-index">{copy.eyebrow}</p>
      <h1 className="mt-3 text-3xl font-bold md:text-4xl">{copy.title}</h1>
      <p className="mt-3 max-w-2xl text-[var(--nmec-muted)]">{copy.description}</p>
    </section>
  );
}
