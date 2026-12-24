"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { isLive } from "@/lib/links";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  if (!isLive(email)) return null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="relative z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 font-mono text-xs uppercase tracking-[0.14em] transition-transform duration-200 hover:-translate-y-0.5"
    >
      {copied ? <Check className="size-3.5 text-ok-text" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
