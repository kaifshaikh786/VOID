import { Link } from "@tanstack/react-router";
import { Github, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

import { REPO_URL } from "@/lib/github";

const nav = [
  { to: "/", label: "Home" },
  { to: "/releases", label: "Releases" },
  { to: "/docs", label: "Docs" },
  { to: "/support", label: "Support" },
  { to: "/about", label: "About" },
] as const;

export function MeshMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 3 29 27H3L16 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="3" r="2.6" fill="currentColor" />
      <circle cx="29" cy="27" r="2.6" fill="currentColor" />
      <circle cx="3" cy="27" r="2.6" fill="currentColor" />
      <circle cx="16" cy="18" r="2" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link to="/" className="flex items-center gap-2.5">
            <MeshMark className="h-6 w-6" />
            <span className="text-sm font-extrabold tracking-tight">AirMesh</span>
          </Link>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-border/70 bg-card/60 px-1.5 py-1 md:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "bg-secondary text-foreground" }}
                inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}
                className="rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-semibold text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <Link
              to="/releases"
              className="hidden rounded-full bg-primary px-4 py-2 text-[13px] font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Get Started
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="rounded-full border border-border p-2 text-muted-foreground md:hidden"
              aria-label="Toggle navigation"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-border/60 px-5 py-3 md:hidden">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-2 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main>{children}</main>

      <footer className="mt-24 border-t border-border/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <MeshMark className="h-5 w-5" />
              <span className="text-xs font-extrabold tracking-tight">AirMesh</span>
            </div>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Disaster alert & communication system. Built by Void Team. Open source, offline-first,
              no account required.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted-foreground">
            {nav.slice(1).map((item) => (
              <Link key={item.to} to={item.to} className="font-semibold hover:text-foreground">
                {item.label}
              </Link>
            ))}
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="font-semibold hover:text-foreground">
              Source
            </a>
          </div>
        </div>
        <div className="border-t border-border/70 px-5 py-4">
          <p className="mx-auto max-w-6xl font-mono text-[11px] text-muted-foreground">
            © {new Date().getFullYear()} Air-Mesh · Made by Void Team · Open source
          </p>
        </div>
      </footer>
    </div>
  );
}
