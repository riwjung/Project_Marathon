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
    return ["ควรระมัดระวัง", "มีโอกาสเกิดฝนหรือพายุ ควรตรวจสอบอากาศก่อนออกวิ่ง", "⚠️"];
  }
  if (temperature >= 32) {
    return ["อากาศค่อนข้างร้อน", "ควรลดความเร็วและดื่มน้ำให้เพียงพอ", "💧"];
  }
  if (humidity >= 85) {
    return ["ความชื้นสูง", "ร่างกายอาจระบายความร้อนได้ช้าลง", "💦"];
  }
  return ["เหมาะสำหรับการวิ่ง", "อย่าลืมวอร์มอัปและดื่มน้ำ", "✓"];
}

function getAqiLevel(aqi) {
  if (aqi <= 50) {
    return {
      text: "คุณภาพอากาศดี",
      accent: "text-emerald-600",
      badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    };
  }
  if (aqi <= 100) {
    return {
      text: "คุณภาพอากาศปานกลาง",
      accent: "text-amber-500",
      badge: "bg-amber-50 text-amber-700 ring-amber-200",
    };
  }
  if (aqi <= 150) {
    return {
      text: "เริ่มมีผลต่อกลุ่มเสี่ยง",
      accent: "text-orange-500",
      badge: "bg-orange-50 text-orange-700 ring-orange-200",
    };
  }
  if (aqi <= 200) {
    return {
      text: "มีผลต่อสุขภาพ",
      accent: "text-red-500",
      badge: "bg-red-50 text-red-700 ring-red-200",
    };
  }
  if (aqi <= 300) {
    return {
      text: "มีผลต่อสุขภาพมาก",
      accent: "text-purple-600",
      badge: "bg-purple-50 text-purple-700 ring-purple-200",
    };
  }
  return {
    text: "อันตราย",
    accent: "text-red-900",
    badge: "bg-red-50 text-red-900 ring-red-300",
  };
}

