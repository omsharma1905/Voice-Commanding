import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#suggestions", label: "Smart suggestions" },
  { href: "#search", label: "Voice search" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-background/85 fixed inset-x-0 top-0 z-40 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-4 sm:px-8">
        <Link
          to="/"
          className="text-foreground text-lg font-bold tracking-tight"
          aria-label="ShopVoice home"
        >
          Shop<span className="text-primary">Voice</span>
        </Link>

        <nav aria-label="Primary" className="ml-auto hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-sm text-sm font-medium transition-colors outline-none focus-visible:ring-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-6">
          <ThemeToggle />
          <Link
            to="/app"
            className="bg-primary text-primary-foreground press hover:bg-primary/90 focus-visible:ring-ring hidden items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold outline-none focus-visible:ring-2 md:inline-flex"
          >
            Try ShopVoice <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="border-border text-foreground grid h-9 w-9 place-items-center rounded-full border md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "bg-background/95 overflow-hidden backdrop-blur-md transition-[max-height] duration-300 md:hidden",
          open ? "border-border max-h-72 border-t" : "max-h-0",
        )}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-5 py-4">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-muted-foreground hover:text-foreground rounded-lg py-2 text-base"
            >
              {link.label}
            </a>
          ))}
          <Link
            to="/app"
            className="bg-primary text-primary-foreground mt-2 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-3 text-sm font-semibold"
          >
            Try ShopVoice <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </nav>
      </div>
    </header>
  );
}