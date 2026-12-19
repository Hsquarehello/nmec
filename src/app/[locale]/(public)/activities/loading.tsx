export default function ActivitiesLoading() {
  return (
    <div className="min-h-[520px] bg-[var(--nmec-cream)] px-6 py-12">
      <div className="mx-auto max-w-[1216px] animate-pulse">
        <div className="h-14 max-w-xl rounded-sm bg-[var(--nmec-border)]" />
        <div className="mt-6 h-24 rounded-sm bg-[var(--nmec-paper)]" />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-72 rounded-sm bg-[var(--nmec-border)]" />
          ))}
        </div>
      </div>
    </div>
  );
}
