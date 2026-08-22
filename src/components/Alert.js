"use client";

import { useEffect } from "react";

/**
 * แถบแจ้งผลการทำงาน วางลอยมุมขวาบน
 *
 * หน้าตาอิงรูปแบบของ Ant Design Alert คือ ไอคอนวงกลม หัวข้อตัวหนา
 * คำอธิบายบรรทัดรอง และปุ่มปิด แต่ใช้โทนม่วง-ทองของเว็บเราและเขียนเอง
 * จึงไม่ต้องเพิ่ม dependency และไม่ชนกับ Tailwind
 *
 *   <Alert alert={notice} onClose={() => setNotice(null)} />
 *
 * โดย notice เป็น { type, title, description } หรือ null เมื่อไม่มีอะไรจะแจ้ง
 *
 * ภาพตอนปรากฏทำด้วย CSS ล้วน (.alert-in ใน globals.css) ไม่ใช้ state
 * เพราะการเรียก setState ตรง ๆ ในเอฟเฟกต์ผิดกฎ react-hooks/set-state-in-effect
 * ของ React 19 และคอมโพเนนต์จะถูก unmount ทุกครั้งที่ปิด พอมีข้อความใหม่
 * ก็ mount ใหม่ ภาพจึงเล่นซ้ำเองอยู่แล้วโดยไม่ต้องสั่ง
 */

const STYLES = {
  success: {
    box: "border-emerald-200 bg-emerald-50",
    mark: "bg-emerald-500 text-white",
    title: "text-emerald-900",
    body: "text-emerald-800/75",
    icon: "✓",
  },
  error: {
    box: "border-red-200 bg-red-50",
    mark: "bg-red-500 text-white",
    title: "text-red-900",
    body: "text-red-800/75",
    icon: "!",
  },
  warning: {
    box: "border-gold-400 bg-gold-400/10",
    mark: "bg-gold-500 text-white",
    title: "text-cmu-900",
    body: "text-cmu-900/70",
    icon: "!",
  },
  info: {
    box: "border-cmu-300 bg-cmu-50",
    mark: "bg-cmu-600 text-white",
    title: "text-cmu-900",
    body: "text-cmu-900/70",
    icon: "i",
  },
};

const AUTO_CLOSE_MS = 4000;

export default function Alert({ alert, onClose }) {
  // ตั้งเวลาปิดเอง ไม่มี setState ตรง ๆ ในเอฟเฟกต์
  useEffect(() => {
    if (!alert) return;
    const id = setTimeout(() => onClose?.(), AUTO_CLOSE_MS);
    return () => clearTimeout(id);
  }, [alert, onClose]);

  if (!alert) return null;
  const s = STYLES[alert.type] || STYLES.info;

  return (
    <div
      // aria-live ให้โปรแกรมอ่านหน้าจอประกาศผลการทำงานโดยไม่ต้องย้ายโฟกัส
      // ข้อผิดพลาดใช้ assertive เพราะผู้ใช้ต้องรู้ทันที ส่วนที่เหลือรอจังหวะว่างได้
      role={alert.type === "error" ? "alert" : "status"}
      aria-live={alert.type === "error" ? "assertive" : "polite"}
      className={`alert-in fixed top-20 right-4 z-50 w-[min(22rem,calc(100vw-2rem))] rounded-xl border p-3.5 shadow-lg ${s.box}`}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-xs font-bold ${s.mark}`}
        >
          {s.icon}
        </span>

        <div className="min-w-0 flex-1">
          <p className={`text-sm font-bold ${s.title}`}>{alert.title}</p>
          {alert.description && (
            <p className={`mt-0.5 text-xs leading-relaxed ${s.body}`}>
              {alert.description}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onClose?.()}
          aria-label="ปิดข้อความแจ้งเตือน"
          className="-mt-0.5 -mr-1 grid h-6 w-6 shrink-0 place-items-center rounded-md text-cmu-900/40 transition hover:bg-black/5 hover:text-cmu-900/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cmu-500"
        >
          <span aria-hidden="true">✕</span>
        </button>
      </div>
    </div>
  );
}
