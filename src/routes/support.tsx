import { createFileRoute } from "@tanstack/react-router";
import { Bug, Github, LifeBuoy, MessageSquare } from "lucide-react";
import { useState } from "react";

import { SiteShell } from "@/components/site-shell";
import { ISSUES_URL, REPO_URL } from "@/lib/github";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Air-Mesh Support — Report bugs and get help" },
      {
        name: "description",
        content:
          "Troubleshoot BLE discovery, installation, and pairing issues in Air-Mesh, or file a bug report on GitHub.",
      },
      { property: "og:title", content: "Air-Mesh Support" },
      {
        property: "og:description",
        content: "Common fixes, FAQs, and how to reach the Air-Mesh maintainers.",
      },
    ],
  }),
  component: Support,
});

const faqs = [
  {
    q: "No devices show up in Nearby devices",
    a: "Discovery only lists real BLE peers. Grant Bluetooth scan/connect and nearby-device permissions, turn Bluetooth on for both phones, keep them within a few metres, and use a native build — web and unsupported environments intentionally stay empty instead of faking peers.",
  },
  {
    q: "The APK won't install",
    a: "Android blocks sideloading until you allow 'install unknown apps' for the browser or file manager you downloaded with. Also confirm you're on a 64-bit Android device and have enough free storage.",
  },
  {
    q: "Do I need an account or internet?",
    a: "No. Identity, conversations, reports, and audit history are created and stored locally on the device. Nothing is sent to a server unless you sync with a base camp.",
  },
  {
    q: "Messages aren't reaching a distant phone",
    a: "Air-Mesh is store-and-forward. If the destination is out of BLE range, a relay phone or a courier device has to carry the encrypted envelope closer before delivery happens.",
  },
  {
    q: "How do I reset everything?",
    a: "Use local logout/reset in the app. It clears the local identity and device data; there is no remote account to delete.",
  },
];

function Support() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <SiteShell>
      <section className="grid-bg border-b border-border/70">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <span className="mono-label">Help</span>
          <h1 className="mt-3 text-4xl font-extrabold">Support</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Most issues come down to Bluetooth permissions or range. Start here, then open an issue
            if it still doesn't work.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-5 py-14">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: Bug, title: "Report a bug", body: "File an issue with device and OS details.", href: ISSUES_URL },
            { icon: MessageSquare, title: "Ask a question", body: "Open a discussion or issue thread.", href: `${REPO_URL}/discussions` },
            { icon: LifeBuoy, title: "Security concern", body: "Report privately via a GitHub advisory.", href: `${REPO_URL}/security/advisories` },
          ].map((c) => (
            <a
              key={c.title}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50"
            >
              <c.icon className="h-5 w-5 text-primary" />
              <h2 className="mt-3 font-bold">{c.title}</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">{c.body}</p>
            </a>
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-bold">Frequently asked</h2>
        <div className="mt-6 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold hover:text-primary"
              >
                {f.q}
                <span className="font-mono text-primary">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && (
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-primary/20 bg-card p-6">
          <div>
            <h2 className="text-lg font-bold">Still stuck?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Include your Android version, device model, and app version from Releases.
            </p>
          </div>
          <a
            href={`${ISSUES_URL}/new`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            <Github className="h-4 w-4" /> Open an issue
          </a>
        </div>
      </div>
    </SiteShell>
  );
}
