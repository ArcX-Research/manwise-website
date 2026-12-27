import React, { Fragment } from "react";

function CopyIcon() {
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
      <g className="checkmark">
        <path d="m4 12 5 5L20 6" />
      </g>
      <g className="sheets">
        <rect x="8.5" y="8.5" width="12" height="12" rx="2.2" />
        <path d="M15.5 5V4.5a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2H5" />
      </g>
    </svg>
  );
}

export function CopyButton({
  value,
  all = false,
}:
  | {
      value: string;
      all?: false;
    }
  | { value?: never; all: true }) {
  return (
    <button
      type="button"
      className={all ? "copy all" : "copy"}
      aria-label={all ? "Copy all commands" : "Copy " + value}
    >
      <CopyIcon />
      {all && "Copy all"}
      <span className="feedback" role="status"></span>
    </button>
  );
}

function argument(text: string) {
  if (text.startsWith("-")) return <span className="flag">{text}</span>;
  if (text.startsWith("PATH=")) {
    return (
      <>
        PATH=<span className="path">{text.slice(5)}</span>
      </>
    );
  }
  if (!text.startsWith("https://")) return text;

  // Wrap long URLs at dots without inserting spaces in the command.
  return text.split(".").map((part, index) => (
    <Fragment key={index}>
      {index > 0 && (
        <>
          .<wbr />
        </>
      )}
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
          <Fragment key={index}> {argument(arg)}</Fragment>
        ))}
      </code>
      <CopyButton value={line} />
    </div>
  );
}
