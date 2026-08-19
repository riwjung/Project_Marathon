"use client";

import { useEffect, useRef, useState } from "react";

/**
 * การ์ดข้อมูลแบบย่อ พร้อมปุ่ม "เพิ่มเติม" ที่เปิดหน้าต่างซ้อนแสดงรายละเอียดเต็ม
 *
 * ใช้กับข้อมูลที่นักวิ่งอยากรู้ตอนเตรียมตัว แต่ยาวเกินกว่าจะวางไว้บนหน้าแรกทั้งหมด
 */
export default function InfoModalCard({ label, title, accent, summary, details }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    // เก็บ element ไว้ตั้งแต่ตอนนี้ ไม่อ่าน ref ตอน cleanup
    // เพราะกว่าจะถึงตอนนั้น ref อาจชี้ไปที่ element อื่นแล้ว
    const trigger = triggerRef.current;

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    // กันไม่ให้หน้าด้านหลังเลื่อนตามขณะเปิดหน้าต่างซ้อน
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      // คืนโฟกัสกลับไปที่ปุ่มที่กดเปิด ผู้ใช้คีย์บอร์ดจะได้ไม่หลงตำแหน่ง
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <div className="flex h-full flex-col rounded-2xl border border-cmu-100 bg-purple-100 p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cmu-100">
        <p className="text-xs font-semibold uppercase tracking-wider text-cmu-500">
          {label}
        </p>
        <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-cmu-900">
          {title} <span className="text-cmu-600">{accent}</span>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-cmu-900/65">{summary}</p>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          className="mt-5 inline-flex w-fit items-center gap-1.5 self-start rounded-full bg-cmu-600 px-5 py-2 text-sm font-bold text-white transition hover:bg-cmu-700"
        >
          เพิ่มเติม
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-cmu-900/50 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`modal-${label}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-cmu-500">
                  {label}
                </p>
                <h3
                  id={`modal-${label}`}
                  className="mt-1 text-xl font-extrabold text-cmu-900"
                >
                  {title} <span className="text-cmu-600">{accent}</span>
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="ปิดหน้าต่าง"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-2xl leading-none text-cmu-700 transition hover:bg-cmu-50"
              >
                ×
              </button>
            </div>

            <dl className="mt-5 space-y-4">
              {details.map((d) => (
                <div key={d.k} className="rounded-xl bg-cmu-50/70 p-4">
                  <dt className="text-sm font-bold text-cmu-900">{d.k}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-cmu-900/70">
                    {d.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </>
  );
}
