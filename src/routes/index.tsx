import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Download,
  Github,
  Radio,
  ShieldCheck,
  Siren,
  WifiOff,
  Server,
  QrCode,
} from "lucide-react";

import heroImage from "@/assets/mesh-hero.jpg";
import { Architecture } from "@/components/architecture";
import { SiteShell } from "@/components/site-shell";
import { REPO_URL, RELEASES_URL, apkAsset, formatBytes, releasesQuery } from "@/lib/github";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Air-Mesh — Offline peer-to-peer messaging & rescue coordination" },
      {
        name: "description",
        content:
          "Download Air-Mesh for Android: offline-first BLE mesh messaging, SOS, and shelter reporting that works when networks don't.",
      },
      { property: "og:title", content: "Air-Mesh — Messaging without a network" },
      {
        property: "og:description",
        content:
          "Offline-first peer-to-peer messaging and rescue coordination. Download the latest APK.",
      },
    ],
  }),
  component: Home,
});

const features = [
  {
    icon: WifiOff,
    title: "Offline by default",
    body: "Identity, chats, reports, and audit history live on the device. No signup, no server, no internet needed.",
  },
  {
    icon: Radio,
    title: "BLE mesh transport",
    body: "512-byte chunking, deduplication, and TTL routing relay messages hop by hop between nearby devices.",
  },
  {
    icon: Siren,
    title: "Rescue coordination",
    body: "Shelter reports with severity and needs capture, courier sync states, SOS actions, and report filters.",
  },
  {
    icon: ShieldCheck,
    title: "Encrypted boundary",
    body: "AES-256-GCM and X25519 interfaces, manual contact pairing, and local audit logging on SQLite.",
  },
  {
    icon: Server,
    title: "Base camp server",
    body: "A Rust/Axum base station receives courier syncs, persists reports, and prioritizes actions on a dashboard.",
  },
  {
    icon: QrCode,
    title: "Honest UI",
    body: "No fake peers. Discovery shows only real BLE devices with RSSI, distance labels, and truthful empty states.",
  },
];

const topology = [
  { step: "01", name: "Shelter", body: "Creates local reports and messages while fully offline." },
  { step: "02", name: "Courier", body: "Physically carries encrypted envelopes between locations." },
  { step: "03", name: "Relay phones", body: "Forward traffic hop by hop when the target is out of range." },
  { step: "04", name: "Base camp", body: "Receives courier sync over BLE or local HTTP and prioritizes." },
];

function Home() {
  const { data } = useQuery(releasesQuery);
  const latest = data?.find((r) => !r.prerelease) ?? data?.[0];
  const apk = apkAsset(latest);

  return (
    <SiteShell>
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="star-field pointer-events-none absolute inset-0 opacity-80" />
        <div className="halo pointer-events-none absolute inset-x-0 bottom-0 h-2/3" />
        <img
          src={heroImage}
          alt=""
          width={1600}
          height={1008}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.08] grayscale"
        />
        <div className="relative mx-auto max-w-4xl px-5 py-28 text-center sm:py-36">
          <span className="mono-label inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {latest ? `Latest ${latest.tag_name}` : "Android release available"}
          </span>
          <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Disaster alerts that travel
            <br />
            without a network.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Air-Mesh is a disaster alert and communication system by Void Team. Phones form a
            Bluetooth mesh, carry SOS alerts and rescue reports hop by hop, and keep responders
            coordinated without a single tower.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={apk?.browser_download_url ?? RELEASES_URL}
              className="glow-ring inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" />
              Download APK
              {apk && (
                <span className="font-mono text-xs opacity-60">{formatBytes(apk.size)}</span>
              )}
            </a>
            <Link
              to="/releases"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-bold text-foreground transition-colors hover:bg-secondary"
            >
              Release notes <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-muted-foreground hover:text-foreground"
            >
              <Github className="h-4 w-4" /> View source
            </a>
          </div>

          <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              ["Platform", "Android"],
              ["Transport", "BLE mesh"],
              ["Accounts", "None"],
              ["License", "Open source"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="mono-label">{k}</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="grid-bg border-b border-border/70">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <span className="mono-label">What's inside</span>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Built for the worst-case day</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="bg-card p-6">
                <f.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Architecture />

      <section className="border-b border-border/70">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <span className="mono-label">Store-and-forward topology</span>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">How a message travels</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {topology.map((t) => (
              <div key={t.step} className="rounded-lg border border-border bg-card/60 p-5">
                <span className="font-mono text-xs text-primary">{t.step}</span>
                <h3 className="mt-3 font-bold">{t.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="glow-ring rounded-xl border border-border bg-card p-10 text-center">
          <h2 className="text-3xl font-extrabold">Install it before you need it.</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
            Sideload the APK on two or more Android devices, create a local identity, and you have a
            working mesh in under two minutes.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={apk?.browser_download_url ?? RELEASES_URL}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
            >
              <Download className="h-4 w-4" /> Get the latest build
            </a>
            <Link
              to="/docs"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-bold"
            >
              Read the docs
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
