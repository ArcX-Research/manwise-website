import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createRoot } from "react-dom/client";
import Apple from "@icons-pack/react-simple-icons/icons/SiApple";
import Linux from "@icons-pack/react-simple-icons/icons/SiLinux";
import Github from "@icons-pack/react-simple-icons/icons/SiGithub";
import { Command, CopyButton } from "./Command";
import "./style.css";

const repo = "https://github.com/ArcX-Research/manwise";
const manifest = "https://download.manwise.dilate.co.ke/latest.json";
const formula =
  "https://raw.githubusercontent.com/asheux/homebrew-tap/main/Formula/manwise.rb";
const linuxGuide = `${repo}/blob/main/docs/install.md#linux-and-windows`;
const linux = [
  "curl -fsSL https://download.manwise.dilate.co.ke/install.sh | sh",
  "~/.local/bin/manwise",
];

function check(url: string) {
  return fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) });
}

async function latestRelease() {
  const response = await check(manifest);
  if (!response.ok) return null;
  const { tag, version } = await response.json();
  if (typeof version !== "string" || !/^\d+\.\d+\.\d+$/.test(version)) return null;
  return tag === `v${version}` ? version : null;
}

async function hasFormula(version: string) {
  const response = await check(formula);
  if (!response.ok) return false;
  const text = await response.text();
  return (
    text.includes("class Manwise < Formula") &&
    text.includes(`version "${version}"`)
  );
}

function Notice({ mac = false, pending }: { mac?: boolean; pending: boolean }) {
  const branch = mac ? "main" : "frontier";
  return (
    <p className="notice" role="status">
      {pending ? "Checking for installers…" : (
        <>
          {mac ? "No Homebrew package yet." : "Installers aren’t available yet."}{" "}
          <a href={`${repo}/blob/${branch}/docs/build.md`}>Build from source ↗</a>
        </>
      )}
    </p>
  );
}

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
    hint: (
      <>
        Requires <a href="https://brew.sh/">Homebrew ↗</a>
      </>
    ),
  },
  {
    name: "Linux",
    Icon: Linux,
    commands: linux,
    hint: (
      <>
        Requires <a href={linuxGuide}>curl and man ↗</a> on x86-64 or
        ARM64 Linux
      </>
    ),
  },
  {
    name: "Windows",
    Icon: Windows,
    commands: linux,
    hint: (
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

function detectSystem() {
  if (navigator.platform.startsWith("Win")) return 2;
  if (
    navigator.platform.startsWith("Linux") &&
    !navigator.userAgent.includes("Android")
  )
    return 1;
  return 0;
}

function Installer({ brew }: { brew?: boolean }) {
  const [active, setActive] = useState(detectSystem);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { name, commands, hint } = systems[active];
  const ready = name !== "macOS" || brew;

  function navigate(event: KeyboardEvent) {
    const last = systems.length - 1;
    let next;
    switch (event.key) {
      case "ArrowRight":
        next = active === last ? 0 : active + 1;
        break;
      case "ArrowLeft":
        next = active === 0 ? last : active - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section aria-labelledby="install">
      <h2 id="install">Install manwise</h2>
      <div className="toolbar">
        <div role="tablist" aria-label="Operating system" onKeyDown={navigate}>
          {systems.map(({ name, Icon }, index) => (
            <button
              key={name}
              id={name}
              type="button"
              role="tab"
              aria-controls="instructions"
              ref={(node) => {
                tabs.current[index] = node;
              }}
              aria-selected={index === active}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
            >
              <Icon size={18} aria-hidden="true" />
              {name === "Windows" ? "Windows (WSL)" : name}
            </button>
          ))}
        </div>
        {ready && <CopyButton key={name} all value={commands.join(" &&\n")} />}
      </div>
      <div key={name} id="instructions" role="tabpanel" aria-labelledby={name}>
        {ready ? (
          <>
            {commands.map((line) => (
              <Command key={line} line={line} />
            ))}
            <p className="hint">{hint}</p>
          </>
        ) : (
          <Notice mac pending={brew === undefined} />
        )}
      </div>
    </section>
  );
}

function App() {
  const [version, setVersion] = useState<string | null>();
  const [brew, setBrew] = useState<boolean>();
  const branch = version ? "main" : "frontier";

  useEffect(() => {
    async function load() {
      const release = await latestRelease().catch(() => null);
      setVersion(release);
      if (release) setBrew(await hasFormula(release).catch(() => false));
    }
    load();
  }, []);

  return (
    <main className={version ? undefined : "unreleased"}>
      <header>
        <h1>
          <img src="/book.svg" width="112" height="51" alt="" />
          manwise<span>(1)</span>
        </h1>
        <p>manwise let's your agent find or craft any command you want</p>
      </header>
      {version ? (
        <Installer brew={brew} />
      ) : (
        <Notice pending={version === undefined} />
      )}
      <footer>
        {version && <span>v{version}</span>}
        <a href={`${repo}/blob/${branch}/docs/README.md`}>Docs ↗</a>
        <a href={repo}>
          <Github size={16} aria-hidden="true" />
          GitHub ↗
        </a>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
