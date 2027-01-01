"use client";

import { useEffect, useState } from "react";

const osloTime = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  hourCycle: "h23",
  timeZone: "Europe/Oslo",
});

const specialUntil = Date.parse("2027-01-01T01:56:51Z");

function isActiveNow(now: Date) {
  const hour = Number(osloTime.format(now));
  return hour !== 6;
}

export default function ManagerStatus() {
  const [status, setStatus] = useState<"special" | "active" | "inactive" | null>(null);

  useEffect(() => {
    let timer: number | undefined;

    const update = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      const now = new Date();
      setStatus(
        now.getTime() < specialUntil
          ? "special"
          : isActiveNow(now)
            ? "active"
            : "inactive",
      );
      const nextMinute = 60_000 - (now.getTime() % 60_000) + 50;
      const untilSpecialEnds = specialUntil - now.getTime() + 50;
      timer = window.setTimeout(
        update,
        untilSpecialEnds > 0 ? Math.min(nextMinute, untilSpecialEnds) : nextMinute,
      );
    };

    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div
      className="inline-flex items-center gap-3 rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium shadow-sm"
      role="status"
      aria-live="polite"
    >
      {status !== "special" && (
        <span
          className={`h-2.5 w-2.5 rounded-full ${status === null ? "bg-white/50" : status === "active" ? "bg-emerald-300" : "bg-red-400"}`}
          aria-hidden="true"
        />
      )}
      {status === "special"
        ? "Max er sjefen i 10 minutter"
        : `Daglig leder ${status === null ? "" : status === "active" ? "aktiv" : "inaktiv"}`}
    </div>
  );
}
