"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Badge "ADMIN" ข้างปุ่มสมัครวิ่ง แสดงเฉพาะเมื่อเข้าสู่ระบบเจ้าหน้าที่แล้ว
 *
 * ตรวจสถานะจากฝั่ง client แทนการอ่าน cookie ใน layout เพราะ Navbar อยู่ใน
 * root layout ที่ครอบทุกหน้า การเรียก cookies() ตรงนั้นจะทำให้หน้าทั้งหมด
 * กลายเป็น dynamic rendering และเสียการ prerender แบบ static ที่มีอยู่
 */
export default function AdminBadge() {
  const pathname = usePathname();
  const [user, setUser] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => alive && setUser(d?.user || null))
      .catch(() => alive && setUser(null));
    return () => {
      alive = false;
    };
    // ตรวจซ้ำเมื่อเปลี่ยนหน้า เพื่อให้ badge หายไปทันทีหลังออกจากระบบ
  }, [pathname]);

  if (!user) return null;

  return (
    <Link
      href="/admin"
      title={`เข้าสู่ระบบในชื่อ ${user.username}`}
      className="flex items-center gap-1.5 rounded-full bg-gold-400 px-2.5 py-2 text-xs font-extrabold tracking-wide text-cmu-900 shadow-lg shadow-gold-500/25 transition hover:bg-gold-500 sm:px-3"
    >
      <span aria-hidden="true">🔑</span>
      {/* บนจอแคบเหลือแค่ไอคอน ไม่งั้นแถบนำทางล้น */}
      <span className="hidden sm:inline">ADMIN</span>
    </Link>
  );
}
