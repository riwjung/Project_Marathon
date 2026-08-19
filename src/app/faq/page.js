"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

const FAQ = [
  [
    "สมัครแล้วเปลี่ยนประเภทการแข่งขันได้ไหม?",
    "เปลี่ยนได้ถึงวันที่ 30 พ.ย. 2569 โดยติดต่อเจ้าหน้าที่ทางอีเมล cmumarathon@cmu.ac.th พร้อมแจ้งหมายเลข BIB",
  ],
  [
    "Virtual Run ต่างจาก Onsite อย่างไร?",
    "Virtual Run วิ่งที่ไหนก็ได้ภายในช่วงวันที่กำหนด ส่งผลผ่านแอปวิ่ง แล้วรับเหรียญทางไปรษณีย์ ส่วน Onsite วิ่งจริงที่ มช. ในวันงาน",
  ],
  [
    "รับเสื้อและ BIB ได้ที่ไหน?",
    "รับได้ที่หอประชุมมหาวิทยาลัยเชียงใหม่ วันที่ 11-12 ธ.ค. 2569 เวลา 09:00-19:00 น. โดยแสดง Virtual BIB และบัตรประชาชน",
  ],
  [
    "อายุเท่าไหร่ถึงจะสมัครมาราธอนได้?",
    "Full Marathon กำหนดอายุขั้นต่ำ 18 ปี ณ วันแข่งขัน Half 16 ปี Mini 15 ปี และ Fun Run 8 ปี ระบบจะตรวจสอบให้อัตโนมัติตอนกรอกวันเกิด",
  ],
  [
    "มีบริการฝากของหรือไม่?",
    "มีจุดรับฝากของบริเวณลานสังคีต เปิดตั้งแต่ 03:00 น. โปรดแสดง BIB ในการรับ-ฝาก",
  ],
  [
    "ยกเลิกการสมัครแล้วได้เงินคืนไหม?",
    "ค่าสมัครไม่สามารถขอคืนได้ทุกกรณี แต่สามารถโอนสิทธิ์ให้ผู้อื่นได้ก่อนวันที่ 30 พ.ย. 2569",
  ],
];

export default function FaqPage() {
  const [open, setOpen] = useState(0);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Reveal>
        <h1 className="text-3xl font-extrabold text-cmu-900">คำถามที่พบบ่อย</h1>
      </Reveal>

      <div className="mt-8 divide-y !bg-white divide-cmu-100 rounded-2xl border border-cmu-100">
        {FAQ.map(([q, a], i) => (
          <Reveal key={q} delay={i * 60}>
            <div>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-cmu-900 hover:bg-cmu-50"
              >
                {q}
                <span
                  className={`shrink-0 text-cmu-500 transition-transform ${open === i ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              {open === i && (
                <p className="px-5 pb-5 text-sm leading-relaxed text-cmu-900/70">
                  {a}
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
