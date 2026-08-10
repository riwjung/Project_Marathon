import Link from "next/link";
import Countdown from "@/components/Countdown";
import WeatherCard from "@/components/WeatherCard";
import Reveal from "@/components/Reveal";
import { CATEGORIES } from "@/lib/categories";

const HIGHLIGHTS = [
  {
    icon: "🏔️",
    title: "เส้นทางสวยที่สุดในเชียงใหม่",
    text: "วิ่งผ่านอ่างแก้ว เชิงดอยสุเทพ และถนนสายต้นไม้ในรั้วมหาวิทยาลัย",
  },
  {
    icon: "🌡️",
    title: "อากาศดีที่สุดของปี",
    text: "ธันวาคมเชียงใหม่เย็นสบาย 15-22°C เหมาะกับการทำ Personal Best",
  },
  {
    icon: "🏅",
    title: "เหรียญและเสื้อดีไซน์พิเศษ",
    text: "ออกแบบโดยนักศึกษาคณะวิจิตรศิลป์ ผลิตจำนวนจำกัดเฉพาะปีนี้",
  },
];

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative -mt-16 overflow-hidden bg-gradient-to-br from-cmu-700 via-cmu-600 to-cmu-900 pt-28 pb-20 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-cmu-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-semibold tracking-wide backdrop-blur">
            13 ธันวาคม 2569 · มหาวิทยาลัยเชียงใหม่
          </span>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
            วิ่งสู่ดอย
            <span className="block text-gold-400">CMU MARATHON 2026</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            ออกวิ่งบนเส้นทางเชิงดอยสุเทพ ท่ามกลางอากาศหนาวของเชียงใหม่
            พร้อมนักวิ่งกว่า 8,000 คนจากทั่วประเทศ
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              className="rounded-full bg-gold-400 px-8 py-3.5 font-bold text-cmu-900 shadow-xl shadow-gold-500/30 transition hover:scale-105 hover:bg-gold-500"
            >
              สมัครวิ่งเลย →
            </Link>
            <Link
              href="/course"
              className="rounded-full border border-white/30 px-8 py-3.5 font-semibold backdrop-blur transition hover:bg-white/10"
            >
              ดูเส้นทางวิ่ง
            </Link>
          </div>

          <div className="mt-12">
            <p className="mb-3 text-sm text-white/60">นับถอยหลังสู่วันแข่งขัน</p>
            <Countdown />
          </div>
        </div>
      </section>

      {/* ---------- ทำไมต้องมาวิ่ง ---------- */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-extrabold text-cmu-900">
            ทำไมนักวิ่งถึงไม่ควรพลาด
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {HIGHLIGHTS.map((h) => (
              <div
                key={h.title}
                className="rounded-2xl border border-cmu-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cmu-100"
              >
                <span className="text-3xl">{h.icon}</span>
                <h3 className="mt-3 text-lg font-bold text-cmu-900">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cmu-900/65">{h.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ---------- ประเภทการแข่งขัน ---------- */}
      <Reveal>
        <section className="bg-cmu-50/60 py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-3xl font-extrabold text-cmu-900">ประเภทการแข่งขัน</h2>
              <Link href="/categories" className="text-sm font-semibold text-cmu-600 hover:underline">
                ดูรายละเอียดรุ่นอายุทั้งหมด →
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CATEGORIES.map((c) => (
                <div
                  key={c.code}
                  className="group flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-cmu-100 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <p className="text-3xl font-black text-cmu-600 group-hover:text-gold-500">
                    {c.distance}
                  </p>
                  <p className="mt-1 font-bold text-cmu-900">{c.name}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-cmu-900/65">
                    <li>ปล่อยตัว {c.startTime} น.</li>
                    <li>Cut-off {c.cutoff}</li>
                    <li>อายุขั้นต่ำ {c.minAge} ปี</li>
                  </ul>
                  <p className="mt-4 text-2xl font-extrabold text-cmu-900">
                    {c.price.onsite.toLocaleString()}
                    <span className="text-sm font-normal text-cmu-900/50"> บาท</span>
                  </p>
                  <Link
                    href={`/register?category=${c.code}`}
                    className="mt-4 rounded-lg bg-cmu-600 py-2.5 text-center text-sm font-bold text-white transition hover:bg-cmu-700"
                  >
                    เลือกรุ่นนี้
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ---------- ข้อมูลสำคัญสำหรับนักวิ่ง ---------- */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-extrabold text-cmu-900">ข้อมูลสำคัญสำหรับนักวิ่ง</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 grid gap-4 sm:grid-cols-2">
              {[
                ["📍 จุดปล่อยตัว", "ลานสังคีต หน้าอ่างแก้ว มหาวิทยาลัยเชียงใหม่"],
                ["🎽 รับ BIB และเสื้อ", "11-12 ธ.ค. 2569 เวลา 09:00-19:00 น. ณ หอประชุม มช."],
                ["💧 จุดบริการน้ำ", "ทุก 2.5 กม. พร้อมเกลือแร่ทุก 5 กม."],
                ["🚑 หน่วยแพทย์", "5 จุดตลอดเส้นทาง + รถพยาบาลประจำการ"],
                ["🅿️ ที่จอดรถ", "อาคารจอดรถ มช. รองรับ 1,200 คัน ฟรี"],
                ["🏆 ถ้วยรางวัล", "Overall 1-5 และรางวัลตามรุ่นอายุทุกรุ่น"],
              ].map(([title, text]) => (
                <div key={title} className="rounded-xl border border-cmu-100 p-5">
                  <p className="font-bold text-cmu-900">{title}</p>
                  <p className="mt-1 text-sm text-cmu-900/65">{text}</p>
                </div>
              ))}
            </div>
            <WeatherCard />
          </div>
        </section>
      </Reveal>

      {/* ---------- CTA ---------- */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 pb-8">
          <div className="rounded-3xl bg-gradient-to-r from-cmu-700 to-cmu-500 px-8 py-12 text-center text-white">
            <h2 className="text-3xl font-extrabold">พร้อมออกสตาร์ทแล้วหรือยัง?</h2>
            <p className="mx-auto mt-3 max-w-lg text-white/80">
              ค่าสมัครช่วง Early Bird เหลือถึง 30 กันยายน 2569 เท่านั้น
              สมัครวันนี้รับ Virtual BIB ทันทีหลังลงทะเบียน
            </p>
            <Link
              href="/register"
              className="mt-7 inline-block rounded-full bg-gold-400 px-10 py-3.5 font-bold text-cmu-900 transition hover:scale-105"
            >
              ลงทะเบียนวิ่ง
            </Link>
          </div>
        </section>
      </Reveal>
    </>
  );
}
