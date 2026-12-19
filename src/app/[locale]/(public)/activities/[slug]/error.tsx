"use client";

export default function ActivityDetailError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <section className="bg-[var(--nmec-cream)]">
      <div className="mx-auto max-w-[1216px] px-6 py-16 text-center">
        <h1 className="text-[34px] font-bold">Unable to load this activity</h1>
        <button type="button" className="dark-button mt-6" onClick={retry}>Try Again</button>
      </div>
    </section>
  );
}
