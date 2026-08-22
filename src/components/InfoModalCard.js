"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";

export default function InfoModalCard({
  label,
  title,
  accent,
  summary,
  details,
  image,
}) {
  const [open, setOpen] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);

  const closeRef = useRef(null);
  const triggerRef = useRef(null);
  const imageTriggerRef = useRef(null);
  const imageCloseRef = useRef(null);

  const dialogId = useId();
  const imageDialogId = useId();

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;

      if (imageOpen) {
        setImageOpen(false);
        return;
      }

      setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);

    // กันไม่ให้หน้าด้านหลังเลื่อนตามขณะเปิด Modal
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;

      // คืนโฟกัสกลับไปที่ปุ่มที่ใช้เปิด Modal
      trigger?.focus();
    };
  }, [open, imageOpen]);

  useEffect(() => {
    if (imageOpen) {
      imageCloseRef.current?.focus();
      return;
    }

    // คืนโฟกัสให้ภาพต้นฉบับหลังจากปิดภาพเต็ม
    if (open) {
      imageTriggerRef.current?.focus();
    }
  }, [imageOpen, open]);

  const closeModal = () => {
    setImageOpen(false);
    setOpen(false);
  };

  const closeImage = (e) => {
    e?.stopPropagation();
    setImageOpen(false);
  };

  return (
    <>
      {/* Card */}
      <div className="flex h-full flex-col rounded-2xl border border-cmu-100 bg-purple-100 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cmu-100">
        <p className="text-xs font-semibold uppercase tracking-wider text-cmu-500">
          {label}
        </p>

        <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-cmu-900">
          {title} <span className="text-cmu-600">{accent}</span>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-cmu-900/65">
          {summary}
        </p>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          className="mt-5 inline-flex w-fit cursor-pointer items-center gap-1.5 self-start rounded-full bg-cmu-600 px-5 py-2 text-sm font-bold text-white transition hover:bg-cmu-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cmu-600 focus-visible:ring-offset-2"
        >
          เพิ่มเติม
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* Information Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-cmu-900/50 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogId}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-cmu-500">
                  {label}
                </p>

                <h3
                  id={dialogId}
                  className="mt-1 text-xl font-extrabold text-cmu-900"
                >
                  {title} <span className="text-cmu-600">{accent}</span>
                </h3>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={closeModal}
                aria-label="ปิดหน้าต่างข้อมูล"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-2xl leading-none text-cmu-700 transition hover:bg-cmu-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cmu-600"
              >
                ×
              </button>
            </div>

            {/* Zoomable Image */}
            {image && (
              <button
                ref={imageTriggerRef}
                type="button"
                onClick={() => setImageOpen(true)}
                aria-label={`เปิดดูภาพ ${title} แบบเต็ม`}
                className="group relative mt-4 block w-full cursor-pointer overflow-hidden rounded-xl bg-cmu-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cmu-600 focus-visible:ring-offset-2"
              >
                <Image
                  src={image}
                  alt={title}
                  width={800}
                  height={450}
                  sizes="(max-width: 640px) 100vw, 512px"
                  className="h-52 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-focus-visible:scale-110"
                />

                {/* Overlay ตอน Hover */}
                <div className="absolute inset-0 grid place-items-center bg-black/0 transition-colors duration-300 group-hover:bg-black/30 group-focus-visible:bg-black/30">
                  <span className="flex translate-y-2 items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-cmu-900 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                    >
                      <path
                        d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="m16 16 4 4M8 11h6M11 8v6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                    ดูภาพเต็ม
                  </span>
                </div>
              </button>
            )}

            {/* Details */}
            <dl className="mt-5 space-y-4">
              {details.map((detail) => (
                <div key={detail.k} className="rounded-xl bg-cmu-50/70 p-4">
                  <dt className="text-sm font-bold text-cmu-900">{detail.k}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-cmu-900/70">
                    {detail.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}

      {/* Full Image Lightbox (ย้ายออกมาอยู่นอก Information Modal) */}
      {imageOpen && image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={imageDialogId}
          onClick={closeImage}
          onTouchEnd={closeImage}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md touch-none"
        >
          <h2 id={imageDialogId} className="sr-only">
            ภาพเต็มของ {title}
          </h2>

          <button
            ref={imageCloseRef}
            type="button"
            onClick={closeImage}
            aria-label="ปิดภาพเต็ม"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition duration-300 hover:rotate-90 hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:top-6"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          {/* ภาพขนาดเต็ม */}
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative h-[85vh] w-[95vw] max-w-6xl"
          >
            <Image
              src={image}
              alt={title}
              fill
              sizes="95vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
