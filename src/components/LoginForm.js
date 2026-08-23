"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function LoginForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "เข้าสู่ระบบไม่สำเร็จ");
        setSubmitting(false);
        return;
      }
      // กลับไปหน้าที่ผู้ใช้ตั้งใจจะไปก่อนถูกเด้งมา ถ้าไม่มีก็ไปหน้า /admin
      // ตรวจว่าขึ้นต้นด้วย /admin เพื่อไม่ให้ใครยัด URL ภายนอกมาทาง ?from=
      const from = searchParams.get("from");
      const dest = from && from.startsWith("/admin") ? from : "/admin";

      // ต้องนำทางแบบโหลดหน้าใหม่ ห้ามใช้ router ของ Next
      //
      // ในโหมด production Next จะ prefetch เป้าหมายของ <Link> ไว้ล่วงหน้า
      // และ Footer ที่อยู่ทุกหน้า (รวมถึงหน้านี้) มีลิงก์ไป /admin
      // ระหว่างที่ยังไม่ล็อกอิน การ prefetch นั้นได้ 307 เด้งกลับมาหน้า login
      // แล้วผลลัพธ์ถูกเก็บไว้ใน Router Cache
      // ถ้าใช้ router.replace("/admin") หลังล็อกอินสำเร็จ มันจะหยิบแคชอันนั้นมาใช้
      // ผู้ใช้จึงถูกเด้งกลับมาหน้า login ทั้งที่คุกกี้ถูกต้องแล้ว
      //
      // โหมด dev ไม่ prefetch แบบเดียวกัน อาการนี้จึงโผล่เฉพาะตอน npm start
      // การสั่ง location.assign บังคับให้เบราว์เซอร์ขอหน้าใหม่จากเซิร์ฟเวอร์จริง
      // พร้อมคุกกี้ที่เพิ่งได้มา จึงข้ามแคชทั้งหมดไปได้
      // ไม่ปลดปุ่มตรงนี้ เพราะกำลังออกจากหน้านี้ไปแล้ว
      // ถ้าปลด ผู้ใช้จะกดซ้ำได้ระหว่างที่หน้ากำลังเปลี่ยน
      window.location.assign(dest);
    } catch {
      setError("เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ กรุณาลองใหม่");
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-20">
      <div className="rounded-2xl border border-cmu-100 bg-white p-8 shadow-sm">
        <div className="text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-cmu-600 text-lg font-extrabold text-white">
            CMU
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-cmu-900">
            เข้าสู่ระบบเจ้าหน้าที่
          </h1>
          <p className="mt-1 text-sm text-cmu-900/55">
            ระบบจัดการผู้สมัคร CMU Marathon 2026
          </p>
        </div>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-cmu-900">
              ชื่อผู้ใช้
            </span>
            <input
              value={form.username}
              onChange={set("username")}
              autoComplete="username"
              autoFocus
              className="w-full rounded-lg border border-cmu-100 px-3 py-2.5 text-sm outline-none transition focus:border-cmu-500 focus:ring-2 focus:ring-cmu-100"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-cmu-900">
              รหัสผ่าน
            </span>
            <input
              type="password"
              value={form.password}
              onChange={set("password")}
              autoComplete="current-password"
              className="w-full rounded-lg border border-cmu-100 px-3 py-2.5 text-sm outline-none transition focus:border-cmu-500 focus:ring-2 focus:ring-cmu-100"
            />
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-cmu-600 py-3 text-sm font-bold text-white transition hover:bg-cmu-700 disabled:opacity-50"
          >
            {submitting ? "กำลังตรวจสอบ..." : "เข้าสู่ระบบ"}
          </button>
        </form>
      </div>

      {/* <p className="mt-5 rounded-xl bg-cmu-50 px-4 py-3 text-center text-xs leading-relaxed text-cmu-900/55">
        บัญชีเริ่มต้นสำหรับตรวจงาน — ชื่อผู้ใช้{" "}
        <strong className="font-mono text-cmu-700">admin</strong> รหัสผ่าน{" "}
        <strong className="font-mono text-cmu-700">cmu2026</strong>
        <br />
        เปลี่ยนได้ด้วยคำสั่ง{" "}
        <code className="font-mono">npm run seed:admin</code>
      </p> */}
    </div>
  );
}
