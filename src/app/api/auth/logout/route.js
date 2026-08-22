// POST /api/auth/logout -> ลบ session cookie

import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    // เบราว์เซอร์จะทิ้งคุกกี้ที่มีแฟล็ก Secure ทันทีถ้าหน้าเว็บไม่ได้เสิร์ฟผ่าน HTTPS
    // ยกเว้น localhost ที่ถือว่าเป็น origin ที่เชื่อถือได้เสมอ
    // ตอนสาธิตงานเราเปิดผ่าน http บนเลข IP ในวง LAN เพื่อให้เครื่องอื่นเข้าดูได้
    // ซึ่งไม่เข้าข้อยกเว้นนั้น คุกกี้จึงถูกทิ้งและล็อกอินไม่ติดทั้งที่ API ตอบ 200
    // ตั้ง DEMO_HTTP=1 เพื่อปิดแฟล็กนี้เฉพาะตอนสาธิต ค่าเริ่มต้นยังเปิดไว้เหมือนเดิม
    secure:
      process.env.NODE_ENV === "production" && process.env.DEMO_HTTP !== "1",
    path: "/",
    maxAge: 0, // สั่งให้เบราว์เซอร์ลบ cookie ทันที
  });
  return res;
}
