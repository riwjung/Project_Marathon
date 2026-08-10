"use client";

import { useEffect, useRef } from "react";

/** ห่อ section ให้ fade-in ตอนเลื่อนถึง (interactive detail เล็กๆ ที่ทำให้เว็บน่าสนใจ) */
export default function Reveal({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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
    <div ref={ref} className="reveal">
      {children}
    </div>
  );
}
