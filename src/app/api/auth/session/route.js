// GET /api/auth/session -> บอกว่าขณะนี้เข้าสู่ระบบอยู่หรือไม่
//
// เปิดสาธารณะโดยตั้งใจ ตอบเพียงสถานะและชื่อผู้ใช้ ไม่เปิดเผยข้อมูลผู้สมัคร
// Navbar ใช้ endpoint นี้ตัดสินใจว่าจะแสดง badge "ADMIN" หรือไม่

import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  return NextResponse.json({
    user: session ? { username: session.username } : null,
  });
}
