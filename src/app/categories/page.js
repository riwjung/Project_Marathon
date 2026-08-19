import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/lib/categories";
import { CATEGORY_BG, CATEGORY_THEME } from "@/lib/categoryTheme";
import SoftBackdrop from "@/components/SoftBackdrop";
import Reveal from "@/components/Reveal";

export const metadata = { title: "ประเภทการแข่งขัน | CMU Marathon 2026" };

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <SoftBackdrop />
      <Reveal>
        <h1 className="text-3xl font-extrabold text-cmu-900">
          ประเภทการแข่งขันและรุ่นอายุ
        </h1>
        <p className="mt-2 text-cmu-900/60">
          อายุที่ใช้แบ่งรุ่นคำนวณ ณ วันแข่งขัน 13 ธันวาคม 2569
          ตามมาตรฐานงานวิ่งสากล
        </p>
      </Reveal>

      <div className="mt-10 space-y-8">
        {CATEGORIES.map((c, i) => (
          <Reveal key={c.code} delay={i * 80}>
            <section
              className={`group relative overflow-hidden rounded-2xl border p-6 transition duration-300 hover:shadow-xl hover:shadow-cmu-100 ${
                CATEGORY_THEME[c.code].borderStatic
              }`}
            >
              {/* สีพื้นหลังประจำประเภท แสดงตลอดเวลา ไม่ต้องรอ hover */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 ${
                  CATEGORY_THEME[c.code].tint
                }`}
              />
              {/* สัญลักษณ์ประจำระยะทาง ชุดเดียวกับหน้าแรก
                การ์ดหน้านี้กว้างและเตี้ย (ราว 5:1) แต่ภาพเป็นแนวตั้ง 3:4
                ถ้ากาง object-cover เต็มการ์ดจะครอปเหลือแถบบางจนดูไม่ออกว่าเป็นอะไร
                จึงจำกัดภาพไว้ในพาเนลชิดขวา แล้วเลื่อนกรอบครอปลงมารับตัวสัญลักษณ์
                ส่วน mask ทำให้ขอบซ้ายของพาเนลไล่จางแทนที่จะตัดเป็นเส้นตรง */}
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-1/5 max-w-[200px] [-webkit-mask-image:linear-gradient(to_right,transparent,black_30%)] [mask-image:linear-gradient(to_right,transparent,black_30%)]"
                aria-hidden="true"
              >
                <Image
                  src={CATEGORY_BG[c.code]}
                  alt=""
                  fill
                  sizes="360px"
                  className="select-none object-cover object-[50%_58%] opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
                {/* ฝ้าขาววางไว้ในพาเนลนี้ ไม่ใช่คลุมทั้งการ์ด
                  เพราะถ้าคลุมทั้งใบจะไปลบสีพื้นหลังประจำประเภทออกไปด้วย
                  หน้าที่ของมันคือกันข้อความค่าสมัครจมไปกับภาพเท่านั้น */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/75 to-white/40 transition-opacity duration-300 group-hover:opacity-0" />
              </div>

              <div className="relative flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-extrabold text-cmu-700">
                    {c.name} <span className="text-gold-700">{c.distance}</span>
                  </h2>
                  <p className="mt-1 text-sm text-cmu-700/75">
                    ปล่อยตัว {c.startTime} น. · Cut-off {c.cutoff} · อายุขั้นต่ำ{" "}
                    {c.minAge} ปี
                  </p>
                </div>
                <Link
                  href={`/register?category=${c.code}`}
                  className="rounded-full bg-cmu-600 px-5 py-2 text-sm font-bold text-white hover:bg-cmu-700"
                >
                  สมัครรุ่นนี้
                </Link>
              </div>

              <div className="relative mt-5 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">
                    รุ่นอายุ
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {c.ageGroups.map((g) => (
                      <li
                        key={g.code}
                        className={`rounded-full px-3 py-1 text-sm font-medium text-cmu-800 ${
                          CATEGORY_THEME[c.code].chipStatic
                        }`}
                      >
                        {g.label}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-cmu-700/60">
                    แบ่งชาย/หญิงในทุกรุ่น
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">
                    ค่าสมัคร
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-cmu-700/80">
                    <li>
                      Onsite —{" "}
                      <strong className="text-cmu-700">
                        {c.price.onsite.toLocaleString()} บาท
                      </strong>
                    </li>
                    <li>
                      Virtual Run —{" "}
                      <strong className="text-cmu-700">
                        {c.price.virtual.toLocaleString()} บาท
                      </strong>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
