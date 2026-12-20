"use client";

import { useSyncExternalStore } from "react";

// Live clock for Phnom Penh (UTC+7). Renders a placeholder on the server and
// ticks every 30s in the browser, so static export and hydration stay in sync.
const fmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Phnom_Penh",
});

function subscribe(cb: () => void) {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
}

export default function LocalTime() {
  const time = useSyncExternalStore(
    subscribe,
    () => fmt.format(new Date()),
    () => "--:--"
  );
  return (
    <span className="font-mono tabular-nums" suppressHydrationWarning>
      {time}
    </span>
  );
}
