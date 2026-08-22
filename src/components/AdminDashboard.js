"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Loader from "./Loader";
import Alert from "./Alert";
import PaymentBadge from "./PaymentBadge";
import {
  CATEGORIES,
  RACE_TYPES,
  SHIRT_SIZES,
  getCategory,
  resolveAgeGroup,
} from "@/lib/categories";

export default function AdminDashboard({ username }) {
  const router = useRouter();
  const [tab, setTab] = useState("all"); // all | onsite | virtual
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [runners, setRunners] = useState([]);
  const [stats, setStats] = useState(null);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  // ข้อความแจ้งผลหลังทำ action เสร็จ ตั้งชื่อ notice ไม่ใช่ alert
  // เพราะ alert เป็นชื่อฟังก์ชันของเบราว์เซอร์ จะอ่านสับสน
  const [notice, setNotice] = useState(null);

  /** session หมดอายุระหว่างใช้งาน -> พากลับไปหน้าเข้าสู่ระบบ */
  const toLogin = useCallback(() => {
    router.replace("/admin/login?from=/admin");
    router.refresh();
  }, [router]);

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category) params.set("category", category);
    if (tab !== "all") params.set("raceType", tab);

    const [listRes, statRes] = await Promise.all([
      fetch(`/api/registrations?${params}`),
      fetch("/api/stats"),
    ]);

    if (listRes.status === 401 || statRes.status === 401) {
      toLogin();
      return;
    }

    setRunners((await listRes.json()).runners);
    setStats(await statRes.json());
    setLoading(false);
  }, [q, category, tab, toLogin]);

  useEffect(() => {
    const t = setTimeout(load, 250); // debounce ตอนพิมพ์ค้นหา
    return () => clearTimeout(t);
  }, [load]);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    toLogin();
  };

  const save = async (patch) => {
    const res = await fetch(`/api/registrations/${editing.bib}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.status === 401) {
      toLogin();
      return;
    }
    const data = await res.json();
    if (!res.ok) {
      setNotice({
        type: "error",
        title: "บันทึกไม่สำเร็จ",
        description: data.message || "กรุณาตรวจสอบข้อมูลอีกครั้ง",
      });
      return;
    }
    const bib = editing.bib;
    setEditing(null);
    await load();
    setNotice({
      type: "success",
      title: "บันทึกข้อมูลสำเร็จ",
      description: `แก้ไขข้อมูลของ ${bib} เรียบร้อยแล้ว`,
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      {/* แถบแจ้งผลลอยอยู่มุมขวาบน ไม่ดันเนื้อหาให้ขยับตอนโผล่ */}
      <Alert alert={notice} onClose={() => setNotice(null)} />

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-cmu-900">
            ระบบจัดการผู้สมัคร
          </h1>
          <p className="mt-1 text-sm text-cmu-900/60">
            CMU Marathon 2026 — สำหรับเจ้าหน้าที่
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {username && (
            <span className="flex items-center gap-1.5 rounded-full bg-cmu-50 px-3 py-1.5 text-sm text-cmu-700">
              <span className="font-semibold">{username}</span>
            </span>
          )}
          <button
            onClick={load}
            className="rounded-lg border border-cmu-200 px-4 py-2 text-sm font-semibold text-cmu-700 hover:bg-cmu-50"
          >
            ↻ รีเฟรช
          </button>
          <button
            onClick={logout}
            className="rounded-lg border border-cmu-200 px-4 py-2 text-sm font-semibold text-cmu-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            ออกจากระบบ
          </button>
        </div>
      </div>

      {/* สถิติ */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["ผู้สมัครทั้งหมด", stats?.total, "คน"],
          ["Onsite", stats?.onsite, "คน"],
          ["Virtual Run", stats?.virtual, "คน"],
          ["ยอดค่าสมัคร", stats?.revenue?.toLocaleString(), "บาท"],
        ].map(([label, value, unit]) => (
          <div
            key={label}
            className="rounded-xl border border-cmu-100 bg-white p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-cmu-500">
              {label}
            </p>
            <p className="mt-1 text-3xl font-extrabold text-cmu-900">
              {value ?? "—"}
              <span className="ml-1 text-sm font-normal text-cmu-900/50">
                {unit}
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* แยกรายชื่อ onsite / virtual */}
      <div className="mt-8 flex gap-1 rounded-xl bg-cmu-50 p-1">
        {[
          ["all", "ทั้งหมด"],
          ["onsite", "Onsite"],
          ["virtual", "Virtual"],
        ].map(([code, label]) => (
          <button
            key={code}
            onClick={() => setTab(code)}
            className={`flex-1 rounded-lg py-2 text-sm font-semibold transition ${
              tab === code
                ? "bg-white text-cmu-700 shadow-sm"
                : "text-cmu-900/70 hover:bg-white/60"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ค้นหา */}
      <div className="mt-4 flex flex-wrap gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="ค้นหาด้วย BIB / ชื่อนักวิ่ง / รุ่นการแข่งขัน"
          className="min-w-[240px] flex-1 rounded-lg border border-cmu-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-cmu-500 focus:ring-2 focus:ring-cmu-100"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-cmu-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-cmu-500"
        >
          <option value="">ทุกประเภท</option>
          {CATEGORIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name} ({c.distance})
            </option>
          ))}
        </select>
      </div>

      {/* ตาราง */}
      <div className="mt-5 overflow-x-auto rounded-xl border border-cmu-200 bg-white shadow-sm">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="sticky top-0 z-10 border-b-2 border-cmu-200 bg-cmu-100 text-xs uppercase text-cmu-800">
            <tr>
              {[
                "BIB",
                "ชื่อนักวิ่ง",
                "สัญชาติ",
                "ประเภท",
                "รุ่น",
                "รูปแบบ",
                "เสื้อ",
                "การชำระเงิน",
                "",
              ].map((h) => (
                <th key={h} className="px-3 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-cmu-100">
            {loading && (
              <tr>
                <td colSpan={9} className="px-3 py-10">
                  <Loader label="กำลังโหลดรายชื่อผู้สมัคร..." />
                </td>
              </tr>
            )}
            {!loading && runners.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="px-3 py-10 text-center text-cmu-900/40"
                >
                  ไม่พบข้อมูลผู้สมัคร
                </td>
              </tr>
            )}
            {!loading &&
              runners.map((r) => (
                <tr
                  key={r.bib}
                  className="odd:bg-white even:bg-cmu-50/70 transition-colors hover:bg-cmu-100/70"
                >
                  <td className="whitespace-nowrap px-3 py-3 font-mono text-base font-bold text-cmu-700">
                    {r.bib}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 font-semibold text-cmu-900">
                    {r.firstName} {r.lastName}
                  </td>
                  <td className="px-3 py-3 text-cmu-900/75">{r.nationality}</td>
                  <td className="px-3 py-3 text-cmu-900">{r.categoryName}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-cmu-900">
                    {r.ageGroupLabel}
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        r.raceType === "virtual"
                          ? "bg-gold-400 text-cmu-900"
                          : "bg-cmu-600 text-white"
                      }`}
                    >
                      {r.raceType === "virtual" ? "Virtual" : "Onsite"}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-semibold text-cmu-900">
                    {r.shirtSize}
                  </td>
                  <td className="px-3 py-3">
                    <PaymentBadge status={r.paymentStatus} />
                  </td>
                  <td className="px-3 py-3 text-right">
                    <button
                      onClick={() => setEditing(r)}
                      className="rounded-lg border border-cmu-300 px-3 py-1 text-xs font-semibold text-cmu-700 transition hover:border-cmu-600 hover:bg-cmu-600 hover:text-white"
                    >
                      แก้ไข
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <EditModal
          runner={editing}
          onClose={() => setEditing(null)}
          onSave={save}
        />
      )}
    </div>
  );
}

function EditModal({ runner, onClose, onSave }) {
  const [form, setForm] = useState({ ...runner });
  const cat = getCategory(form.category);
  const group = resolveAgeGroup(form.category, form.birthDate);
  const invalidAge = cat && !group;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-extrabold text-cmu-900">
          แก้ไขข้อมูล{" "}
          <span className="font-mono text-cmu-600">{runner.bib}</span>
        </h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <L label="ชื่อ">
            <I value={form.firstName} onChange={set("firstName")} />
          </L>
          <L label="นามสกุล">
            <I value={form.lastName} onChange={set("lastName")} />
          </L>
          <L label="สัญชาติ">
            <I value={form.nationality} onChange={set("nationality")} />
          </L>
          <L label="วันเกิด">
            <I type="date" value={form.birthDate} onChange={set("birthDate")} />
          </L>
          <L label="อีเมล">
            <I type="email" value={form.email} onChange={set("email")} />
          </L>
          <L label="เบอร์โทร">
            <I value={form.phone} onChange={set("phone")} />
          </L>
          <L label="ประเภทการแข่งขัน">
            <S value={form.category} onChange={set("category")}>
              {CATEGORIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name} ({c.distance})
                </option>
              ))}
            </S>
          </L>
          <L label="รูปแบบ">
            <S value={form.raceType} onChange={set("raceType")}>
              {RACE_TYPES.map((t) => (
                <option key={t.code} value={t.code}>
                  {t.label}
                </option>
              ))}
            </S>
          </L>
          <L label="ขนาดเสื้อ">
            <S value={form.shirtSize} onChange={set("shirtSize")}>
              {SHIRT_SIZES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code}
                </option>
              ))}
            </S>
          </L>
          <L label="สถานะ">
            <S value={form.status} onChange={set("status")}>
              <option value="confirmed">ยืนยันแล้ว</option>
              <option value="pending">รอชำระเงิน</option>
              <option value="cancelled">ยกเลิก</option>
            </S>
          </L>
          {/* ระเบียนเก่าที่สมัครก่อนมีระบบชำระเงินจะไม่มีฟิลด์นี้
              จึงตั้งค่าเริ่มต้นเป็น pending ให้ select มีค่าที่เลือกไว้เสมอ */}
          <L label="การชำระเงิน">
            <S
              value={form.paymentStatus || "pending"}
              onChange={set("paymentStatus")}
            >
              <option value="paid">ชำระแล้ว</option>
              <option value="pending">ยังไม่ชำระ</option>
            </S>
          </L>
        </div>

        <p
          className={`mt-4 rounded-lg px-3 py-2 text-sm ${
            invalidAge
              ? "bg-red-50 text-red-700"
              : "bg-emerald-50 text-emerald-700"
          }`}
        >
          {invalidAge
            ? `อายุ ${group?.age ?? "-"} ปี ไม่ตรงกับรุ่นของ ${cat?.name} (ขั้นต่ำ ${cat?.minAge} ปี)`
            : `อายุ ${group?.age} ปี → รุ่น ${group?.label}`}
        </p>

        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-cmu-700 hover:bg-cmu-50"
          >
            ยกเลิก
          </button>
          <button
            disabled={invalidAge}
            onClick={() => onSave(form)}
            className="rounded-lg bg-cmu-600 px-5 py-2 text-sm font-bold text-white hover:bg-cmu-700 disabled:opacity-40"
          >
            บันทึก
          </button>
        </div>
      </div>
    </div>
  );
}

const L = ({ label, children }) => (
  <label className="block">
    <span className="mb-1 block text-xs font-semibold text-cmu-900/70">
      {label}
    </span>
    {children}
  </label>
);
const I = (p) => (
  <input
    {...p}
    className="w-full rounded-lg border border-cmu-100 px-3 py-2 text-sm outline-none focus:border-cmu-500"
  />
);
const S = (p) => (
  <select
    {...p}
    className="w-full rounded-lg border border-cmu-100 bg-white px-3 py-2 text-sm outline-none focus:border-cmu-500"
  />
);
