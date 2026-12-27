import React from "react";
import Github from "@icons-pack/react-simple-icons/icons/SiGithub";

export function Footer({ guide, repo }: { guide: string; repo: string }) {
  return (
    <footer>
      <div className="footer-row">
        <a id="version" href={`${repo}/releases/latest`}>
          Latest release ↗
        </a>
        <button
          className="downloads"
          aria-expanded="false"
          hidden
          aria-controls="platform-counts"
          title="Binary downloads from GitHub releases"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 2v10m-4-4 4 4 4-4M3 13v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3" />
          </svg>
          <strong /> <span>downloads</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="m2 4 4 4 4-4" />
          </svg>
        </button>
        <nav>
          <a href={`${guide}/README.md`}>Docs ↗</a>
          <a href={repo}>
            <Github size={16} aria-hidden="true" />
            GitHub ↗
          </a>
        </nav>
      </div>
      <div id="platform-counts" hidden>
        <dl>
          <div>
            <dt>macOS</dt>
            <dd></dd>
          </div>
          <div>
            <dt>Linux + Windows (WSL)</dt>
            <dd></dd>
          </div>
        </dl>
        <a href={`${repo}/releases`}>GitHub releases ↗</a>
      </div>
    </footer>
  );
}
