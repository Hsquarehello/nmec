type PublicLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-6 py-5">
          <p className="font-semibold">Nickel Monastic Education Centre</p>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-6 py-16">
        {children}
      </main>
      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-6 py-5 text-sm text-stone-600">
          Nickel Monastic Education Centre
        </div>
      </footer>
    </div>
  );
}
