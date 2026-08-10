"use client";

import { useEffect, useState } from "react";
import { RACE_DATE } from "@/lib/categories";

const UNITS = [
  { key: "days", label: "วัน" },
  { key: "hours", label: "ชั่วโมง" },
  { key: "minutes", label: "นาที" },
  { key: "seconds", label: "วินาที" },
];

function diff(target) {
  const ms = Math.max(0, target - Date.now());
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

export default function Countdown() {
  const target = new Date(`${RACE_DATE}T04:00:00+07:00`).getTime();
  const [t, setT] = useState(null); // null ตอน SSR กัน hydration mismatch

  useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="flex gap-3">
      {UNITS.map((u) => (
        <div
          key={u.key}
          className="min-w-[68px] rounded-xl bg-white/10 px-3 py-2 text-center backdrop-blur"
        >
          <div className="text-2xl font-extrabold tabular-nums text-white">
            {t ? String(t[u.key]).padStart(2, "0") : "--"}
          </div>
          <div className="text-[11px] text-white/70">{u.label}</div>
        </div>
      ))}
    </div>
  );
}
