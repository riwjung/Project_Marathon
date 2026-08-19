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
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
