"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/about", label: "เกี่ยวกับงาน" },
  { href: "/categories", label: "ประเภทการแข่งขัน" },
  { href: "/course", label: "เส้นทางวิ่ง" },
  { href: "/bib", label: "ตรวจสอบ BIB" },
  { href: "/faq", label: "คำถามที่พบบ่อย" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
          <span className="grid h-9 w-9 place-items-center rounded-full bg-cmu-600 text-sm font-extrabold text-white">
            CMU
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-extrabold text-cmu-700">
              CMU MARATHON
            </span>
            <span className="block text-[11px] tracking-widest text-gold-500">
              2026
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-sm font-medium text-cmu-900/80 transition hover:text-cmu-600"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/register"
            className="rounded-full bg-cmu-600 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-cmu-600/25 transition hover:bg-cmu-700 hover:shadow-cmu-600/40"
          >
            สมัครวิ่ง
          </Link>
          <button
            type="button"
            aria-label="เปิดเมนู"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-cmu-100 md:hidden"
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
