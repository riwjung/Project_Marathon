// Proxy — ด่านแรกแบบ optimistic
//
// หมายเหตุสำคัญ: Next.js 16 เลิกใช้ชื่อไฟล์ middleware.js และเปลี่ยนมาเป็น proxy.js
// (ดู node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md)
//
// ชั้นนี้ตรวจเพียงว่ามี cookie อยู่หรือไม่ ไม่ตรวจลายเซ็น เพราะเอกสารระบุว่า proxy
// ถูกออกแบบให้แยกจากโค้ดเรนเดอร์และไม่ควรพึ่งพา shared module
// ด่านตรวจจริงคือ requireAdmin() ใน src/lib/auth.js ซึ่งถูกเรียกในหน้า /admin
// และใน route handler ทุกตัวที่ต้องล็อก

import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth";

export function proxy(request) {
  const { pathname } = request.nextUrl;

  // หน้าเข้าสู่ระบบต้องเข้าถึงได้เสมอ ไม่งั้นจะ redirect วนไม่รู้จบ
  if (pathname.startsWith("/admin/login")) return NextResponse.next();

  if (!request.cookies.has(SESSION_COOKIE)) {
    const url = new URL("/admin/login", request.url);
    // จำหน้าที่ผู้ใช้ตั้งใจจะไป เพื่อพากลับหลังเข้าสู่ระบบสำเร็จ
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
