export default function PublicLoading() {
  return (
    <div
      aria-label="Loading page"
      aria-live="polite"
      role="status"
      className="fixed inset-x-0 top-0 z-[100] h-1 overflow-hidden bg-[var(--nmec-border)]"
    >
      <div className="route-progress-bar h-full bg-[var(--nmec-gold)]" />
    </div>
  );
}
