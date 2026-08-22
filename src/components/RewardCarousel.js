"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * การ์ดสไลด์อัตโนมัติ แสดงของที่นักวิ่งจะได้รับ
 * รวมข้อมูล "รับ BIB และเสื้อ" กับ "ถ้วยรางวัล" ไว้ในการ์ดเดียว
 *
 * เลื่อนเองทุก 6 วินาที และหยุดเมื่อเอาเมาส์ไปวางหรือโฟกัสอยู่ในการ์ด
 * เพื่อไม่ให้เนื้อหาเลื่อนหนีระหว่างที่กำลังอ่าน
 *
 * พื้นหลังเป็นภาพม่วงเข้ม ตัวหนังสือทั้งหมดจึงเป็นสีขาว
 */

const SLIDE_MS = 6000;

const SLIDES = [
  {
    image: "/rewards/race-kit.png",
    label: "รับอุปกรณ์",
    title: "ชุดนักวิ่งครบเซ็ต",
    text: "รับ BIB เสื้อนักวิ่ง และเข็มกลัด ได้ที่หอประชุมมหาวิทยาลัยเชียงใหม่ วันที่ 11-12 ธันวาคม 2569 เวลา 09:00-19:00 น.",
    note: "แสดง Virtual BIB พร้อมบัตรประชาชนในการรับ",
  },
  {
    image: "/rewards/Shirt2.png",
    label: "เสื้อนักวิ่ง",
    title: "ลายล้านนา ผลิตจำนวนจำกัด",
    text: "ออกแบบโดยนักศึกษาคณะวิจิตรศิลป์ ผ้าระบายอากาศสำหรับการวิ่งโดยเฉพาะ",
    note: "มี 7 ขนาด ตั้งแต่ SS ถึง 3XL เลือกได้ตอนสมัคร",
  },
  {
    image: "/rewards/Bib.png",
    label: "หมายเลข BIB",
    title: "รู้เลขประจำตัวทันทีที่สมัคร",
    text: "ระบบออกหมายเลขให้อัตโนมัติ แยกตามประเภทการแข่งขัน พร้อมสร้าง Virtual BIB ให้ทันที",
    note: "ตรวจสอบย้อนหลังได้ที่หน้าตรวจสอบ BIB",
  },
  {
    image: "/rewards/Medel.png",
    label: "ของรางวัล",
    title: "เหรียญ Finisher ทุกคนที่เข้าเส้นชัย",
    text: "เหรียญออกแบบพิเศษเฉพาะปีนี้ เป็นรูปดอยสุเทพล้อมด้วยลายล้านนา",
    note: "ถ้วยรางวัล Overall อันดับ 1-5 และรางวัลตามรุ่นอายุทุกรุ่น",
  },
];

