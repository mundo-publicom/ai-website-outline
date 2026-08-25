import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/common/logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav className="flex items-center gap-1 sm:gap-2">
          <Button variant="ghost" size="lg" asChild className="hidden sm:inline-flex">
            <Link href="#how-it-works">How it works</Link>
          </Button>
          <Button variant="ghost" size="lg" asChild className="hidden sm:inline-flex">
            <Link href="#example">Example</Link>
          </Button>
          <Button size="lg" asChild>
            <Link href="/onboarding">Get Started</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
