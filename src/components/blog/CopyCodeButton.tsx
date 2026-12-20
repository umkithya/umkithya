"use client";

import { copyText } from "./clipboard";
import { useFlash } from "./useFlash";

export default function CopyCodeButton({ code }: { code: string }) {
  const [copied, flash] = useFlash();
  const [failed, flashFail] = useFlash();

  return (
    <button
      type="button"
      onClick={async () => {
        if (await copyText(code)) flash();
        else flashFail();
      }}
      aria-label={copied ? "Code copied" : "Copy code to clipboard"}
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[11px] transition-colors ${
        copied
          ? "border-emerald-300/30 bg-emerald-300/10 text-emerald-200"
          : "border-line text-mute hover:border-white/20 hover:bg-white/5 hover:text-white"
      }`}
    >
      {copied ? (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
          <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
          <path d="M10.5 5.5V3.5A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h2" />
        </svg>
      )}
      <span aria-live="polite">{copied ? "Copied" : failed ? "Copy failed" : "Copy"}</span>
    </button>
  );
}
