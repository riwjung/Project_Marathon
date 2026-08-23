import Link from "next/link";
import Image from "next/image";
import Countdown from "@/components/Countdown";
import RunningConditionsCard from "@/components/RunningConditionsCard";
import Reveal from "@/components/Reveal";
import RewardCarousel from "@/components/RewardCarousel";
import InfoModalCard from "@/components/InfoModalCard";
import { CATEGORIES } from "@/lib/categories";
import { CATEGORY_BG, CATEGORY_THEME } from "@/lib/categoryTheme";

// ข้อมูลเตรียมตัวสำหรับนักวิ่ง แสดงย่อบนการ์ด ส่วนรายละเอียดอยู่ในหน้าต่างซ้อน
const RUNNER_INFO = [
  {
    label: "จุดปล่อยตัว และน้ำ",
    title: "ลานสังคีต",
    accent: "หน้าอ่างแก้ว",
    summary: "ปล่อยตัวหน้าอ่างแก้ว มีจุดบริการน้ำทุก 2.5 กม. ตลอดเส้นทาง",
    image: "/runner_info/start-area1.png",
    details: [
      {
        k: "จุดปล่อยตัวและเส้นชัย",
        v: "ลานสังคีต หน้าอ่างแก้ว มหาวิทยาลัยเชียงใหม่ เปิดพื้นที่ตั้งแต่เวลา 03:00 น.",
      },
      {
        k: "เวลาปล่อยตัวแต่ละประเภท",
        v: "Marathon 04:00 น. · Half Marathon 05:00 น. · Mini Marathon 06:00 น. · Fun Run 06:30 น.",
      },
      {
        k: "จุดบริการน้ำ",
        v: "ตั้งอยู่ทุก 2.5 กิโลเมตรตลอดเส้นทาง และมีเกลือแร่เพิ่มเติมทุก 5 กิโลเมตร",
      },
      {
        k: "จุดรับฝากของ",
        v: "บริเวณลานสังคีต เปิดตั้งแต่ 03:00 น. โปรดแสดงหมายเลข BIB ในการฝากและรับคืน",
      },
    ],
  },
  {
    label: "ความปลอดภัย",
    title: "หน่วยแพทย์",
    accent: "5 จุด",
    summary: "หน่วยแพทย์ 5 จุดตลอดเส้นทาง พร้อมรถพยาบาลประจำการตลอดการแข่งขัน",
    image: "/runner_info/safety1.png",
    details: [
      {
        k: "จุดปฐมพยาบาล",
        v: "กระจาย 5 จุดตลอดเส้นทาง เน้นบริเวณทางขึ้นเชิงดอยสุเทพซึ่งเป็นช่วงที่หนักที่สุด",
      },
      {
        k: "รถพยาบาล",
        v: "ประจำการที่จุดปล่อยตัวและเคลื่อนที่ตามเส้นทางตลอดเวลาการแข่งขัน",
      },
      {
        k: "ข้อมูลที่ควรกรอกให้ครบ",
        v: "กรุ๊ปเลือดและผู้ติดต่อกรณีฉุกเฉินจะถูกพิมพ์บน Virtual BIB เพื่อให้ทีมแพทย์ใช้ได้ทันที",
      },
      {
        k: "ก่อนลงแข่ง",
        v: "ผู้สมัครทุกคนรับรองว่ามีสุขภาพแข็งแรงพร้อมเข้าร่วม หากมีโรคประจำตัวควรปรึกษาแพทย์ก่อน",
      },
    ],
  },
  {
    label: "การเดินทาง",
    title: "ที่จอดรถ",
    accent: "ฟรี 1,200 คัน",
    summary: "อาคารจอดรถมหาวิทยาลัยเชียงใหม่ รองรับ 1,200 คัน ไม่มีค่าใช้จ่าย",
    image: "/runner_info/parking1.png",
    details: [
      {
        k: "อาคารจอดรถ",
        v: "อาคารจอดรถมหาวิทยาลัยเชียงใหม่ รองรับได้ 1,200 คัน ไม่เสียค่าใช้จ่าย เปิดตั้งแต่ 02:30 น.",
      },
      {
        k: "แนะนำให้มาก่อนเวลา",
        v: "ควรถึงพื้นที่ก่อนเวลาปล่อยตัวอย่างน้อย 1 ชั่วโมง เพราะถนนบางเส้นจะถูกปิดในวันแข่งขัน",
      },
      {
        k: "การปิดถนน",
        v: "เส้นทางภายในมหาวิทยาลัยและถนนเชิงดอยสุเทพปิดบางช่วงตั้งแต่ 03:30 น. จนจบการแข่งขัน",
      },
      {
        k: "ทางเลือกอื่น",
        v: "รถแดงและรถสาธารณะเข้าถึงประตูหน้ามหาวิทยาลัยได้ตามปกติ",
      },
    ],
  },
];

