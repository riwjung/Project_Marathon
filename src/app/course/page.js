import { CATEGORIES } from "@/lib/categories";
import CourseMapSlider from "@/components/CourseMapSlider";
import SoftBackdrop from "@/components/SoftBackdrop";
import Reveal from "@/components/Reveal";

export const metadata = { title: "เส้นทางวิ่ง | CMU Marathon 2026" };

const CHECKPOINTS = [
  { km: "0.0", place: "ลานสังคีต (จุดปล่อยตัว)" },
  { km: "2.5", place: "อ่างแก้ว — จุดบริการน้ำ 1" },
  { km: "5.0", place: "คณะวิศวกรรมศาสตร์ — น้ำ + เกลือแร่" },
  { km: "10.5", place: "ประตูหน้า มช. — จุดกลับตัว Mini" },
  { km: "16.0", place: "ถนนเชิงดอยสุเทพ — จุดชมวิว" },
  { km: "21.1", place: "สวนสัตว์เชียงใหม่ — จุดกลับตัว Half" },
  { km: "32.0", place: "หอพักนักศึกษา — หน่วยแพทย์ 4" },
  { km: "42.195", place: "ลานสังคีต (เส้นชัย)" },
];

export default function CoursePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      {/* หน้านี้เน้นอ่านข้อมูลเหมือน /about /categories /admin
          ต้องมีผ้าขาวคลุมพื้นไล่สีม่วง ไม่งั้นการ์ดกับไทม์ไลน์ด้านล่างจะจมหายไปกับพื้น */}
      <SoftBackdrop />
      <Reveal>
        <h1 className="text-3xl font-extrabold text-cmu-900">เส้นทางวิ่ง</h1>
        <p className="mt-2 text-cmu-900/60">
          เส้นทางวัดระยะตามมาตรฐาน พร้อมจุดบริการน้ำทุก 2.5 กม. และหน่วยแพทย์ 5
          จุด
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-8">
          <CourseMapSlider />
          <p className="mt-3 text-xs text-cmu-900/45">
            แผนที่เส้นทางอ้างอิงจากงาน CMU Chiang Mai Marathon
            เส้นทางจริงอาจมีการเปลี่ยนแปลง โปรดตรวจสอบอีกครั้งก่อนวันแข่งขัน
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-4">
        {CATEGORIES.map((c, i) => (
          <Reveal key={c.code} delay={i * 70} className="h-full">
            <div className="h-full rounded-xl border border-cmu-100 bg-white p-4 text-center shadow-sm">
              <p className="text-xl font-extrabold text-cmu-600">
                {c.distance}
              </p>
              <p className="text-sm text-cmu-900/60">{c.name}</p>
              <p className="mt-2 text-xs text-cmu-900/50">Cut-off {c.cutoff}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-cmu-100 bg-white p-6 shadow-sm sm:p-7">
        <h2 className="text-xl font-bold text-cmu-900">จุดสำคัญตลอดเส้นทาง</h2>
        <ol className="mt-5 border-l-2 border-cmu-100 pl-6">
          {CHECKPOINTS.map((c, i) => (
            <li key={c.km} className="relative pb-6">
              <Reveal delay={i * 55}>
                <span className="absolute -left-[31px] top-1 grid h-4 w-4 place-items-center rounded-full bg-cmu-600 ring-4 ring-white" />
                <p className="font-mono text-sm font-bold text-cmu-600">
                  กม. {c.km}
                </p>
                <p className="text-cmu-900/75">{c.place}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