export default function RewardCarousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  // หยุดชั่วคราวเพราะเมาส์หรือโฟกัสอยู่ในการ์ด แยกจากปุ่มเล่น/หยุดที่ผู้ใช้กดเอง
  const [hovering, setHovering] = useState(false);
  const liveRef = useRef(null);

  const go = useCallback((next) => {
    setIndex((i) => (next + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (!playing || hovering) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % SLIDES.length),
      SLIDE_MS,
    );
    return () => clearInterval(id);
  }, [playing, hovering]);

  const slide = SLIDES[index];

  return (
    <div
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl text-white"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setHovering(true)}
      onBlurCapture={() => setHovering(false)}
    >
      {/* พื้นหลังการ์ด — ภาพหอนาฬิกา มช. ชุดเดียวกับที่ใช้เป็นพื้นหน้า /about
          จัดตำแหน่งไปทางขวาเพื่อให้ตัวหอนาฬิกาอยู่ในกรอบ ไม่ถูกครอปทิ้ง */}
      <Image
        src="/categories/cmu-clock.png"
        alt=""
        fill
        sizes="(min-width: 1024px) 66vw, 100vw"
        className="pointer-events-none select-none object-cover object-[72%_38%]"
        priority={false}
      />
      {/* ฝ้าเข้มจากซ้ายไปขวา รองรับ layout เดิมที่ข้อความอยู่ซ้ายและรูปอยู่ขวา */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cmu-900/92 via-cmu-900/75 to-cmu-900/45"
      />

      {/* คืน layout ก่อนรวมการ์ด AQI: ข้อความอยู่ซ้ายและภาพรางวัลอยู่ขวา
          ความสูงจึงยึดจากกรอบภาพขนาดเดิม ไม่ยืดตามคอลัมน์ขวา */}
      <div className="relative grid flex-1 gap-4 p-6 sm:grid-cols-[minmax(0,1fr)_380px] sm:items-center">
        {/* ข้อความ — aria-live ให้โปรแกรมอ่านหน้าจอรู้ว่าเนื้อหาเปลี่ยน */}
        <div ref={liveRef} aria-live="polite" aria-atomic="true">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-400">
            {slide.label}
          </p>
          <h3 className="mt-1.5 text-xl font-extrabold leading-snug text-white sm:text-2xl">
            {slide.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            {slide.text}
          </p>
          {/* ต้องเป็น inline-block ไม่ใช่ inline-flex
              flex item มี min-width:auto จึงไม่ยอมหดต่ำกว่าความยาวข้อความ
              ทำให้ป้ายนี้ดันความกว้างทั้งหน้าจนล้นบนมือถือ */}
          <p className="mt-3 inline-block max-w-full rounded-full bg-white/15 px-3 py-1 text-xs text-white backdrop-blur">
            {slide.note}
          </p>
        </div>

        <div className="relative mx-auto h-60 w-60 shrink-0 sm:h-80 sm:w-80">
          {/* วงเรืองแสงหลังภาพ ทำให้ของรางวัลเด่นแยกออกจากพื้นม่วงเข้ม
              ขยายเลยกรอบรูปเพื่อให้แสงฟุ้งรอบขอบ
              ต้องใช้ mix-blend-screen ไม่ใช่วางทับเฉย ๆ เพราะภาพเป็นสีขาวนวล
              ถ้าวางทับตรง ๆ จะกลายเป็นวงเทาทึมบังพื้นหลัง แทนที่จะเรืองแสง */}
          <Image
            src="/categories/img_01.png"
            alt=""
            aria-hidden="true"
            fill
            sizes="500px"
            className="pointer-events-none scale-[1.7] select-none object-contain opacity-60 mix-blend-screen"
          />

          {/* เรนเดอร์ทุกภาพค้างไว้แล้วสลับความทึบ เพื่อให้เปลี่ยนภาพแบบเฟด
              และเบราว์เซอร์โหลดภาพถัดไปไว้ล่วงหน้า ไม่กะพริบตอนสไลด์
              motion-reduce ตัดการเฟดออกให้ผู้ที่ตั้งค่าลดการเคลื่อนไหว
              reward-shadow เป็นคลาสใน globals.css เพราะ Tailwind มี drop-shadow
              ถึงแค่ 2xl ซึ่งยังตื้นเกินไปสำหรับพื้นเข้ม */}
          {SLIDES.map((s, i) => (
            <Image
              key={s.image}
              src={s.image}
              alt=""
              fill
              sizes="380px"
              className={`reward-shadow select-none object-contain ml-4 mt-2 transition-opacity duration-700 motion-reduce:transition-none ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>

      {/* แถบควบคุม */}
      <div className="relative flex items-center justify-between border-t border-white/15 px-6 py-3">
        <div className="flex items-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.image}
              type="button"
              onClick={() => go(i)}
              aria-label={`ไปยังสไลด์ที่ ${i + 1}: ${s.title}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${
                i === index
                  ? "w-6 bg-gold-400"
                  : "w-2 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-1">
          {/* ปุ่มหยุด/เล่น — เนื้อหาที่เลื่อนเองต้องมีวิธีให้ผู้ใช้สั่งหยุดได้ */}
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={
              playing ? "หยุดเลื่อนสไลด์อัตโนมัติ" : "เล่นสไลด์อัตโนมัติ"
            }
            className="grid h-8 w-8 place-items-center rounded-full text-sm text-white transition hover:bg-white/15"
          >
            {playing ? "⏸" : "▶"}
          </button>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="สไลด์ก่อนหน้า"
            className="grid h-8 w-8 place-items-center rounded-full text-white transition hover:bg-white/15"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="สไลด์ถัดไป"
            className="grid h-8 w-8 place-items-center rounded-full text-white transition hover:bg-white/15"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
