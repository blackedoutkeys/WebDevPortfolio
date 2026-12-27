import { useState, type MouseEvent } from "react";
import { site } from "../content";
import { burst } from "../lib/burst";

export function CopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy(event: MouseEvent<HTMLButtonElement>) {
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("copied");
      void burst(button);
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <button type="button" onClick={copy} className="key key-sun min-w-44">
      <span aria-live="polite">
        {status === "copied" ? "Copied" : status === "failed" ? "Select it to copy" : "Copy my email"}
      </span>
    </button>
  );
}
