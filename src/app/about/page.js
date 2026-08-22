import SoftBackdrop from "@/components/SoftBackdrop";
import Reveal from "@/components/Reveal";
export const metadata = { title: "เกี่ยวกับงาน | CMU Marathon 2026" };

export default function AboutPage() {
  return (
    <div className="relative isolate mx-auto max-w-3xl px-4 py-12 after:pointer-events-none after:absolute after:-bottom-24 after:left-1/2 after:z-[-8] after:h-[320px] after:w-screen after:-translate-x-1/2 after:bg-[linear-gradient(to_bottom,#fff_0%,rgba(255,255,255,0.78)_12%,rgba(255,255,255,0.18)_30%,rgba(255,255,255,0)_48%),url('/categories/cmu-clock.png')] after:bg-cover after:bg-[position:68%_5%] after:bg-no-repeat md:after:h-[400px]">
      <SoftBackdrop />
      <Reveal>
        <h1 className="text-3xl font-extrabold text-cmu-900">
          เกี่ยวกับ CMU Marathon 2026
        </h1>
      </Reveal>
      <Reveal delay={80}>
        <div className="mt-6 space-y-5 leading-relaxed text-cmu-900/75">
          <p>
            CMU Marathon คืองานวิ่งประจำปีของมหาวิทยาลัยเชียงใหม่
            จัดขึ้นเพื่อส่งเสริมสุขภาพของนักศึกษา บุคลากร และประชาชนทั่วไป
            พร้อมนำรายได้หลังหักค่าใช้จ่ายสมทบทุนกิจกรรมของมหาวิทยาลัย
          </p>
          <p>
            เส้นทางวิ่งพาดผ่านพื้นที่สวยที่สุดของมหาวิทยาลัย ทั้งอ่างแก้ว
            ถนนสายต้นไม้ และเส้นทางเชิงดอยสุเทพ
            ท่ามกลางอากาศเย็นสบายของเดือนธันวาคม
          </p>
        </div>
      </Reveal>

      <dl className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          ["วันจัดงาน", "อาทิตย์ที่ 13 ธันวาคม 2569"],
          ["สถานที่", "มหาวิทยาลัยเชียงใหม่ จ.เชียงใหม่"],
          ["จำนวนผู้เข้าร่วม", "8,000 คน (จำกัดจำนวน)"],
          ["ประเภท", "Fun Run 5K / Mini 10.5K / Half 21.1K / Full 42.195K"],
        ].map(([k, v], i) => (
          <Reveal key={k} delay={i * 70} className="h-full">
            <div className="h-full rounded-xl border border-cmu-100 bg-white/70 p-5">
              <dt className="text-xs font-semibold uppercase text-cmu-500">
                {k}
              </dt>
              <dd className="mt-1 font-semibold text-cmu-900">{v}</dd>
            </div>
          </Reveal>
        ))}
      </dl>

      <p className="mt-10 rounded-xl bg-cmu-50 p-4 text-sm text-cmu-900/60">
        หมายเหตุ: ข้อมูลบางส่วนเป็นข้อมูลสมมติเพื่อการศึกษา
        ทีมงานควรแทนที่ด้วยข้อมูลจริงจากเพจ CMU Marathon ก่อนส่งงาน
      </p>
    </div>
  );
}
