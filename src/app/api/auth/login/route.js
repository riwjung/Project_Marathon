// POST /api/auth/login -> ตรวจชื่อผู้ใช้และรหัสผ่าน แล้วตั้ง session cookie

import { NextResponse } from "next/server";
import {
  authenticate,
  createSessionToken,
  readAdminStore,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
} from "@/lib/auth";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "รูปแบบข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }

  const username = await authenticate(body.username, body.password);
  if (!username) {
    // ไม่ระบุว่าผิดที่ชื่อผู้ใช้หรือรหัสผ่าน เพื่อไม่ให้ใช้เดาว่าบัญชีใดมีอยู่จริง
    return NextResponse.json(
      { message: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" },
      { status: 401 }
    );
  }

  const { secret } = await readAdminStore();
  const res = NextResponse.json({ user: { username } });
  res.cookies.set(SESSION_COOKIE, createSessionToken(username, secret), {
    httpOnly: true, // JavaScript ฝั่งเบราว์เซอร์อ่านไม่ได้ ลดผลกระทบจาก XSS
    sameSite: "lax", // ลดความเสี่ยง CSRF
    // เบราว์เซอร์จะทิ้งคุกกี้ที่มีแฟล็ก Secure ทันทีถ้าหน้าเว็บไม่ได้เสิร์ฟผ่าน HTTPS
    // ยกเว้น localhost ที่ถือว่าเป็น origin ที่เชื่อถือได้เสมอ
    // ตอนสาธิตงานเราเปิดผ่าน http บนเลข IP ในวง LAN เพื่อให้เครื่องอื่นเข้าดูได้
    // ซึ่งไม่เข้าข้อยกเว้นนั้น คุกกี้จึงถูกทิ้งและล็อกอินไม่ติดทั้งที่ API ตอบ 200
    // ตั้ง DEMO_HTTP=1 เพื่อปิดแฟล็กนี้เฉพาะตอนสาธิต ค่าเริ่มต้นยังเปิดไว้เหมือนเดิม
    secure:
      process.env.NODE_ENV === "production" && process.env.DEMO_HTTP !== "1",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
