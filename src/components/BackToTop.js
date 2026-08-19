"use client";

import { useEffect, useState } from "react";

/**
 * ปุ่มกลับขึ้นบนสุด แสดงเมื่อเลื่อนลงมาพอสมควรแล้ว
 *
 * หน้าแรกและหน้ากติกาของเว็บนี้ยาวมาก การเลื่อนกลับขึ้นไปกดปุ่มสมัคร
 * ที่แถบนำทางต้องปัดหลายรอบ ปุ่มนี้ตัดขั้นตอนนั้นออก
 *
 * ขนาด 48px ตามเกณฑ์พื้นที่กดขั้นต่ำ และมี focus ring สำหรับผู้ใช้คีย์บอร์ด
 * ไม่พึ่ง hover อย่างเดียวเพราะบนมือถือไม่มี hover
 */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      // ซ่อนจากลำดับ tab ตอนที่มองไม่เห็น ไม่งั้นผู้ใช้คีย์บอร์ดจะเจอปุ่มล่องหน
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="กลับขึ้นด้านบนสุด"
      className={`fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-cmu-600 text-white shadow-lg shadow-cmu-900/25 outline-none transition-all duration-300 hover:bg-cmu-700 focus-visible:ring-4 focus-visible:ring-cmu-300 ${
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
