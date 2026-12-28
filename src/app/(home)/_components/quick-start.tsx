"use client";

import { Check, Copy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const hosts = [
  {
    id: "claude-code",
    label: "Claude Code",
    wire: "kimetsu setup --host claude-code",
  },
  { id: "codex", label: "Codex", wire: "kimetsu setup --host codex" },
  {
    id: "cursor",
    label: "Cursor",
    wire: "kimetsu init\nkimetsu plugin install cursor",
  },
  { id: "pi", label: "Pi", wire: "kimetsu setup --host pi" },
  { id: "openclaw", label: "OpenClaw", wire: "kimetsu setup --host openclaw" },
];

const installers = [
  { id: "npm", label: "npm", command: "npm install -g kimetsu-ai" },
  {
    id: "cargo",
    label: "Cargo (Rust)",
    command: "cargo install kimetsu-cli --features network,pi,openclaw",
  },
];

export function QuickStart() {
  const [host, setHost] = useState(hosts[0].id);
  const [installer, setInstaller] = useState(installers[0].id);
  const [feedback, setFeedback] = useState({ command: "", ok: false });
  const wire = hosts.find((item) => item.id === host)?.wire ?? hosts[0].wire;
  const install =
    installers.find((item) => item.id === installer)?.command ??
    installers[0].command;
  const command = `${install}\n${wire}\nkimetsu doctor --selftest`;
  const currentFeedback = feedback.command === command;

  async function copyCommands() {
    try {
      await navigator.clipboard.writeText(command);
      setFeedback({ command, ok: true });
    } catch {
      setFeedback({ command, ok: false });
    }
  }

  return (
    <section
      id="get-started"
      aria-labelledby="setup-title"
      className="km-section scroll-mt-24"
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <h2 id="setup-title" className="km-heading">
            Install Kimetsu
          </h2>
          <p className="km-text-md mt-4 max-w-md text-fd-muted-foreground">
            Choose an install method and your agent, then run the commands from
            your project directory. Available for Linux, macOS, and Windows.
          </p>
          <ol className="km-text-sm mt-5 max-w-md list-decimal space-y-3 pl-5 leading-6 text-fd-muted-foreground">
            <li>Install the binary and connect it to this project.</li>
            <li>Run the self-test to record a memory and retrieve it.</li>
            <li>
              Restart your agent so it loads the new integration.
              {host === "cursor"
                ? " In Cursor, ask the agent to use Kimetsu’s memory tools."
                : " Your next session can use the project’s memory."}
            </li>
          </ol>
          <Link
            href="/docs/install"
            className="km-text-link km-text-link-target mt-4"
          >
            All installation options →
          </Link>
        </div>
        <div className="min-w-0 rounded-2xl border border-fd-border bg-fd-card">
          <div className="flex flex-wrap items-center gap-3 border-b border-fd-border p-4">
            <label
              htmlFor="setup-installer"
              className="km-text-sm leading-5 font-medium"
            >
              Install with
            </label>
            <select
              id="setup-installer"
              name="installer"
              autoComplete="off"
              value={installer}
              onChange={(event) => {
                setInstaller(event.target.value);
                setFeedback({ command: "", ok: false });
              }}
              className="km-text-sm min-h-11 rounded-lg border border-fd-border bg-fd-background px-3 text-fd-foreground"
            >
              {installers.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-fd-border p-4">
            <div className="flex items-center gap-3">
              <label
                htmlFor="setup-host"
                className="km-text-sm leading-5 font-medium"
              >
                Your agent
              </label>
              <select
                id="setup-host"
                name="host"
                autoComplete="off"
                value={host}
                onChange={(event) => {
                  setHost(event.target.value);
                  setFeedback({ command: "", ok: false });
                }}
                className="km-text-sm min-h-11 rounded-lg border border-fd-border bg-fd-background px-3 text-fd-foreground"
              >
                {hosts.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={copyCommands}
              className="km-copy-button"
            >
              {currentFeedback && feedback.ok ? (
                <Check aria-hidden className="size-4" />
              ) : (
                <Copy aria-hidden className="size-4" />
              )}
              {currentFeedback && feedback.ok ? "Copied" : "Copy commands"}
            </button>
          </div>
          <pre className="km-install-command whitespace-pre-wrap break-words p-5 leading-8">
            <code translate="no">{command}</code>
          </pre>
          <div className="km-text-xs border-t border-fd-border px-5 py-3 leading-5 text-fd-muted-foreground">
            <p>
              {installer === "cargo"
                ? "Requires Rust 1.94.1 or newer. Includes peer networking and all listed host integrations."
                : "Requires Node.js and npm. No Rust toolchain needed; peer networking is included."}{" "}
              Starts with keyword retrieval, with no model download.{" "}
              {/* Use document navigation so Back also restores the homepage
                  after arriving here through its native #get-started link. */}
              <a
                href={
                  installer === "cargo"
                    ? "/docs/install#cargo"
                    : "/docs/install#npm"
                }
                className="km-text-link"
              >
                Enable local semantic search
              </a>
              {installer === "cargo" ? " with an embeddings build." : "."}
            </p>
            <p aria-live="polite" role="status">
              {currentFeedback
                ? feedback.ok
                  ? "Commands copied to clipboard."
                  : "Copy is unavailable. Select and copy the commands above."
                : ""}
            </p>
          </div>
          <noscript>
            <p className="km-text-sm px-5 pb-4 leading-5">
              For other agents, use the{" "}
              <a className="underline" href="/docs/install/">
                installation guide
              </a>
              .
            </p>
          </noscript>
        </div>
      </div>
    </section>
  );
}
