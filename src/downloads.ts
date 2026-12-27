const releases = "https://api.github.com/repos/ArcX-Research/manwise/releases";
const binaries = new Map([
  ["manwise-macos-arm64", "mac"],
  ["manwise-macos-x86_64", "mac"],
  ["manwise-linux-aarch64", "linux"],
  ["manwise-linux-x86_64", "linux"],
] as const);

export type Downloads = { mac: number; linux: number; version?: string };

// Both installers fetch a binary and supporting files. Count just the binary.
export async function downloads(): Promise<Downloads> {
  const counts: Downloads = { mac: 0, linux: 0 };
  const signal = AbortSignal.timeout(5000);
  for (let page = 1; ; page++) {
    const response = await fetch(`${releases}?per_page=100&page=${page}`, {
      signal,
    });
    if (!response.ok) throw new Error("Release counts unavailable");
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Invalid release data");
    for (const release of data) {
      if (release.draft || release.prerelease) continue;
      if (
        !counts.version &&
        typeof release.tag_name === "string" &&
        /^v\d+\.\d+\.\d+$/.test(release.tag_name)
      ) {
        counts.version = release.tag_name;
      }
      for (const asset of release.assets) {
        const platform = binaries.get(asset.name);
        if (!platform) continue;
        const n = asset.download_count;
        if (!Number.isSafeInteger(n) || n < 0)
          throw new Error("Invalid download count");
        counts[platform] += n;
      }
    }
    if (!response.headers.get("Link")?.includes('rel="next"')) return counts;
  }
}
