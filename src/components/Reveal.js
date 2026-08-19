"use client";

import { useEffect, useRef } from "react";

/**
 * ทำให้เนื้อหาค่อย ๆ ปรากฏขึ้นเมื่อเลื่อนมาถึง
 *
 * ใช้ IntersectionObserver แล้วตัดการเฝ้าดูทิ้งทันทีที่แสดงผลแล้ว
 * เพื่อไม่ให้เนื้อหาเฟดซ้ำเวลาเลื่อนขึ้นลง ซึ่งกวนสายตามากกว่าช่วย
 *
 * @param delay      หน่วงเวลาเป็นมิลลิวินาที ใช้ไล่การ์ดทีละใบให้ดูมีจังหวะ
 * @param className  คลาสเพิ่มของตัวห่อ เช่น h-full เมื่อวางเป็นลูกของ grid
 *                   ที่ต้องยืดเต็มความสูง
 *
 * ผู้ที่ตั้งค่าลดการเคลื่อนไหวจะเห็นเนื้อหาปรากฏทันทีโดยไม่มีการเลื่อน
 * (จัดการไว้ใน globals.css)
 */
export default function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // ซ่อนตอนนี้ ไม่ใช่ตั้งแต่ CSS เพื่อให้เนื้อหายังอ่านได้ถ้า JS ไม่ทำงาน
    el.classList.add("reveal-armed");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
