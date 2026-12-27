import { useRef, useState, type KeyboardEvent } from "react";
import { createRoot } from "react-dom/client";
import Apple from "@icons-pack/react-simple-icons/icons/SiApple";
import Linux from "@icons-pack/react-simple-icons/icons/SiLinux";
import Github from "@icons-pack/react-simple-icons/icons/SiGithub";
import { Command, CopyButton } from "./Command";
import "./style.css";

const repo = "https://github.com/ArcX-Research/manwise";
const branch = "feat/terminal";
const install = [
  `git clone -b ${branch} ${repo}`,
  'make -C manwise install PREFIX="$HOME/.local"',
  "~/.local/bin/manwise",
];
const linux = [
  "sudo apt update",
  "sudo apt install git build-essential man-db manpages",
  ...install,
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
    commands: install,
    hint: (
      <>
        Requires{" "}
        <a href="https://developer.apple.com/documentation/xcode/installing-the-command-line-tools">
          Xcode Command Line Tools ↗
        </a>
      </>
    ),
  },
  {
    name: "Linux",
    Icon: Linux,
    commands: linux,
    hint: "Run in a Debian or Ubuntu terminal",
  },
  {
    name: "Windows",
    Icon: Windows,
    commands: linux,
    hint: (
      <>
        Run in Ubuntu on{" "}
        <a href="https://learn.microsoft.com/en-us/windows/wsl/install">
          Windows Subsystem for Linux ↗
        </a>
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

function Installer() {
  const [active, setActive] = useState(detectSystem);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { name, commands, hint } = systems[active];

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
        <CopyButton key={name} all value={commands.join(" &&\n")} />
      </div>
      <div key={name} id="instructions" role="tabpanel" aria-labelledby={name}>
        {commands.map((line) => (
          <Command key={line} line={line} />
        ))}
        <p className="hint">{hint}</p>
      </div>
    </section>
  );
}

function App() {
  return (
    <main>
      <header>
        <h1>
          <img src="/book.svg" width="112" height="51" alt="" />
          manwise<span>(1)</span>
        </h1>
        <p>manwise let's your agent find or craft any command you want</p>
      </header>
      <Installer />
      <footer>
        <span>v0.2.0</span>
        <a href={`${repo}/blob/${branch}/README.md`}>Docs ↗</a>
        <a href={`${repo}/tree/${branch}`}>
          <Github size={16} aria-hidden="true" />
          GitHub ↗
        </a>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
