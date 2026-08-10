"use client";

/**
 * Virtual BIB — แสดงข้อมูลครบตามโจทย์:
 * หมายเลขเบอร์วิ่ง / รูปภาพ / สัญชาติ / ชื่อนักวิ่ง / รุ่นการแข่งขัน
 */
export default function VirtualBib({ runner }) {
  if (!runner) return null;

  return (
    <div
      id="virtual-bib"
      className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border-4 border-cmu-600 bg-white shadow-2xl"
    >
      <div className="flex items-center justify-between bg-cmu-600 px-4 py-2 text-white">
        <span className="text-sm font-extrabold tracking-wide">CMU MARATHON 2026</span>
        <span className="rounded-full bg-gold-400 px-2 py-0.5 text-[11px] font-bold text-cmu-900">
          {runner.raceType === "virtual" ? "VIRTUAL RUN" : "ONSITE"}
        </span>
      </div>

      <div className="px-6 pt-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cmu-500">
          {runner.categoryName}
        </p>
        <p className="mt-1 font-mono text-6xl font-black leading-none tracking-tight text-cmu-900">
          {runner.bib}
        </p>
      </div>

      <div className="flex items-center gap-4 px-6 py-5">
        {runner.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={runner.photo}
            alt={`รูปนักวิ่ง ${runner.firstName}`}
            className="h-20 w-20 shrink-0 rounded-full border-2 border-cmu-100 object-cover"
          />
        ) : (
          <div className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-cmu-50 text-2xl font-bold text-cmu-500">
            {runner.firstName?.[0] || "?"}
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate text-xl font-extrabold text-cmu-900">
            {runner.firstName} {runner.lastName}
          </p>
          <p className="text-sm text-cmu-900/60">สัญชาติ: {runner.nationality}</p>
          <p className="text-sm text-cmu-900/60">รุ่น: {runner.ageGroupLabel}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 divide-x divide-cmu-50 border-t border-cmu-50 text-center text-xs">
        <div className="px-2 py-3">
          <p className="text-cmu-900/50">ขนาดเสื้อ</p>
          <p className="font-bold text-cmu-900">{runner.shirtSize}</p>
        </div>
        <div className="px-2 py-3">
          <p className="text-cmu-900/50">ปล่อยตัว</p>
          <p className="font-bold text-cmu-900">{runner.startTime || "-"}</p>
        </div>
        <div className="px-2 py-3">
          <p className="text-cmu-900/50">กรุ๊ปเลือด</p>
          <p className="font-bold text-cmu-900">{runner.bloodType || "-"}</p>
        </div>
      </div>
    </div>
  );
}
