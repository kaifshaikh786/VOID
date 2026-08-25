import { createFileRoute, Link } from "@tanstack/react-router";
import { Github } from "lucide-react";

import { SiteShell } from "@/components/site-shell";
import { REPO_URL } from "@/lib/github";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Air-Mesh — Why offline-first rescue messaging" },
      {
        name: "description",
        content:
          "Air-Mesh is an open-source React Native and Expo project for connectivity blackouts: local-only data, honest transport state, and a Rust base camp.",
      },
      { property: "og:title", content: "About Air-Mesh" },
      {
        property: "og:description",
        content: "The story, principles, and stack behind the Air-Mesh offline mesh app.",
      },
    ],
  }),
  component: About,
});

const principles = [
  {
    title: "Honesty over demo magic",
    body: "The app never presents mock peers as live connections. If a transport isn't available, the UI says so instead of faking it.",
  },
  {
    title: "Local first, always",
    body: "Identity, conversations, rescue reports, audit events, themes, and queued actions all live on the device.",
  },
  {
    title: "Deterministic verification",
    body: "One command runs TypeScript, lint, Vitest, Android environment checks, Gradle validation, and Rust tests.",
  },
];

const stack = [
  ["Mobile app", "React Native · Expo Router · Zustand"],
  ["Storage", "SQLite with local audit logging"],
  ["Crypto", "AES-256-GCM · X25519 interfaces"],
  ["Mesh", "BLE service boundary · chunking · TTL routing"],
  ["Base camp", "Rust · Axum · SQLite dashboard"],
  ["Release", "GitHub Actions → signed APK"],
];

function About() {
  return (
    <SiteShell>
      <section className="grid-bg border-b border-border/70">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <span className="mono-label">About</span>
          <h1 className="mt-3 text-4xl font-extrabold">
            A network that lives in people's pockets.
          </h1>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            Air-Mesh started as a hackathon project with a stubborn question: what does a messaging
            app look like when you assume the towers are down? The answer is a store-and-forward
            mesh where shelters write reports offline, couriers physically carry encrypted
            envelopes, and a base camp laptop turns the backlog into prioritized action.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-5 py-14">
        <h2 className="text-2xl font-bold">Principles</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="rounded-lg border border-border bg-card p-5">
              <h3 className="font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-bold">Stack</h2>
        <dl className="mt-6 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
          {stack.map(([k, v]) => (
            <div key={k} className="flex flex-wrap gap-x-6 gap-y-1 px-5 py-4">
              <dt className="mono-label w-40">{k}</dt>
              <dd className="font-mono text-sm text-foreground">{v}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-16 text-2xl font-bold">Limitations</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Air-Mesh is an active project, not certified emergency infrastructure. BLE range,
          Android background restrictions, and battery life all limit real-world reach. Validate it
          on your own devices before relying on it, and always keep official emergency channels as
          your primary option.
        </p>

        <div className="mt-12 flex flex-wrap gap-3">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            <Github className="h-4 w-4" /> Star on GitHub
          </a>
          <Link
            to="/releases"
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm"
          >
            Download the app
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
