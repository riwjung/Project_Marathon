"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { CATEGORIES } from "@/lib/categories";

/**
 * สไลด์แผนที่เส้นทางวิ่ง แยกตามประเภทการแข่งขัน
 *
 * ต่างจาก RewardCarousel ตรงที่ผู้ใช้หน้านี้มาด้วยเป้าหมายชัดเจน
 * คือ "อยากดูเส้นทางของระยะที่ตัวเองสมัคร" จึงต้องกดเลือกระยะได้โดยตรง
 * ไม่ใช่นั่งรอให้สไลด์วนมาถึง ปุ่มเลือกระยะจึงเป็นแท็บที่อ่านออกว่าเป็นระยะอะไร
 * ไม่ใช่จุดกลม ๆ แบบสไลด์ทั่วไป ส่วนการเลื่อนอัตโนมัติทำหน้าที่แค่บอกใบ้ว่า
 * มีหลายระยะให้ดู
 *
 * ภาพทั้ง 4 ใบเรนเดอร์ค้างไว้แล้วสลับความทึบ เพื่อให้เปลี่ยนภาพแบบเฟด
 * และเบราว์เซอร์โหลดล่วงหน้าไว้ ไม่กะพริบตอนสลับ
 */

const SLIDE_MS = 7000;
const SLIDE_MS_REDUCED = 14000; // ผู้ที่ตั้งค่าลดการเคลื่อนไหว ให้ช้าลง ไม่ใช่หยุด

/** ระยะทางอ่านจาก categories.js ที่เดียว ไม่เขียนซ้ำในนี้
    ไม่งั้นแท็บกับการ์ดประเภทการแข่งขันด้านล่างจะบอกระยะไม่ตรงกัน */
const distanceOf = (code) =>
  CATEGORIES.find((c) => c.code === code)?.distance ?? "";

const ROUTES = [
  {
    code: "FUN",
    tab: "Fun Run",
    image: "/maps/funrun.webp",
    summary:
      "วนรอบอ่างแก้วและอ่างตาดชมพู ผ่านสวนสัตว์เชียงใหม่และศูนย์แสดงเพนกวิน เส้นทางราบตลอด เหมาะกับผู้เริ่มต้นและครอบครัว",
    landmarks: ["ศาลาอ่างแก้ว", "อ่างตาดชมพู", "สวนสัตว์เชียงใหม่", "ศูนย์แสดงเพนกวิน"],
  },
  {
    code: "MINI",
    tab: "Mini Marathon",
    image: "/maps/mini.webp",
    summary:
      "วิ่งรอบมหาวิทยาลัยเชียงใหม่ ผ่านคณะสำคัญและประตูหลังมอ ก่อนขึ้นไปกลับตัวที่อนุสาวรีย์ครูบาศรีวิชัย",
    landmarks: ["คณะวิศวกรรมศาสตร์", "ประตูหลังมอ", "กาดฝายหิน", "ครูบาศรีวิชัย"],
  },
  {
    code: "HALF",
    tab: "Half Marathon",
    image: "/maps/half.webp",
    summary:
      "ออกจากอ่างแก้วผ่านแยกภูคำและแยกกาดพยอม ไปกลับตัวที่ศูนย์การเรียนรู้และส่งเสริมสุขภาพทางสัตวแพทย์ภาคเหนือ",
    landmarks: ["แยกภูคำ", "แยกกาดพยอม", "หอพระพุทธ", "ศูนย์การศึกษาแม่เหียะ"],
  },
  {
    code: "FULL",
    tab: "Marathon",
    image: "/maps/marathon.webp",
    summary:
      "เส้นทางไกลสุดของงาน ผ่านศูนย์การศึกษาแม่เหียะและอุทยานวิทยาศาสตร์ ก่อนวนขึ้นเนินราชพฤกษ์ หอคำหลวง และเชียงใหม่ไนท์ซาฟารี",
    landmarks: ["อุทยานวิทยาศาสตร์ STeP", "เนินราชพฤกษ์", "หอคำหลวง", "เชียงใหม่ไนท์ซาฟารี"],
  },
];

export default function CourseMapSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [delay, setDelay] = useState(SLIDE_MS);
  const touchX = useRef(null);

  // อ่านค่าการตั้งค่าลดการเคลื่อนไหวหลัง mount เท่านั้น
  // เรียกตอนเรนเดอร์ฝั่งเซิร์ฟเวอร์ไม่ได้ เพราะไม่มี window
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setDelay(mq.matches ? SLIDE_MS_REDUCED : SLIDE_MS);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const go = useCallback((next) => {
    setIndex((next + ROUTES.length) % ROUTES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % ROUTES.length), delay);
    return () => clearInterval(id);
  }, [paused, delay]);

  const route = ROUTES[index];
  const routeDistance = distanceOf(route.code);

  return (
    <section
      className="overflow-hidden rounded-2xl border border-cmu-100 bg-white/80 shadow-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="แผนที่เส้นทางวิ่งแยกตามประเภทการแข่งขัน"
    >
      {/* แท็บเลือกระยะ — เลื่อนแนวนอนได้บนมือถือ ไม่ให้ปุ่มบีบจนอ่านไม่ออก */}
      <div
        role="tablist"
        aria-label="เลือกประเภทการแข่งขัน"
        className="flex gap-1 overflow-x-auto border-b border-cmu-100 bg-cmu-50/70 p-1.5"
      >
        {ROUTES.map((r, i) => (
          <button
            key={r.code}
            role="tab"
            type="button"
            aria-selected={i === index}
            aria-controls="course-map-panel"
            onClick={() => go(i)}
            className={`flex-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cmu-500 ${
              i === index
                ? "bg-cmu-600 text-white"
                : "text-cmu-900/60 hover:bg-white hover:text-cmu-700"
            }`}
          >
            {r.tab}
            <span className="ml-1.5 hidden font-normal opacity-75 sm:inline">
              {distanceOf(r.code)}
            </span>
          </button>
        ))}
      </div>

      {/* ภาพแผนที่ — อัตราส่วน 16:9 ตามไฟล์ต้นฉบับ 1920x1080 */}
      <div
        id="course-map-panel"
        role="tabpanel"
        aria-live="polite"
        className="relative aspect-video w-full bg-cmu-900"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        {ROUTES.map((r, i) => (
          <Image
            key={r.code}
            src={r.image}
            alt={`แผนที่เส้นทาง ${r.tab} ระยะ ${distanceOf(r.code)}`}
            fill
            sizes="(min-width: 1024px) 900px, 100vw"
            priority={i === 0}
            className={`object-contain transition-opacity duration-500 motion-reduce:duration-1000 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* ปุ่มเลื่อน วางทับภาพทั้งสองข้าง */}
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="เส้นทางก่อนหน้า"
          className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-cmu-700 shadow transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cmu-500"
        >
          <span aria-hidden="true">&#8249;</span>
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="เส้นทางถัดไป"
          className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-cmu-700 shadow transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cmu-500"
        >
          <span aria-hidden="true">&#8250;</span>
        </button>
      </div>

      {/* คำอธิบายเส้นทางของระยะที่เลือกอยู่ */}
      <div className="border-t border-cmu-100 p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
          {route.tab} · {routeDistance}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-cmu-900/75">
          {route.summary}
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {route.landmarks.map((l) => (
            <li
              key={l}
              className="rounded-full bg-cmu-50 px-3 py-1 text-xs text-cmu-700"
            >
              {l}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
