import { Link } from "@/i18n/navigation";

export default function ActivityDetailNotFound() {
  return (
    <section className="bg-[var(--nmec-cream)]">
      <div className="mx-auto max-w-[1216px] px-6 py-16 text-center">
        <p className="section-index">ACTIVITY</p>
        <h1 className="mt-3 text-[34px] font-bold">Activity not found</h1>
        <Link className="dark-button mt-6" href="/activities">Back to Activities</Link>
      </div>
    </section>
  );
}
