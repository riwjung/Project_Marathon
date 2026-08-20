"use client";

import { useEffect, useState } from "react";
import Loader from "./Loader";

const WMO = {
  0: ["ท้องฟ้าแจ่มใส", "☀️"],
  1: ["มีเมฆบางส่วน", "🌤️"],
  2: ["มีเมฆเป็นส่วนมาก", "⛅"],
  3: ["เมฆมาก", "☁️"],
  45: ["มีหมอก", "🌫️"],
  48: ["หมอกน้ำค้างแข็ง", "🌫️"],
  51: ["ฝนละอองเบา", "🌦️"],
  61: ["ฝนตกเล็กน้อย", "🌧️"],
  63: ["ฝนตกปานกลาง", "🌧️"],
  65: ["ฝนตกหนัก", "⛈️"],
  80: ["ฝนซู่", "🌦️"],
  95: ["พายุฝนฟ้าคะนอง", "⛈️"],
};

function getRunningAdvice(code, temperature, humidity) {
  if ([65, 80, 95].includes(code)) {
    return {
      title: "ควรระมัดระวัง",
      description: "มีโอกาสเกิดฝนหรือพายุ ควรตรวจสอบสภาพอากาศก่อนออกวิ่ง",
      icon: "⚠️",
      color: "bg-amber-50 text-amber-700",
    };
  }

  if (temperature >= 32) {
    return {
      title: "อากาศค่อนข้างร้อน",
      description: "ควรลดความเร็วและดื่มน้ำให้เพียงพอระหว่างการวิ่ง",
      icon: "💧",
      color: "bg-orange-50 text-orange-700",
    };
  }

  if (humidity >= 85) {
    return {
      title: "ความชื้นสูง",
      description: "ร่างกายอาจระบายความร้อนได้ช้าลง ควรวิ่งด้วยความระมัดระวัง",
      icon: "💦",
      color: "bg-sky-50 text-sky-700",
    };
  }

  return {
    title: "เหมาะสำหรับการวิ่ง",
    description: "สภาพอากาศโดยรวมอยู่ในเกณฑ์ดี อย่าลืมวอร์มอัปและดื่มน้ำ",
    icon: "✓",
    color: "bg-emerald-50 text-emerald-700",
  };
}

export default function WeatherCard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;

    fetch("/api/weather")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((weatherData) => {
        if (alive) setData(weatherData);
      })
      .catch(() => {
        if (alive) setError(true);
      });

    return () => {
      alive = false;
    };
  }, []);

  if (error) return null;

  const code = data?.current?.weather_code;
  const [text, icon] = WMO[code] || ["ไม่ทราบสภาพอากาศ", "🌡️"];

  const advice = data
    ? getRunningAdvice(
        code,
        data.current.temperature_2m,
        data.current.relative_humidity_2m,
      )
    : null;

  return (
    <div className="flex h-full min-h-[425px] flex-col rounded-2xl border border-cmu-100 bg-white p-5 shadow-sm">
      {/* หัวการ์ด */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-cmu-500">
            สภาพอากาศเส้นทางวิ่ง
          </p>
          <p className="mt-1 text-[11px] text-cmu-900/40">
            มหาวิทยาลัยเชียงใหม่
          </p>
        </div>

        {data && (
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            ข้อมูลล่าสุด
          </span>
        )}
      </div>

      {!data ? (
        <div className="flex flex-1 items-center justify-center">
          <Loader size="sm" label="กำลังดึงข้อมูลสภาพอากาศ..." />
        </div>
      ) : (
        <>
          {/* อุณหภูมิหลัก */}
          <div className="mt-5 flex items-center gap-4 rounded-2xl bg-gradient-to-br from-cmu-50/80 to-purple-50 p-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-4xl shadow-sm">
              {icon}
            </div>

            <div>
              <p className="text-3xl font-extrabold leading-none text-cmu-900">
                {Math.round(data.current.temperature_2m)}°C
              </p>
              <p className="mt-2 text-sm font-medium text-cmu-900/60">{text}</p>
            </div>
          </div>

          {/* ค่าสภาพอากาศ */}
          <dl className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-cmu-100 bg-cmu-50/30 p-3">
              <dt className="flex items-center gap-1.5 text-xs text-cmu-900/50">
                <span>💧</span>
                ความชื้น
              </dt>
              <dd className="mt-1 text-base font-bold text-cmu-900">
                {data.current.relative_humidity_2m}%
              </dd>
            </div>

            <div className="rounded-xl border border-cmu-100 bg-cmu-50/30 p-3">
              <dt className="flex items-center gap-1.5 text-xs text-cmu-900/50">
                <span>💨</span>
                ความเร็วลม
              </dt>
              <dd className="mt-1 text-base font-bold text-cmu-900">
                {data.current.wind_speed_10m}
                <span className="ml-1 text-[11px] font-medium text-cmu-900/50">
                  กม./ชม.
                </span>
              </dd>
            </div>
          </dl>

          {/* คำแนะนำสำหรับนักวิ่ง */}
          <div className={`mt-3 rounded-xl p-3 ${advice.color}`}>
            <div className="flex items-start gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/70 text-xs font-bold">
                {advice.icon}
              </span>

              <div>
                <p className="text-xs font-bold">{advice.title}</p>
                <p className="mt-1 text-[11px] leading-relaxed opacity-75">
                  {advice.description}
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* เครดิตชิดด้านล่างเสมอ */}
      <div className="mt-auto pt-4">
        <div className="border-t border-cmu-50 pt-3">
          <p className="text-[10px] text-cmu-900/35">
            ข้อมูลจาก Open-Meteo API · อัปเดตตามเวลาจริง
          </p>
        </div>
      </div>
    </div>
  );
}
