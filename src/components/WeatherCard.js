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
  const updatedTime = data?.current?.time?.split("T")[1]?.slice(0, 5);

  const advice = data
    ? getRunningAdvice(
        code,
        data.current.temperature_2m,
        data.current.relative_humidity_2m,
      )
    : null;

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-cmu-100 bg-white p-4 shadow-[0_10px_28px_rgba(85,27,118,0.09)] sm:p-5">
      <div
        aria-hidden="true"
        className="absolute -top-14 -right-12 h-28 w-28 rounded-full bg-cmu-50"
      />
      <div className="relative flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-cmu-500">
          สภาพอากาศเส้นทางวิ่ง
        </p>
        <span
          aria-hidden="true"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cmu-50 text-lg ring-1 ring-cmu-100"
        >
          🌤️
        </span>
      </div>
      {/* ระหว่างรอข้อมูลจาก Open-Meteo แสดงตัวโหลดแทนตัวเลขหลอก
          ผู้ใช้จะได้ไม่เข้าใจผิดว่าอุณหภูมิคือ --°C จริง ๆ */}
      {!data ? (
        <div className="grid flex-1 place-items-center py-7">
          <Loader size="sm" label="กำลังดึงข้อมูลสภาพอากาศ..." />
        </div>
      ) : (
        <div className="relative flex flex-1 flex-col">
          <div className="flex flex-1 items-center gap-4 py-4">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-cmu-50 text-4xl ring-1 ring-cmu-100 sm:h-18 sm:w-18 sm:text-5xl">
              {icon}
            </span>
            <div>
              <p className="text-3xl font-black tracking-tight text-cmu-900 sm:text-4xl">
                {`${Math.round(data.current.temperature_2m)}°C`}
              </p>
              <p className="mt-0.5 text-sm font-medium text-cmu-900/55">
                {text}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-cmu-50/70 p-3 ring-1 ring-inset ring-cmu-100">
              <dt className="text-xs font-medium text-cmu-900/50">ความชื้น</dt>
              <dd className="mt-0.5 text-lg font-extrabold text-cmu-900">
                {data.current.relative_humidity_2m}
                <span className="ml-0.5 text-xs font-medium text-cmu-900/45">%</span>
              </dd>
            </div>
            <div className="rounded-xl bg-cmu-50/70 p-3 ring-1 ring-inset ring-cmu-100">
              <dt className="text-xs font-medium text-cmu-900/50">ความเร็วลม</dt>
              <dd className="mt-0.5 text-lg font-extrabold text-cmu-900">
                {data.current.wind_speed_10m}{" "}
                <span className="text-[11px] font-medium text-cmu-900/45">
                  กม./ชม.
                </span>
              </dd>
            </div>
          </dl>

          {/* คำแนะนำสำหรับนักวิ่ง — ยกมาจาก branch runnerInfo
              ประเมินจากรหัสสภาพอากาศ อุณหภูมิ และความชื้น แล้วสรุปเป็นข้อความเดียว
              ให้ผู้ใช้ตัดสินใจได้เลยว่าวันนี้ควรวิ่งอย่างไร ไม่ต้องตีความตัวเลขเอง */}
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
        </div>
      )}
      <div className="relative mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-cmu-50 pt-3 text-[10px] text-cmu-900/40">
        <p>ข้อมูลจาก Open-Meteo API · มหาวิทยาลัยเชียงใหม่</p>
        {updatedTime && <p>อัปเดตล่าสุด {updatedTime} น.</p>}
      </div>
    </div>
  );
}
