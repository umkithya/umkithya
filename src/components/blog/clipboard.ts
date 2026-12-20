// Small browser helpers shared by the blog's client components.

/** Copies text to the clipboard, falling back to execCommand on insecure origins. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/** Absolute URL of the current page without its hash, plus an optional fragment. */
export function pageUrl(hash?: string): string {
  const { origin, pathname, search } = window.location;
  return `${origin}${pathname}${search}${hash ? `#${hash}` : ""}`;
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Scrolls to an element by id, honouring reduced motion, and records the hash. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "instant" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}
