// External API: คุณภาพอากาศบริเวณมหาวิทยาลัยเชียงใหม่จาก Open-Meteo

import { NextResponse } from "next/server";

// ใช้พิกัดเดียวกับ /api/weather
const CMU_LAT = 18.8;
const CMU_LON = 98.95;

export async function GET() {
  const url =
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${CMU_LAT}&longitude=${CMU_LON}` +
    `&current=pm2_5,pm10,us_aqi&timezone=Asia%2FBangkok`;

  try {
    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) throw new Error(`upstream ${res.status}`);

    const data = await res.json();
    const pm25 = data.current?.pm2_5;
    const pm10 = data.current?.pm10;
    const aqi = data.current?.us_aqi;

    if (![pm25, pm10, aqi].every(Number.isFinite)) {
      throw new Error("upstream response is missing current air-quality data");
    }

    return NextResponse.json({
      location: "มหาวิทยาลัยเชียงใหม่",
      current: {
        pm25,
        pm10,
        aqi,
        time: data.current.time,
      },
      units: {
        pm25: data.current_units?.pm2_5 || "μg/m³",
        pm10: data.current_units?.pm10 || "μg/m³",
        aqi: "US AQI",
      },
      fetchedAt: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json(
      { message: "ไม่สามารถดึงข้อมูลคุณภาพอากาศได้", detail: String(err) },
      { status: 502 }
    );
  }
}
