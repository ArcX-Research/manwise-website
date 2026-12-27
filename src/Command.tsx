import { Fragment, useEffect, useRef, useState } from "react";

function CopyIcon({ done }: { done: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {done ? (
        <path d="m4 12 5 5L20 6" />
      ) : (
        <>
          <rect x="8.5" y="8.5" width="12" height="12" rx="2.2" />
          <path d="M15.5 5V4.5a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2H5" />
        </>
      )}
    </svg>
  );
}

export function CopyButton({
  value,
  all = false,
}: {
  value: string;
  all?: boolean;
}) {
  const [message, setMessage] = useState("");
  const timeout = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timeout.current), []);

  async function copy() {
    let next = "Copied";
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      next = "Select and copy manually";
    }
    window.clearTimeout(timeout.current);
    setMessage(next);
    timeout.current = window.setTimeout(
      () => setMessage(""),
      next === "Copied" ? 1700 : 3500,
    );
  }

  return (
    <button
      type="button"
      className={all ? "copy all" : "copy"}
      aria-label={all ? "Copy all commands" : "Copy " + value}
      onClick={copy}
      data-done={message === "Copied"}
    >
      <CopyIcon done={message === "Copied"} />
      {all && "Copy all"}
      <span className="feedback" role="status">
        {message}
      </span>
    </button>
  );
}

function argument(text: string) {
  if (text.startsWith("-")) return <span className="flag">{text}</span>;
  if (text.startsWith("PATH=")) {
    return <>PATH=<span className="path">{text.slice(5)}</span></>;
  }
  if (!text.startsWith("https://")) return text;

  // Wrap long URLs at dots without inserting spaces in the command.
  return text.split(".").map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <>.<wbr /></>}
      {part}
    </Fragment>
  ));
}

export function Command({ line }: { line: string }) {
  const [program, ...args] = line.split(" ");
  return (
    <div className="command">
      <code>
        <b>{program}</b>
        {args.map((arg, index) => (
          <Fragment key={index}>
            {" "}
            {argument(arg)}
          </Fragment>
        ))}
      </code>
      <CopyButton value={line} />
    </div>
  );
}
