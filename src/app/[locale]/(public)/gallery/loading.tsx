export default function GalleryLoading() {
  return (
    <div aria-busy="true" className="min-h-[520px] bg-[var(--nmec-cream)] px-6 py-12">
      <div aria-hidden="true" className="mx-auto max-w-[1216px] animate-pulse">
        <div className="h-14 max-w-xl rounded-sm bg-[var(--nmec-border)]" />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="h-[320px] rounded-sm bg-[var(--nmec-paper)]" />
          ))}
        </div>
      </div>
    </div>
  );
}
