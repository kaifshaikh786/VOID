import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import { SiteShell } from "@/components/site-shell";
import { REPO_URL } from "@/lib/github";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "Air-Mesh Docs — Install, pair devices, run the base camp" },
      {
        name: "description",
        content:
          "Install guide, permissions, nearby-device pairing, developer quick start, and base camp server setup for Air-Mesh.",
      },
      { property: "og:title", content: "Air-Mesh Documentation" },
      {
        property: "og:description",
        content: "Setup, pairing, permissions, and developer commands for Air-Mesh.",
      },
    ],
  }),
  component: Docs,
});

const sections = [
  {
    id: "install",
    title: "Install on Android",
    steps: [
      "Download app-release.apk from the Releases page.",
      "Allow your browser to install unknown apps when prompted.",
      "Open the APK and install. No account, email, or internet is required.",
      "Create a local identity on first launch.",
    ],
  },
  {
    id: "permissions",
    title: "Permissions you'll be asked for",
    steps: [
      "Bluetooth scan and connect — required to discover and reach nearby peers.",
      "Nearby Wi-Fi devices — used by the discovery boundary on newer Android versions.",
      "Microphone — optional, only for voice-related actions.",
      "Notifications — alerts for SOS and incoming relayed messages.",
    ],
  },
  {
    id: "pairing",
    title: "Connect to nearby devices",
    steps: [
      "Tap New conversation — it opens Nearby devices, not Settings.",
      "Start a real BLE scan; only discovered peers are listed, with RSSI and distance labels.",
      "Connect, then pair contacts manually to exchange keys.",
      "Out-of-range destinations are reached through relay phones or a courier device.",
    ],
  },
  {
    id: "dev",
    title: "Developer quick start",
    code: ["pnpm install", "pnpm dev", "pnpm verify:all"],
    steps: [
      "verify:all runs TypeScript, lint, Vitest, Android env checks, Gradle validation, and Rust tests.",
      "Use a physical Android device for BLE and permission validation.",
    ],
  },
  {
    id: "basecamp",
    title: "Base camp server",
    code: ["cd base-laptop", "MOCK_AI=1 cargo test", "MOCK_AI=1 cargo run"],
    steps: [
      "Rust/Axum server persisting reports, audit entries, and prioritized actions in SQLite.",
      "Serves a dashboard backed by the live API with honest empty states.",
    ],
  },
];

function Docs() {
  return (
    <SiteShell>
      <section className="grid-bg border-b border-border/70">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <span className="mono-label">Documentation</span>
          <h1 className="mt-3 text-4xl font-extrabold">Docs</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Everything you need to install Air-Mesh, connect devices, and run the project locally.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-12 px-5 py-14 lg:grid-cols-[200px_1fr]">
        <nav className="hidden h-fit lg:sticky lg:top-24 lg:block">
          <p className="mono-label">On this page</p>
          <ul className="mt-3 space-y-2 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-muted-foreground hover:text-primary">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-12">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="text-2xl font-bold">{s.title}</h2>
              {s.code && (
                <pre className="mt-4 overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-[13px] text-primary">
                  {s.code.join("\n")}
                </pre>
              )}
              <ul className="mt-4 space-y-2.5">
                {s.steps.map((step) => (
                  <li key={step} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {step}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-bold">Full technical docs</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Architecture, testing strategy, release process, and FAQ live in the repository under{" "}
              <code className="font-mono text-primary">docs/</code>.
            </p>
            <a
              href={`${REPO_URL}/tree/main/docs`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm hover:border-primary/50"
            >
              Browse docs/ <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
