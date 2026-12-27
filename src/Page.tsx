import React from "react";
import Apple from "@icons-pack/react-simple-icons/icons/SiApple";
import Linux from "@icons-pack/react-simple-icons/icons/SiLinux";
import { Footer } from "./Footer";
import { Command, CopyButton } from "./Command";

const repo = "https://github.com/ArcX-Research/manwise";
const guide = `${repo}/blob/main/docs`;
const linux = [
  "curl -fsSL https://download.manwise.dilate.co.ke/install.sh | sh",
  'export PATH="$HOME/.local/bin:$PATH"',
  "manwise",
];

function Windows() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 17 17"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M0 0h8v8H0zm9 0h8v8H9zM0 9h8v8H0zm9 0h8v8H9z" />
    </svg>
  );
}

const systems = [
  {
    name: "macOS",
    Icon: Apple,
    commands: ["brew install asheux/tap/manwise", "manwise"],
    hint: () => (
      <>
        Requires <a href="https://brew.sh/">Homebrew ↗</a>
      </>
    ),
  },
  {
    name: "Linux",
    Icon: Linux,
    commands: linux,
    hint: (linuxGuide: string) => (
      <>
        Requires <a href={linuxGuide}>curl and man ↗</a> on x86-64 or ARM64
        Linux
      </>
    ),
  },
  {
    name: "Windows",
    Icon: Windows,
    commands: linux,
    hint: (linuxGuide: string) => (
      <>
        Run in Ubuntu on{" "}
        <a href="https://learn.microsoft.com/en-us/windows/wsl/install">
          WSL ↗
        </a>{" "}
        with <a href={linuxGuide}>curl and man ↗</a> installed
      </>
    ),
  },
];

export function Page({ logo }: { logo: string }) {
  return (
    <main>
      <header>
        <h1>
          <img src={logo} width="112" height="51" alt="" />
          manwise<span>(1)</span>
        </h1>
        <p>manwise let's your agent find or craft any command you want</p>
      </header>
      <section aria-labelledby="install">
        <h2 id="install">Install manwise</h2>
        <div className="toolbar">
          <div role="tablist" aria-label="Operating system">
            {systems.map(({ name, Icon }) => (
              <button
                key={name}
                id={name}
                type="button"
                role="tab"
                aria-controls={`panel-${name}`}
              >
                <Icon size={18} aria-hidden="true" />
                {name === "Windows" ? "Windows (WSL)" : name}
              </button>
            ))}
          </div>
          <CopyButton all />
        </div>
        {systems.map(({ name, commands, hint }) => (
          <div
            key={name}
            id={`panel-${name}`}
            role="tabpanel"
            aria-labelledby={name}
          >
            <h3>{name === "Windows" ? "Windows (WSL)" : name}</h3>
            {commands.map((line) => (
              <Command key={line} line={line} />
            ))}
            <p className="hint">
              {hint(`${guide}/install.md#linux-and-windows`)}
            </p>
          </div>
        ))}
      </section>
      <Footer repo={repo} guide={guide} />
    </main>
  );
}
