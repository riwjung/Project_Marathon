"use client";

import { useEffect, useState } from "react";
import Loader from "./Loader";

// แปลง WMO weather code -> ข้อความภาษาไทย + ไอคอน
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

export default function WeatherCard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/weather")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => alive && setData(d))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, []);

  if (error) return null;

  const code = data?.current?.weather_code;
  const [text, icon] = WMO[code] || ["ไม่ทราบสภาพอากาศ", "🌡️"];

  return (
    <div className="rounded-2xl border border-cmu-100 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wider text-cmu-500">
        สภาพอากาศเส้นทางวิ่ง
      </p>
      {/* ระหว่างรอข้อมูลจาก Open-Meteo แสดงตัวโหลดแทนตัวเลขหลอก
          ผู้ใช้จะได้ไม่เข้าใจผิดว่าอุณหภูมิคือ --°C จริง ๆ */}
      {!data ? (
        <div className="py-6">
          <Loader size="sm" label="กำลังดึงข้อมูลสภาพอากาศ..." />
        </div>
      ) : (
        <div className="mt-3 flex items-center gap-4">
          <span className="text-4xl">{icon}</span>
          <div>
            <p className="text-2xl font-extrabold text-cmu-900">
              {`${Math.round(data.current.temperature_2m)}°C`}
            </p>
            <p className="text-sm text-cmu-900/60">{text}</p>
          </div>
        </div>
      )}
      {data && (
        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-cmu-50 pt-3 text-sm">
          <div>
            <dt className="text-cmu-900/50">ความชื้น</dt>
            <dd className="font-semibold">{data.current.relative_humidity_2m}%</dd>
          </div>
          <div>
            <dt className="text-cmu-900/50">ความเร็วลม</dt>
            <dd className="font-semibold">{data.current.wind_speed_10m} กม./ชม.</dd>
          </div>
        </dl>
      )}
      <p className="mt-3 text-[11px] text-cmu-900/40">
        ข้อมูลจาก Open-Meteo API · มหาวิทยาลัยเชียงใหม่
      </p>
    </div>
  );
}
