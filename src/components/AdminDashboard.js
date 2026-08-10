"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CATEGORIES,
  RACE_TYPES,
  SHIRT_SIZES,
  getCategory,
  resolveAgeGroup,
} from "@/lib/categories";

export default function AdminDashboard() {
  const [tab, setTab] = useState("all"); // all | onsite | virtual
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [runners, setRunners] = useState([]);
  const [stats, setStats] = useState(null);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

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
    setRunners((await listRes.json()).runners);
    setStats(await statRes.json());
    setLoading(false);
  }, [q, category, tab]);

  useEffect(() => {
    const t = setTimeout(load, 250); // debounce ตอนพิมพ์ค้นหา
    return () => clearTimeout(t);
  }, [load]);

  const save = async (patch) => {
    const res = await fetch(`/api/registrations/${editing.bib}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.message || "บันทึกไม่สำเร็จ");
      return;
    }
    setEditing(null);
    load();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-cmu-900">ระบบจัดการผู้สมัคร</h1>
          <p className="mt-1 text-sm text-cmu-900/60">CMU Marathon 2026 — สำหรับเจ้าหน้าที่</p>
        </div>
        <button
          onClick={load}
          className="rounded-lg border border-cmu-200 px-4 py-2 text-sm font-semibold text-cmu-700 hover:bg-cmu-50"
        >
          ↻ รีเฟรช
        </button>
      </div>

      {/* สถิติ */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["ผู้สมัครทั้งหมด", stats?.total, "คน"],
          ["Onsite", stats?.onsite, "คน"],
          ["Virtual Run", stats?.virtual, "คน"],
          ["ยอดค่าสมัคร", stats?.revenue?.toLocaleString(), "บาท"],
        ].map(([label, value, unit]) => (
          <div key={label} className="rounded-xl border border-cmu-100 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-cmu-500">{label}</p>
            <p className="mt-1 text-3xl font-extrabold text-cmu-900">
              {value ?? "—"}
              <span className="ml-1 text-sm font-normal text-cmu-900/50">{unit}</span>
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
              tab === code ? "bg-white text-cmu-700 shadow-sm" : "text-cmu-900/50"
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
          className="min-w-[240px] flex-1 rounded-lg border border-cmu-100 px-4 py-2.5 text-sm outline-none focus:border-cmu-500"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-cmu-100 bg-white px-3 py-2.5 text-sm"
        >
          <option value="">ทุกประเภท</option>
          {CATEGORIES.map((c) => (
            <option key={c.code} value={c.code}>{c.name} ({c.distance})</option>
          ))}
        </select>
      </div>

      {/* ตาราง */}
      <div className="mt-5 overflow-x-auto rounded-xl border border-cmu-100">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-cmu-50 text-xs uppercase text-cmu-700">
            <tr>
              {["BIB", "ชื่อนักวิ่ง", "สัญชาติ", "ประเภท", "รุ่น", "รูปแบบ", "เสื้อ", ""].map((h) => (
                <th key={h} className="px-3 py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-cmu-50">
            {loading && (
              <tr><td colSpan={8} className="px-3 py-10 text-center text-cmu-900/40">กำลังโหลด...</td></tr>
            )}
            {!loading && runners.length === 0 && (
              <tr><td colSpan={8} className="px-3 py-10 text-center text-cmu-900/40">ไม่พบข้อมูลผู้สมัคร</td></tr>
            )}
            {!loading && runners.map((r) => (
              <tr key={r.bib} className="hover:bg-cmu-50/50">
                <td className="px-3 py-3 font-mono font-bold text-cmu-600">{r.bib}</td>
                <td className="px-3 py-3">{r.firstName} {r.lastName}</td>
                <td className="px-3 py-3 text-cmu-900/70">{r.nationality}</td>
                <td className="px-3 py-3 text-cmu-900/70">{r.categoryName}</td>
                <td className="px-3 py-3 text-cmu-900/70">{r.ageGroupLabel}</td>
                <td className="px-3 py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                    r.raceType === "virtual"
                      ? "bg-gold-400/20 text-gold-500"
                      : "bg-cmu-100 text-cmu-700"
                  }`}>
                    {r.raceType === "virtual" ? "Virtual" : "Onsite"}
                  </span>
                </td>
                <td className="px-3 py-3">{r.shirtSize}</td>
                <td className="px-3 py-3 text-right">
                  <button
                    onClick={() => setEditing(r)}
                    className="rounded-lg border border-cmu-200 px-3 py-1 text-xs font-semibold text-cmu-700 hover:bg-cmu-50"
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
        <EditModal runner={editing} onClose={() => setEditing(null)} onSave={save} />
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
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={onClose}>
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-extrabold text-cmu-900">
          แก้ไขข้อมูล <span className="font-mono text-cmu-600">{runner.bib}</span>
        </h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <L label="ชื่อ"><I value={form.firstName} onChange={set("firstName")} /></L>
          <L label="นามสกุล"><I value={form.lastName} onChange={set("lastName")} /></L>
          <L label="สัญชาติ"><I value={form.nationality} onChange={set("nationality")} /></L>
          <L label="วันเกิด"><I type="date" value={form.birthDate} onChange={set("birthDate")} /></L>
          <L label="อีเมล"><I type="email" value={form.email} onChange={set("email")} /></L>
          <L label="เบอร์โทร"><I value={form.phone} onChange={set("phone")} /></L>
          <L label="ประเภทการแข่งขัน">
            <S value={form.category} onChange={set("category")}>
              {CATEGORIES.map((c) => <option key={c.code} value={c.code}>{c.name} ({c.distance})</option>)}
            </S>
          </L>
          <L label="รูปแบบ">
            <S value={form.raceType} onChange={set("raceType")}>
              {RACE_TYPES.map((t) => <option key={t.code} value={t.code}>{t.label}</option>)}
            </S>
          </L>
          <L label="ขนาดเสื้อ">
            <S value={form.shirtSize} onChange={set("shirtSize")}>
              {SHIRT_SIZES.map((s) => <option key={s.code} value={s.code}>{s.code}</option>)}
            </S>
          </L>
          <L label="สถานะ">
            <S value={form.status} onChange={set("status")}>
              <option value="confirmed">ยืนยันแล้ว</option>
              <option value="pending">รอชำระเงิน</option>
              <option value="cancelled">ยกเลิก</option>
            </S>
          </L>
        </div>

        <p className={`mt-4 rounded-lg px-3 py-2 text-sm ${
          invalidAge ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"
        }`}>
          {invalidAge
            ? `อายุ ${group?.age ?? "-"} ปี ไม่ตรงกับรุ่นของ ${cat?.name} (ขั้นต่ำ ${cat?.minAge} ปี)`
            : `อายุ ${group?.age} ปี → รุ่น ${group?.label}`}
        </p>

        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-lg px-4 py-2 text-sm font-semibold text-cmu-700 hover:bg-cmu-50">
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
    <span className="mb-1 block text-xs font-semibold text-cmu-900/70">{label}</span>
    {children}
  </label>
);
const I = (p) => <input {...p} className="w-full rounded-lg border border-cmu-100 px-3 py-2 text-sm outline-none focus:border-cmu-500" />;
const S = (p) => <select {...p} className="w-full rounded-lg border border-cmu-100 bg-white px-3 py-2 text-sm outline-none focus:border-cmu-500" />;