const HIGHLIGHTS = [
  {
    // icon: "🏔️",
    title: "เส้นทางสวยที่สุดในเชียงใหม่",
    text: "วิ่งผ่านอ่างแก้ว เชิงดอยสุเทพ และถนนสายต้นไม้ในรั้วมหาวิทยาลัย",
    image: "/cards/card-1-course.png",
  },
  {
    // icon: "🌡️",
    title: "อากาศดีที่สุดของปี",
    text: "ธันวาคมเชียงใหม่เย็นสบาย 15-22°C เหมาะกับการทำ Personal Best",
    image: "/cards/card-2-weather.png",
  },
  {
    // icon: "🏅",
    title: "เหรียญและเสื้อดีไซน์พิเศษ",
    text: "ออกแบบโดยนักศึกษาคณะวิจิตรศิลป์ ผลิตจำนวนจำกัดเฉพาะปีนี้",
    image: "/cards/card-3-medal.png",
  },
];

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative -mt-16 overflow-hidden bg-cmu-900 pt-24 pb-10 text-white">
        {/* วิดีโอพื้นหลัง — ต้อง muted ไม่งั้นเบราว์เซอร์บล็อก autoplay
            playsInline กัน iOS เปิดเป็นโหมดเต็มจอเอง
            poster แสดงทันทีระหว่างวิดีโอยังโหลดไม่เสร็จ จอจะได้ไม่ว่าง
            พื้นไล่สีบน section ยังอยู่ เป็นตัวสำรองถ้าวิดีโอโหลดไม่ได้ */}
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/hero/hero-poster.jpg"
          aria-hidden="true"
        >
          <source src="/hero/HeroVideo.mp4" type="video/mp4" />
        </video>
        {/* ฝ้าม่วงทับวิดีโอ ให้ตัวหนังสือขาวอ่านออกทุกเฟรม
            เข้มทางซ้ายเพราะข้อความทั้งหมดอยู่ฝั่งนั้น */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/45"
        />
        {/* เพิ่มความเข้มเฉพาะขอบบนและล่าง ให้แถบนำทางกับเนื้อหาท้าย hero อ่านออก
            โดยไม่ทำให้กลางภาพหม่นทั้งผืน */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/55"
        />

        <div className="relative mx-auto max-w-6xl px-4">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-semibold tracking-wide backdrop-blur">
            13 ธันวาคม 2569 · มหาวิทยาลัยเชียงใหม่
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
            วิ่งสู่ดอย
            <span className="block text-gold-400">CMU MARATHON 2026</span>
          </h1>
          <p className="mt-3 max-w-xl text-base text-white/85">
            ออกวิ่งบนเส้นทางเชิงดอยสุเทพ ท่ามกลางอากาศหนาวของเชียงใหม่
            พร้อมนักวิ่งกว่า 8,000 คนจากทั่วประเทศ
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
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

          {/* แถวล่างของ hero — นับถอยหลังชิดซ้าย ช่องทางติดตามชิดขวา */}
          <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-3 text-sm text-white/70">
                นับถอยหลังสู่วันแข่งขัน
              </p>
              <Countdown />
            </div>

            {/* ลิงก์ออกนอกเว็บ ใส่ rel="noreferrer" กันหน้าปลายทางเข้าถึง
                window.opener ของเรา */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/share/19eKfrSCAz/?mibextid=wwXIfr"
                target="_blank"
                rel="noreferrer"
                aria-label="เพจ Facebook ของ CMU Marathon (เปิดหน้าต่างใหม่)"
                title="Facebook"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur transition hover:scale-110 hover:border-white/50 hover:bg-white/20"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.9h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" />
                </svg>
              </a>
              <a
                href="https://www.cmu-marathon.com/?lang=th"
                target="_blank"
                rel="noreferrer"
                aria-label="เว็บไซต์ทางการ cmu-marathon.com (เปิดหน้าต่างใหม่)"
                title="เว็บไซต์ทางการ"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur transition hover:scale-110 hover:border-white/50 hover:bg-white/20"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c2.5 2.7 3.8 5.8 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.8-3.8-9S9.5 5.7 12 3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- ทำไมต้องมาวิ่ง ---------- */}
      <Reveal>
        <section className="bg-gradient-to-br from-cmu-50 via-white to-cmu-100/70">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2 className="text-2xl font-extrabold break-words text-cmu-900 sm:text-3xl">
              ทำไมนักวิ่งถึงไม่ควรพลาด
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {HIGHLIGHTS.map((h, i) => (
                <Reveal key={h.title} delay={i * 90} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-cmu-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cmu-100">
                    {/* ภาพประกอบ — alt ว่างเพราะเป็นของตกแต่ง ไม่ใช่เนื้อหา
                    ใช้ next/image เพื่อให้ย่อขนาดและแปลงเป็น WebP ให้อัตโนมัติ
                    (ไฟล์ต้นฉบับเป็น PNG ขนาดราว 1 MB) */}
                    <Image
                      src={h.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="pointer-events-none select-none object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* ฝ้าขาวไล่จากมุมบนซ้าย กันไม่ให้ข้อความจมไปกับภาพ */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0  from-white via-white/85 to-white/35"
                    />

                    <div className="relative">
                      <span className="text-3xl">{h.icon}</span>
                      <h3 className="mt-3 text-lg font-bold text-cmu-900">
                        {h.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-cmu-900/70">
                        {h.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ---------- ประเภทการแข่งขัน ---------- */}
      <Reveal>
        <section className="bg-cmu-50/60 py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-2xl font-extrabold break-words text-cmu-900 sm:text-3xl">
                ประเภทการแข่งขัน
              </h2>
              <Link
                href="/categories"
                className="text-sm font-semibold text-cmu-600 hover:underline"
              >
                ดูรายละเอียดรุ่นอายุทั้งหมด →
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CATEGORIES.map((c, i) => (
                <Reveal key={c.code} delay={i * 90} className="h-full">
                  <div
                    className={`group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-cmu-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                      CATEGORY_THEME[c.code].ring
                    }`}
                  >
                    {/* มือถือใช้สัดส่วนเดียวกับหน้า /categories: สีประจำประเภทเต็มใบ
                      และวางภาพไว้ในพาเนลด้านขวา เพื่อให้แต่ละภาพมีน้ำหนักใกล้กัน */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 sm:z-20 sm:opacity-0 sm:mix-blend-multiply sm:group-hover:opacity-100 ${
                        CATEGORY_THEME[c.code].tint
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[48%] [-webkit-mask-image:linear-gradient(to_right,transparent,black_22%)] [mask-image:linear-gradient(to_right,transparent,black_22%)] sm:inset-0 sm:z-0 sm:w-full sm:[-webkit-mask-image:none] sm:[mask-image:none]"
                    >
                      <Image
                        src={CATEGORY_BG[c.code]}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 48vw"
                        className="select-none object-cover object-right opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100 sm:object-center sm:opacity-70"
                      />
                      {/* มือถือใช้ฝ้าเฉพาะพาเนลภาพเหมือน /categories
                        ส่วนจอใหญ่กลับไปใช้ฝ้าขาวคลุมเต็มภาพตามดีไซน์เดิม */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/35 to-transparent transition-opacity duration-300 group-hover:opacity-0 sm:from-white sm:via-white/85 sm:opacity-100 sm:group-hover:opacity-0" />
                    </div>

                    {/* ต้องคง flex flex-col ไว้ที่ตัวห่อด้วย ไม่งั้นโครงเดิมของการ์ดจะขาด */}
                    <div className="relative z-30 flex flex-1 flex-col">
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
                        <span className="text-sm font-normal text-cmu-900/50">
                          {" "}
                          บาท
                        </span>
                      </p>
                      <Link
                        href={`/register?category=${c.code}`}
                        className="mt-4 rounded-lg bg-cmu-600 py-2.5 text-center text-sm font-bold text-white transition hover:bg-cmu-700"
                      >
                        เลือกรุ่นนี้
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ---------- ข้อมูลสำคัญสำหรับนักวิ่ง ---------- */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-extrabold break-words text-cmu-900 sm:text-3xl">
            ข้อมูลสำคัญสำหรับนักวิ่ง
          </h2>
          {/* bento — แถวบนเป็นการ์ดรางวัลกว้างสองช่อง และการ์ดสภาพเส้นทาง
              ที่รวมสภาพอากาศกับคุณภาพอากาศไว้ในใบเดียว */}
          <div className="mt-8 grid gap-5 lg:grid-cols-3 lg:items-stretch">
            <div className="h-full min-w-0 lg:col-span-2">
              <RewardCarousel />
            </div>
            <RunningConditionsCard />

            <div className="grid  gap-5 lg:col-span-3 lg:grid-cols-3">
              {RUNNER_INFO.map((info, i) => (
                <Reveal key={info.label} delay={i * 90} className="h-full">
                  <InfoModalCard {...info} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ---------- CTA ---------- */}
      <Reveal>
        <section className="relative isolate mx-auto max-w-6xl px-4 pb-8 after:pointer-events-none after:absolute after:-bottom-24 after:left-1/2 after:z-[-8] after:h-[320px] after:w-screen after:-translate-x-1/2 after:bg-[linear-gradient(to_bottom,#fff_0%,rgba(255,255,255,0.78)_12%,rgba(255,255,255,0.18)_30%,rgba(255,255,255,0)_48%),url('/categories/cmu-clock.png')] after:bg-cover after:bg-[position:68%_5%] after:bg-no-repeat md:after:h-[400px]">
          <div className="relative overflow-hidden rounded-3xl px-5 py-10 bg-cmu-900/70 text-center text-white sm:px-8 sm:py-12">
            {/* ฝ้าเข้มแบบเรียบ ไม่ใช่ไล่ระดับ เพราะข้อความอยู่กึ่งกลาง
                จึงต้องคุมความสว่างให้เท่ากันทั้งผืน ไม่งั้นบางคำจะจมภาพ */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-cmu-900/45"
            />

            <div className="relative">
              <h2 className="text-2xl font-extrabold break-words sm:text-3xl">
                พร้อมออกสตาร์ทแล้วหรือยัง?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-white/85">
                ค่าสมัครช่วง Early Bird เหลือถึง 30 กันยายน 2569 เท่านั้น
                สมัครวันนี้รับ Virtual BIB ทันทีหลังลงทะเบียน
              </p>
              <Link
                href="/register"
                className="mt-7 inline-block rounded-full bg-gold-400 px-10 py-3.5 font-bold text-cmu-900 shadow-xl shadow-cmu-900/30 transition hover:scale-105 hover:bg-gold-500"
              >
                ลงทะเบียนวิ่ง
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
