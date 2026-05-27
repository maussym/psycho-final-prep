import { TopBar } from "./TopBar";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <main className="container relative mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:py-10">
        {children}
      </main>
      <footer className="container mx-auto max-w-5xl px-4 pb-10 pt-2 text-center text-xs text-muted-foreground">
        Built for exam prep. Progress is stored locally on this device.
      </footer>
    </div>
  );
}
