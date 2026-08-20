"use client";

import { useEffect, useState } from "react";
import Loader from "./Loader";

function getAqiLevel(aqi) {
  if (aqi <= 50) return { text: "คุณภาพอากาศดี", status: "ดี", accent: "text-emerald-600", badge: "bg-emerald-50 text-emerald-700 ring-emerald-200" };
  if (aqi <= 100) return { text: "คุณภาพอากาศปานกลาง", status: "ปานกลาง", accent: "text-amber-500", badge: "bg-amber-50 text-amber-700 ring-amber-200" };
  if (aqi <= 150) return { text: "เริ่มมีผลต่อกลุ่มเสี่ยง", status: "เริ่มมีผลกระทบ", accent: "text-orange-500", badge: "bg-orange-50 text-orange-700 ring-orange-200" };
  if (aqi <= 200) return { text: "มีผลต่อสุขภาพ", status: "มีผลต่อสุขภาพ", accent: "text-red-500", badge: "bg-red-50 text-red-700 ring-red-200" };
  if (aqi <= 300) return { text: "มีผลต่อสุขภาพมาก", status: "มีผลกระทบมาก", accent: "text-purple-600", badge: "bg-purple-50 text-purple-700 ring-purple-200" };
  return { text: "อันตราย", status: "อันตราย", accent: "text-red-900", badge: "bg-red-50 text-red-900 ring-red-300" };
}

export default function AirQualityCard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/air-quality", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then(setData)
      .catch((err) => {
        if (err.name !== "AbortError") setError(true);
      });

    return () => controller.abort();
  }, []);

  const level = data ? getAqiLevel(data.current.aqi) : null;
  const markerPosition = data
    ? Math.min(Math.max(data.current.aqi / 3, 2), 98)
    : 0;
  const updatedTime = data?.current?.time?.split("T")[1]?.slice(0, 5);

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-cmu-100 bg-white p-4 shadow-[0_10px_28px_rgba(85,27,118,0.09)] sm:p-5">
      <div
        aria-hidden="true"
        className="absolute -top-14 -right-12 h-28 w-28 rounded-full bg-cmu-50"
      />
      <div className="relative flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-cmu-500">
          คุณภาพอากาศเส้นทางวิ่ง
        </p>
        <span
          aria-hidden="true"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cmu-50 text-lg ring-1 ring-cmu-100"
        >
          🍃
        </span>
      </div>

      {!data && !error && (
        <div className="py-6">
          <Loader size="sm" label="กำลังดึงข้อมูลคุณภาพอากาศ..." />
        </div>
      )}

      {error && (
        <div role="status" className="py-6 text-center text-sm text-cmu-900/60">
          ขณะนี้ไม่สามารถแสดงข้อมูลคุณภาพอากาศได้
        </div>
      )}

      {data && (
        <div className="relative flex flex-1 flex-col">
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <p className="text-2xl font-black tracking-tight text-cmu-900 sm:text-3xl">
              AQI{" "}
              <span className={level.accent}>
                {Math.round(data.current.aqi)}
              </span>
            </p>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset ${level.badge}`}>
              {level.text}
            </span>
          </div>
          <p className="mt-0.5 text-xs font-medium text-cmu-900/45">US AQI</p>

          <div className="mt-4 pb-8">
            <div
              className="relative"
              role="img"
              aria-label={`AQI ${Math.round(data.current.aqi)} ระดับ${level.text}`}
            >
              <div className="flex h-2 overflow-hidden rounded-full shadow-inner">
                <span className="flex-1 bg-emerald-500" />
                <span className="flex-1 bg-yellow-400" />
                <span className="flex-1 bg-orange-500" />
                <span className="flex-1 bg-red-500" />
                <span className="flex-[2] bg-purple-600" />
              </div>
              <span className="absolute top-1/2 left-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-cmu-900 shadow-md" style={{ left: `${markerPosition}%` }} />
              <span className="absolute top-5 left-0 -translate-x-1/2 rounded-md bg-white px-1.5 py-0.5 text-[11px] font-black text-cmu-700 shadow-md ring-1 ring-cmu-100" style={{ left: `${markerPosition}%` }}>
                {Math.round(data.current.aqi)}
              </span>
            </div>
            <div className="mt-1.5 flex justify-between text-[9px] font-medium text-cmu-900/40">
              <span>0</span>
              <span>50</span>
              <span>100</span>
              <span>150</span>
              <span>200</span>
              <span>300</span>
            </div>
          </div>

          <dl className="mt-auto grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-cmu-50/70 p-3 ring-1 ring-inset ring-cmu-100">
              <dt className="text-xs font-medium text-cmu-900/50">PM2.5</dt>
              <dd className="mt-0.5 text-lg font-extrabold text-cmu-900">
                {data.current.pm25}{" "}
                <span className="text-[11px] font-medium text-cmu-900/45">
                  {data.units.pm25}
                </span>
              </dd>
              <p className={`mt-0.5 text-[11px] font-bold ${level.accent}`}>
                {level.status}
              </p>
            </div>
            <div className="rounded-xl bg-cmu-50/70 p-3 ring-1 ring-inset ring-cmu-100">
              <dt className="text-xs font-medium text-cmu-900/50">PM10</dt>
              <dd className="mt-0.5 text-lg font-extrabold text-cmu-900">
                {data.current.pm10}{" "}
                <span className="text-[11px] font-medium text-cmu-900/45">
                  {data.units.pm10}
                </span>
              </dd>
              <p className={`mt-0.5 text-[11px] font-bold ${level.accent}`}>
                {level.status}
              </p>
            </div>
          </dl>
        </div>
      )}

      <div className="relative mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-cmu-50 pt-3 text-[10px] text-cmu-900/40">
        <p>Open-Meteo API · มหาวิทยาลัยเชียงใหม่</p>
        {updatedTime && <p>อัปเดตล่าสุด {updatedTime} น.</p>}
      </div>
    </div>
  );
}