export default function RunningConditionsCard() {
  const [weather, setWeather] = useState(null);
  const [air, setAir] = useState(null);
  const [weatherError, setWeatherError] = useState(false);
  const [airError, setAirError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };

    fetch("/api/weather", options)
      .then((response) =>
        response.ok
          ? response.json()
          : Promise.reject(new Error(`weather ${response.status}`)),
      )
      .then(setWeather)
      .catch((error) => {
        if (error.name !== "AbortError") setWeatherError(true);
      });

    fetch("/api/air-quality", options)
      .then((response) =>
        response.ok
          ? response.json()
          : Promise.reject(new Error(`air quality ${response.status}`)),
      )
      .then(setAir)
      .catch((error) => {
        if (error.name !== "AbortError") setAirError(true);
      });

    return () => controller.abort();
  }, []);

  const weatherCode = weather?.current?.weather_code;
  const [weatherText, weatherIcon] = WMO[weatherCode] || [
    "ไม่ทราบสภาพอากาศ",
    "🌡️",
  ];
  const advice = weather
    ? getRunningAdvice(
        weatherCode,
        weather.current.temperature_2m,
        weather.current.relative_humidity_2m,
      )
    : null;
  const aqiLevel = air ? getAqiLevel(air.current.aqi) : null;
  const markerPosition = air
    ? Math.min(Math.max(air.current.aqi / 3, 2), 98)
    : 0;
  const updatedTime =
    weather?.current?.time?.split("T")[1]?.slice(0, 5) ||
    air?.current?.time?.split("T")[1]?.slice(0, 5);

  return (
    <div className="relative h-full overflow-hidden rounded-2xl border border-cmu-100 bg-white p-4 shadow-[0_10px_28px_rgba(85,27,118,0.09)] sm:p-5">
      <div
        aria-hidden="true"
        className="absolute -top-14 -right-12 h-28 w-28 rounded-full bg-cmu-50"
      />

      <section className="relative" aria-labelledby="weather-card-title">
        <div className="flex items-center justify-between gap-3">
          <h3
            id="weather-card-title"
            className="text-xs font-semibold uppercase tracking-wider text-cmu-500"
          >
            สภาพอากาศเส้นทางวิ่ง
          </h3>
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cmu-50 text-lg ring-1 ring-cmu-100"
          >
            🌤️
          </span>
        </div>

        {!weather && !weatherError && (
          <div className="py-4">
            <Loader size="sm" label="กำลังดึงข้อมูลสภาพอากาศ..." />
          </div>
        )}
        {weatherError && (
          <p role="status" className="py-4 text-center text-xs text-cmu-900/55">
            ขณะนี้ไม่สามารถแสดงข้อมูลสภาพอากาศได้
          </p>
        )}
        {weather && (
          <>
            <div className="mt-3 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cmu-50 text-3xl ring-1 ring-cmu-100"
              >
                {weatherIcon}
              </span>
              <div>
                <p className="text-3xl font-black tracking-tight text-cmu-900">
                  {Math.round(weather.current.temperature_2m)}°C
                </p>
                <p className="text-xs font-medium text-cmu-900/55">
                  {weatherText}
                </p>
              </div>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-cmu-50/70 px-3 py-2 ring-1 ring-inset ring-cmu-100">
                <dt className="text-cmu-900/50">ความชื้น</dt>
                <dd className="font-extrabold text-cmu-900">
                  {weather.current.relative_humidity_2m}%
                </dd>
              </div>
              <div className="rounded-lg bg-cmu-50/70 px-3 py-2 ring-1 ring-inset ring-cmu-100">
                <dt className="text-cmu-900/50">ความเร็วลม</dt>
                <dd className="font-extrabold text-cmu-900">
                  {weather.current.wind_speed_10m} กม./ชม.
                </dd>
              </div>
            </dl>

            <div className="mt-3 flex items-start gap-2 rounded-lg bg-sky-50 px-3 py-2 text-sky-700">
              <span aria-hidden="true" className="text-xs font-bold">
                {advice[2]}
              </span>
              <p className="text-[11px] leading-relaxed">
                <strong>{advice[0]}</strong> · {advice[1]}
              </p>
            </div>
          </>
        )}
      </section>

      <section
        className="relative mt-4 border-t border-cmu-100 pt-4"
        aria-labelledby="air-card-title"
      >
        <div className="flex items-center justify-between gap-3">
          <h3
            id="air-card-title"
            className="text-xs font-semibold uppercase tracking-wider text-cmu-500"
          >
            คุณภาพอากาศเส้นทางวิ่ง
          </h3>
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cmu-50 text-lg ring-1 ring-cmu-100"
          >
            🍃
          </span>
        </div>

        {!air && !airError && (
          <div className="py-4">
            <Loader size="sm" label="กำลังดึงข้อมูลคุณภาพอากาศ..." />
          </div>
        )}
        {airError && (
          <p role="status" className="py-4 text-center text-xs text-cmu-900/55">
            ขณะนี้ไม่สามารถแสดงข้อมูลคุณภาพอากาศได้
          </p>
        )}
        {air && (
          <>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <p className="text-2xl font-black tracking-tight text-cmu-900">
                AQI{" "}
                <span className={aqiLevel.accent}>
                  {Math.round(air.current.aqi)}
                </span>
              </p>
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ring-inset ${aqiLevel.badge}`}
              >
                {aqiLevel.text}
              </span>
            </div>

            <div className="mt-3 pb-5">
              <div
                className="relative"
                role="img"
                aria-label={`AQI ${Math.round(air.current.aqi)} ระดับ${aqiLevel.text}`}
              >
                <div className="flex h-2 overflow-hidden rounded-full shadow-inner">
                  <span className="flex-1 bg-emerald-500" />
                  <span className="flex-1 bg-yellow-400" />
                  <span className="flex-1 bg-orange-500" />
                  <span className="flex-1 bg-red-500" />
                  <span className="flex-[2] bg-purple-600" />
                </div>
                <span
                  className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-cmu-900 shadow-md"
                  style={{ left: `${markerPosition}%` }}
                />
                <span
                  className="absolute top-4 -translate-x-1/2 rounded bg-white px-1 py-0.5 text-[10px] font-black text-cmu-700 shadow ring-1 ring-cmu-100"
                  style={{ left: `${markerPosition}%` }}
                >
                  {Math.round(air.current.aqi)}
                </span>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-cmu-50/70 px-3 py-2 ring-1 ring-inset ring-cmu-100">
                <dt className="text-cmu-900/50">PM2.5</dt>
                <dd className="font-extrabold text-cmu-900">
                  {air.current.pm25} {air.units.pm25}
                </dd>
              </div>
              <div className="rounded-lg bg-cmu-50/70 px-3 py-2 ring-1 ring-inset ring-cmu-100">
                <dt className="text-cmu-900/50">PM10</dt>
                <dd className="font-extrabold text-cmu-900">
                  {air.current.pm10} {air.units.pm10}
                </dd>
              </div>
            </dl>
          </>
        )}
      </section>

      <div className="relative mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-cmu-50 pt-3 text-[10px] text-cmu-900/40">
        <p>ข้อมูลจาก Open-Meteo API · มหาวิทยาลัยเชียงใหม่</p>
        {updatedTime && <p>อัปเดตล่าสุด {updatedTime} น.</p>}
      </div>
    </div>
  );
}
