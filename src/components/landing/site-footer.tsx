import { Logo } from "@/components/common/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-canvas">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Logo />
        <p className="text-sm text-muted-foreground">
          Built for business owners, not developers.
        </p>
      </div>
    </footer>
  );
}
