"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AdminBadge from "./AdminBadge";

const LINKS = [
  { href: "/about", label: "เกี่ยวกับงาน" },
  { href: "/categories", label: "ประเภทการแข่งขัน" },
  { href: "/course", label: "เส้นทางวิ่ง" },
  { href: "/bib", label: "ตรวจสอบ BIB" },
  { href: "/faq", label: "คำถามที่พบบ่อย" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /**
   * เฉพาะหน้าแรกที่มี hero สีม่วงเข้มอยู่ใต้แถบนำทาง ตัวหนังสือสีม่วงจึงกลืนหาย
   * ต้องเปลี่ยนเป็นสีทองและสีขาวเมื่อยังไม่ได้เลื่อน
   *
   * หน้าอื่นทั้งหมดเป็นพื้นขาวตั้งแต่บนสุด ถ้าเปลี่ยนสีด้วยจะกลับกลายเป็น
   * ทองบนขาวซึ่งอ่านยากกว่าเดิม จึงต้องเช็ค pathname ประกอบด้วย ไม่ใช่ดูแค่ scrolled
   */
  const onDarkHero = pathname === "/" && !scrolled;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur border-b border-cmu-100 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          {/* โลโก้หลักของงาน — ไฟล์เป็น JPEG พื้นม่วงทึบ (ไม่มีพื้นโปร่ง)
              จึงครอบมุมมนให้ดูเป็นตราสัญลักษณ์ แทนที่จะเป็นสี่เหลี่ยมลอย */}
          <Image
            src="/hero/logo.jpg"
            alt="โลโก้ CMU Chiang Mai Marathon"
            width={40}
            height={40}
            priority
            className="h-10 w-10 rounded-lg object-cover"
          />
          {/* ซ่อนชื่อแบรนด์บนจอแคบ เหลือแต่โลโก้ เพราะรวมกับปุ่มสมัคร
              ปุ่มเมนู และ badge แล้วกว้างเกิน 390px */}
          <span className="hidden leading-tight sm:block">
            <span
              className={`block text-sm font-extrabold transition-colors duration-300 ${
                onDarkHero ? "text-white" : "text-cmu-700"
              }`}
            >
              CMU MARATHON
            </span>
            <span
              className={`block text-[11px] tracking-widest transition-colors duration-300 ${
                onDarkHero ? "text-gold-400" : "text-gold-500"
              }`}
            >
              2026
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`text-sm font-medium transition-colors duration-300 ${
                  onDarkHero
                    ? "text-gold-400 hover:text-white"
                    : "text-cmu-900/80 hover:text-cmu-600"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/register"
            className="whitespace-nowrap rounded-full bg-cmu-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-cmu-600/25 transition hover:bg-cmu-700 hover:shadow-cmu-600/40 sm:px-5 sm:text-sm"
          >
            สมัครวิ่ง
          </Link>
          <AdminBadge />
          <button
            type="button"
            aria-label="เปิดเมนู"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`grid h-9 w-9 place-items-center rounded-lg border transition-colors duration-300 md:hidden ${
              onDarkHero
                ? "border-white/40 text-white"
                : "border-cmu-100 text-cmu-900"
            }`}
          >
            <span className="text-lg leading-none">{open ? "×" : "≡"}</span>
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-cmu-100 bg-white px-4 py-2 md:hidden">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 text-sm font-medium text-cmu-900/80"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/admin"
              prefetch={false}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm text-cmu-900/50"
            >
              สำหรับเจ้าหน้าที่
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}
