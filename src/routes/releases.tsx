import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Download, ExternalLink } from "lucide-react";

import { SiteShell } from "@/components/site-shell";
import { RELEASES_URL, formatBytes, formatDate, releasesQuery } from "@/lib/github";

export const Route = createFileRoute("/releases")({
  head: () => ({
    meta: [
      { title: "Air-Mesh Releases — Download the latest Android build" },
      {
        name: "description",
        content:
          "Every Air-Mesh release with version notes, APK downloads, file sizes, and publish dates, pulled live from GitHub Releases.",
      },
      { property: "og:title", content: "Air-Mesh Releases" },
      {
        property: "og:description",
        content: "Latest Air-Mesh APK downloads and what changed in each version.",
      },
    ],
  }),
  component: Releases,
});

function Releases() {
  const { data, isLoading, isError } = useQuery(releasesQuery);

  return (
    <SiteShell>
      <section className="grid-bg border-b border-border/70">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <span className="mono-label">Downloads</span>
          <h1 className="mt-3 text-4xl font-extrabold">Releases</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Signed Android builds produced by GitHub Actions. Enable "install unknown apps" for your
            browser, then open the downloaded APK.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-5 py-14">
        {isLoading && <p className="font-mono text-sm text-muted-foreground">Loading releases…</p>}

        {isError && (
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">
              Couldn't reach GitHub right now.{" "}
              <a
                href={RELEASES_URL}
                target="_blank"
                rel="noreferrer"
                className="text-primary underline"
              >
                Open releases on GitHub
              </a>
              .
            </p>
          </div>
        )}

        <div className="space-y-5">
          {data?.map((release, i) => {
            const apk = release.assets.find((a) => a.name.toLowerCase().endsWith(".apk"));
            return (
              <article key={release.id} className="rounded-lg border border-border bg-card p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-mono text-xl font-bold text-foreground">
                    {release.tag_name}
                  </h2>
                  {i === 0 && (
                    <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-widest text-primary">
                      Latest
                    </span>
                  )}
                  {release.prerelease && (
                    <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                      Pre-release
                    </span>
                  )}
                  <span className="ml-auto font-mono text-xs text-muted-foreground">
                    {formatDate(release.published_at)}
                  </span>
                </div>

                {release.body && (
                  <pre className="mt-4 max-h-72 overflow-auto whitespace-pre-wrap border-l-2 border-border pl-4 font-mono text-[13px] leading-relaxed text-muted-foreground">
                    {release.body.trim()}
                  </pre>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {apk && (
                    <a
                      href={apk.browser_download_url}
                      className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                    >
                      <Download className="h-4 w-4" /> {apk.name}
                      <span className="font-mono text-xs opacity-70">{formatBytes(apk.size)}</span>
                    </a>
                  )}
                  <a
                    href={release.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    On GitHub <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {data?.length === 0 && (
          <p className="text-sm text-muted-foreground">No published releases yet.</p>
        )}
      </div>
    </SiteShell>
  );
}
