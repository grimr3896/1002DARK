import Link from "next/link";
import { Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Briefcase className="h-6 w-6" />
          <span className="hidden font-bold sm:inline-block font-headline">
            Global Careers Portal
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="flex items-center gap-4 text-sm font-medium">
            <Link href="/#departments" className="transition-colors hover:text-foreground/80 text-foreground/60">Jobs</Link>
            <Link href="/recruitment-process" className="transition-colors hover:text-foreground/80 text-foreground/60">Recruitment Process</Link>
            <Link href="/contact" className="transition-colors hover:text-foreground/80 text-foreground/60">Contact</Link>
             <Link href="/admin/dashboard" className="transition-colors hover:text-foreground/80 text-foreground/60">Admin</Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
