"use client";

import { copyText, pageUrl, scrollToId } from "./clipboard";
import { useFlash } from "./useFlash";

/** "#" link shown on heading hover; clicking jumps to the section and copies its URL. */
export default function HeadingAnchor({ id, label }: { id: string; label: string }) {
  const [copied, flash] = useFlash();
  const [failed, flashFail] = useFlash();

  return (
    <span className="relative ml-2 inline-flex align-middle">
      <a
        href={`#${id}`}
        aria-label={`Copy link to section: ${label}`}
        onClick={async (e) => {
          e.preventDefault();
          scrollToId(id);
          if (await copyText(pageUrl(id))) flash();
          else flashFail();
        }}
        className="rounded-md px-1 font-mono text-[0.7em] font-normal text-brand/80 opacity-0 transition-opacity hover:text-brand focus-visible:opacity-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-brand group-hover:opacity-100 [@media(hover:none)]:opacity-40"
      >
        #
      </a>
      <span
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute left-full top-1/2 ml-1 -translate-y-1/2 whitespace-nowrap rounded-full border border-emerald-300/30 bg-emerald-300/10 px-2 py-0.5 font-mono text-[11px] font-normal tracking-normal text-emerald-200 transition-opacity motion-reduce:transition-none ${
          copied || failed ? "opacity-100" : "opacity-0"
        }`}
      >
        {copied ? "Link copied" : failed ? "Link in address bar" : ""}
      </span>
    </span>
  );
}
