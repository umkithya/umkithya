"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { copyText, pageUrl } from "./clipboard";
import { useFlash } from "./useFlash";

const noop = () => () => {};
const canNativeShare = () => typeof navigator !== "undefined" && typeof navigator.share === "function";

type Network = { name: string; icon: ReactNode; href: (url: string, title: string) => string };

const e = encodeURIComponent;

const networks: Network[] = [
  {
    name: "X",
    href: (url, title) => `https://twitter.com/intent/tweet?url=${e(url)}&text=${e(title)}`,
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${e(url)}`,
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: (url, title) => `https://t.me/share/url?url=${e(url)}&text=${e(title)}`,
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        <path d="M21.94 4.3 18.7 19.58c-.24 1.08-.88 1.35-1.79.84l-4.94-3.64-2.38 2.29c-.26.26-.48.48-.99.48l.35-5.02 9.14-8.26c.4-.35-.09-.55-.62-.2L6.17 13.2l-4.86-1.52c-1.06-.33-1.08-1.06.22-1.57L20.5 2.8c.88-.33 1.65.2 1.44 1.5z" />
      </svg>
    ),
  },
];

const iconOnly = "w-9 shrink-0 justify-center";
const labelled = "px-3.5";
const btn =
  "inline-flex h-9 items-center gap-2 rounded-full border border-line bg-panel/60 text-sm text-mute transition-colors hover:border-white/20 hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-brand motion-reduce:transition-none";

/**
 * Share actions for the current page. URLs are built at click time from
 * window.location, so the static export works under any host or basePath.
 */
export default function ShareBar({ title, compact = false }: { title: string; compact?: boolean }) {
  const [copied, flash] = useFlash();
  const [failed, flashFail] = useFlash();
  const native = useSyncExternalStore(noop, canNativeShare, () => false);

  const open = (n: Network) => {
    window.open(n.href(pageUrl(), title), "_blank", "noopener,noreferrer,width=640,height=640");
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {!compact && <span className="mr-1 font-mono text-xs uppercase tracking-[0.2em] text-mute">Share</span>}
      <button
        type="button"
        onClick={async () => {
          if (await copyText(pageUrl())) flash();
          else flashFail();
        }}
        className={`${btn} ${labelled} ${copied ? "!border-emerald-300/30 !bg-emerald-300/10 !text-emerald-200" : ""}`}
      >
        {copied ? (
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M6.5 9.5a3 3 0 0 0 4.24 0l2.12-2.12a3 3 0 0 0-4.24-4.24l-.7.7M9.5 6.5a3 3 0 0 0-4.24 0L3.14 8.62a3 3 0 0 0 4.24 4.24l.7-.7" strokeLinecap="round" />
          </svg>
        )}
        <span aria-live="polite">{copied ? "Copied!" : failed ? "Copy failed" : "Copy link"}</span>
      </button>
      {networks.map((n) => (
        <button
          key={n.name}
          type="button"
          onClick={() => open(n)}
          aria-label={`Share on ${n.name}`}
          title={`Share on ${n.name}`}
          className={`${btn} ${compact ? iconOnly : labelled}`}
        >
          {n.icon}
          {!compact && <span>{n.name}</span>}
        </button>
      ))}
      {native && (
        <button
          type="button"
          aria-label="Share via device"
          title="Share…"
          onClick={() => {
            navigator.share({ title, url: pageUrl() }).catch(() => {});
          }}
          className={`${btn} ${compact ? iconOnly : labelled}`}
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M8 10V2M5 4.5 8 1.5l3 3M4 7H3v7.5h10V7h-1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {!compact && <span>More</span>}
        </button>
      )}
    </div>
  );
}
