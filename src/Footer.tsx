import { useState } from "react";
import Github from "@icons-pack/react-simple-icons/icons/SiGithub";
import type { Downloads } from "./downloads";

export function Footer({ version, guide, repo, counts }: {
  counts?: Downloads;
  version?: string | null;
  guide: string;
  repo: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const total = counts && counts.mac + counts.linux;
  return (
    <footer>
      <div className="footer-row">
        {version && <span>v{version}</span>}
        {total !== undefined && (
          <button
            className="downloads"
            aria-expanded={expanded}
            aria-controls="platform-counts"
            onClick={() => setExpanded(!expanded)}
            title="Binary downloads from GitHub releases"
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true">
              <path d="M10 2v10m-4-4 4 4 4-4M3 13v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3" />
            </svg>
            <strong>{total.toLocaleString()}</strong>
            {total === 1 ? "download" : "downloads"}
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
              stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="m2 4 4 4 4-4" />
            </svg>
          </button>
        )}
        <nav>
          <a href={`${guide}/README.md`}>Docs ↗</a>
          <a href={repo}>
            <Github size={16} aria-hidden="true" />
            GitHub ↗
          </a>
        </nav>
      </div>
      {counts && (
        <div id="platform-counts" hidden={!expanded}>
          <dl>
            <div><dt>macOS</dt><dd>{counts.mac.toLocaleString()}</dd></div>
            <div><dt>Linux + Windows (WSL)</dt><dd>{counts.linux.toLocaleString()}</dd></div>
          </dl>
          <a href={`${repo}/releases`}>GitHub releases ↗</a>
        </div>
      )}
    </footer>
  );
}
