"use client";

import { useEffect, useState } from "react";

/**
 * แถบบอกความคืบหน้าการเลื่อนหน้า อยู่บนสุดเหนือแถบนำทาง
 *
 * มีประโยชน์จริงกับเว็บนี้เพราะหน้าแรกและหน้ากติกายาวมาก
 * ผู้ใช้จะรู้ว่าเหลืออีกเท่าไรโดยไม่ต้องเดาจากขนาด scrollbar
 */
export default function ScrollProgress() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrollable = el.scrollHeight - el.clientHeight;
      // หน้าที่สั้นกว่าจอไม่มีอะไรให้เลื่อน ต้องกันหารด้วยศูนย์
      setPercent(scrollable > 0 ? (el.scrollTop / scrollable) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1"
    >
      <div
        className="h-full bg-gradient-to-r from-cmu-500 to-gold-400 transition-[width] duration-150 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
