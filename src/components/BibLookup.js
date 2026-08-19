"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import VirtualBib from "./VirtualBib";
import Loader from "./Loader";
import { getCategory } from "@/lib/categories";

export default function BibLookup() {
  const searchParams = useSearchParams();
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [runner, setRunner] = useState(null);
  const [state, setState] = useState("idle"); // idle | loading | notfound | ok

  const lookup = useCallback(async (value) => {
    const key = value.trim();
    if (!key) return;
    setState("loading");
    const res = await fetch(`/api/registrations/${encodeURIComponent(key)}`);
    if (!res.ok) {
      setRunner(null);
      setState("notfound");
      return;
    }
    const data = await res.json();
    setRunner({ ...data, startTime: getCategory(data.category)?.startTime });
    setState("ok");
  }, []);

  useEffect(() => {
    const initial = searchParams.get("q");
    if (initial) lookup(initial);
  }, [searchParams, lookup]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-cmu-900">ตรวจสอบ Virtual BIB</h1>
      <p className="mt-2 text-cmu-900/60">
        กรอกหมายเลข BIB ที่ได้รับหลังลงทะเบียน เช่น A0001 เพื่อดูบัตรนักวิ่งของคุณ
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          lookup(q);
        }}
        className="mt-6 flex gap-2"
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="หมายเลข BIB"
          className="flex-1 rounded-lg border border-cmu-100 px-4 py-3 font-mono uppercase outline-none focus:border-cmu-500 focus:ring-2 focus:ring-cmu-100"
        />
        <button className="rounded-lg bg-cmu-600 px-6 font-bold text-white hover:bg-cmu-700">
          ค้นหา
        </button>
      </form>

      <div className="mt-10">
        {state === "loading" && <Loader label="กำลังค้นหา..." />}
        {state === "notfound" && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-center text-red-700">
            ไม่พบหมายเลข BIB นี้ในระบบ กรุณาตรวจสอบอีกครั้ง
          </p>
        )}
        {state === "ok" && <VirtualBib runner={runner} />}
      </div>
    </div>
  );
}
