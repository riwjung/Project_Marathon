import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";

export const metadata = { title: "ประเภทการแข่งขัน | CMU Marathon 2026" };

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-cmu-900">ประเภทการแข่งขันและรุ่นอายุ</h1>
      <p className="mt-2 text-cmu-900/60">
        อายุที่ใช้แบ่งรุ่นคำนวณ ณ วันแข่งขัน 13 ธันวาคม 2569 ตามมาตรฐานงานวิ่งสากล
      </p>

      <div className="mt-10 space-y-8">
        {CATEGORIES.map((c) => (
          <section key={c.code} className="rounded-2xl border border-cmu-100 p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h2 className="text-2xl font-extrabold text-cmu-900">
                  {c.name} <span className="text-cmu-600">{c.distance}</span>
                </h2>
                <p className="mt-1 text-sm text-cmu-900/60">
                  ปล่อยตัว {c.startTime} น. · Cut-off {c.cutoff} · อายุขั้นต่ำ {c.minAge} ปี
                </p>
              </div>
              <Link
                href={`/register?category=${c.code}`}
                className="rounded-full bg-cmu-600 px-5 py-2 text-sm font-bold text-white hover:bg-cmu-700"
              >
                สมัครรุ่นนี้
              </Link>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase text-cmu-500">รุ่นอายุ</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {c.ageGroups.map((g) => (
                    <li key={g.code} className="rounded-full bg-cmu-50 px-3 py-1 text-sm text-cmu-900/75">
                      {g.label}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-cmu-900/50">แบ่งชาย/หญิงในทุกรุ่น</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-cmu-500">ค่าสมัคร</p>
                <ul className="mt-2 space-y-1 text-sm">
                  <li>Onsite — <strong>{c.price.onsite.toLocaleString()} บาท</strong></li>
                  <li>Virtual Run — <strong>{c.price.virtual.toLocaleString()} บาท</strong></li>
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
