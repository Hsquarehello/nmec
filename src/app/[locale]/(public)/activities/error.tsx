"use client";

export default function ActivitiesError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <section className="bg-[var(--nmec-cream)]">
      <div className="mx-auto max-w-[1216px] px-6 py-16 text-center">
        <h1 className="text-[34px] font-bold">Unable to load activities</h1>
        <p className="mt-3 text-[var(--nmec-muted)]">Please try again.</p>
        <button type="button" className="dark-button mt-6" onClick={retry}>Try Again</button>
      </div>
    </section>
  );
}
