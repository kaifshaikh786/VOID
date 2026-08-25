import { queryOptions } from "@tanstack/react-query";

export const REPO = "kaifshaikh786/AiR-MesH";
export const REPO_URL = `https://github.com/${REPO}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const ISSUES_URL = `${REPO_URL}/issues`;

export type ReleaseAsset = {
  name: string;
  browser_download_url: string;
  size: number;
  download_count: number;
};

export type Release = {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  published_at: string | null;
  prerelease: boolean;
  assets: ReleaseAsset[];
};

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
  if (!res.ok) throw new Error(`GitHub request failed (${res.status})`);
  return (await res.json()) as T;
}

export const releasesQuery = queryOptions({
  queryKey: ["releases", REPO],
  queryFn: () => fetchJson<Release[]>(`https://api.github.com/repos/${REPO}/releases?per_page=20`),
  staleTime: 5 * 60 * 1000,
});

export function formatBytes(bytes: number) {
  if (!bytes) return "—";
  const mb = bytes / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${(bytes / 1024).toFixed(0)} KB`;
}

export function formatDate(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function apkAsset(release: Release | undefined) {
  return release?.assets.find((a) => a.name.toLowerCase().endsWith(".apk"));
}
