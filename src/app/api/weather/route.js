// External API: พยากรณ์อากาศเชียงใหม่จาก Open-Meteo (ไม่ต้องใช้ API key)
// ใช้แสดงสภาพอากาศบริเวณเส้นทางวิ่ง มช. บนหน้าแรก

import { NextResponse } from "next/server";

const CMU_LAT = 18.8;
const CMU_LON = 98.95;

export async function GET() {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${CMU_LAT}&longitude=${CMU_LON}` +
    `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m` +
    `&daily=temperature_2m_max,temperature_2m_min,weather_code` +
    `&timezone=Asia%2FBangkok&forecast_days=3`;

  try {
    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    const data = await res.json();
    return NextResponse.json({
      location: "มหาวิทยาลัยเชียงใหม่",
      current: data.current,
      daily: data.daily,
      fetchedAt: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json(
      { message: "ไม่สามารถดึงข้อมูลสภาพอากาศได้", detail: String(err) },
      { status: 502 }
    );
  }
}
