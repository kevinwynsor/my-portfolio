import Link from "next/link";
import { ThemeToggle } from "@/components/theme";

const nav = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/5 bg-page/70 backdrop-blur-sm">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-3xl items-center gap-x-5 overflow-x-auto px-4 py-4 text-sm text-muted sm:justify-end"
      >
        {nav.map(({ label, href }) => (
          <Link
            key={label}
            href={href}
            className="whitespace-nowrap transition-colors hover:text-accent"
          >
            {label}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
