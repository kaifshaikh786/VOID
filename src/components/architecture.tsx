import androidLogo from "@/assets/logos/android.svg";
import bluetoothLogo from "@/assets/logos/bluetooth.svg";
import expoLogo from "@/assets/logos/expo.svg";
import ghaLogo from "@/assets/logos/githubactions.svg";
import reactLogo from "@/assets/logos/react.svg";
import rustLogo from "@/assets/logos/rust.svg";
import sqliteLogo from "@/assets/logos/sqlite.svg";
import tsLogo from "@/assets/logos/typescript.svg";

type Item = {
  logo: string;
  name: string;
  role: string;
};

const layers: { layer: string; title: string; body: string; items: Item[] }[] = [
  {
    layer: "01 / Client",
    title: "Alert app on the handset",
    body: "The survivor-facing app: SOS broadcast, shelter reports, and chat that all work with airplane mode on.",
    items: [
      { logo: reactLogo, name: "React Native", role: "Alert & chat UI" },
      { logo: expoLogo, name: "Expo", role: "Build + OTA pipeline" },
      { logo: tsLogo, name: "TypeScript", role: "Typed app logic" },
      { logo: androidLogo, name: "Android", role: "Target platform" },
    ],
  },
  {
    layer: "02 / Transport",
    title: "Mesh that needs no tower",
    body: "Alerts are chunked, deduplicated, and relayed hop by hop over Bluetooth Low Energy until they reach a base camp.",
    items: [
      { logo: bluetoothLogo, name: "BLE Mesh", role: "512-byte chunked relay" },
      { logo: sqliteLogo, name: "SQLite", role: "Offline store-and-forward queue" },
    ],
  },
  {
    layer: "03 / Base camp",
    title: "Where responders see it all",
    body: "A Rust base station ingests courier syncs, persists every report, and ranks alerts by severity for rescue teams.",
    items: [
      { logo: rustLogo, name: "Rust + Axum", role: "Base camp server" },
      { logo: ghaLogo, name: "GitHub Actions", role: "Release automation" },
    ],
  },
];

export function Architecture() {
  return (
    <section id="architecture" className="border-b border-border/50">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <span className="mono-label">Architecture</span>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          What we actually built, layer by layer
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          A disaster alert and communication system designed by Void Team to degrade gracefully:
          every layer keeps working when the one above it disappears.
        </p>

        <div className="mt-10 space-y-4">
          {layers.map((l) => (
            <div
              key={l.layer}
              className="grid gap-8 rounded-xl border border-border bg-card/50 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
            >
              <div>
                <span className="font-mono text-xs text-muted-foreground">{l.layer}</span>
                <h3 className="mt-2 text-xl font-bold tracking-tight">{l.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {l.body}
                </p>
              </div>

              <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
                {l.items.map((it) => (
                  <div key={it.name} className="flex items-center gap-3 bg-background p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card">
                      <img
                        src={it.logo}
                        alt={`${it.name} logo`}
                        width={20}
                        height={20}
                        loading="lazy"
                        className="h-5 w-5"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-tight">{it.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{it.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
