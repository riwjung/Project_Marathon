"use client";

import Image from "next/image";

/**
 * Virtual BIB — แสดงข้อมูลครบตามโจทย์:
 * หมายเลขเบอร์วิ่ง / รูปภาพ / สัญชาติ / ชื่อนักวิ่ง / รุ่นการแข่งขัน
 *
 * ปุ่มบันทึกเป็น PDF อยู่นอกกรอบ id="virtual-bib" โดยตั้งใจ
 * เพราะกฎ @media print ใน globals.css จะซ่อนทุกอย่างที่ไม่ได้อยู่ในกรอบนั้น
 * ปุ่มจึงไม่ติดไปในไฟล์ PDF เอง
 */
export default function VirtualBib({ runner, showExport = true }) {
  if (!runner) return null;

  const facts = [
    { label: "ขนาดเสื้อ", value: runner.shirtSize || "-" },
    { label: "ปล่อยตัว", value: runner.startTime || "-" },
    { label: "กรุ๊ปเลือด", value: runner.bloodType || "-" },
  ];

  const thaiDate = (iso) =>
    iso
      ? new Date(iso).toLocaleDateString("th-TH", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "-";

  // รายละเอียดเต็มสำหรับไฟล์ PDF ที่ผู้สมัครเก็บไว้เป็นหลักฐาน
  // บนหน้าจอไม่แสดง เพราะบัตรควรอ่านเลข BIB ได้ในแวบเดียว ไม่ใช่ตารางข้อมูล
  const details = [
    ["ชื่อ - นามสกุล", `${runner.firstName} ${runner.lastName}`],
    ["เพศ", runner.gender === "female" ? "หญิง" : "ชาย"],
    ["วันเกิด", runner.birthDate || "-"],
    ["อายุ ณ วันแข่งขัน", runner.age != null ? `${runner.age} ปี` : "-"],
    ["สัญชาติ", runner.nationality || "-"],
    ["ประเภทการแข่งขัน", runner.categoryName || "-"],
    ["รุ่นการแข่งขัน", runner.ageGroupLabel || "-"],
    [
      "รูปแบบการวิ่ง",
      runner.raceType === "virtual"
        ? "Virtual Run"
        : "Onsite (วิ่งจริงที่ มช.)",
    ],
    ["ขนาดเสื้อ", runner.shirtSize || "-"],
    ["กรุ๊ปเลือด", runner.bloodType || "-"],
    ["อีเมล", runner.email || "-"],
    ["เบอร์โทรศัพท์", runner.phone || "-"],
    [
      "ผู้ติดต่อกรณีฉุกเฉิน",
      runner.emergencyName
        ? `${runner.emergencyName} (${runner.emergencyPhone || "-"})`
        : "-",
    ],
    [
      "ค่าสมัคร",
      runner.fee != null ? `${runner.fee.toLocaleString()} บาท` : "-",
    ],
    [
      "สถานะการชำระเงิน",
      runner.paymentStatus === "paid" ? "ชำระแล้ว" : "ยังไม่ชำระ",
    ],
    ["วันที่สมัคร", thaiDate(runner.createdAt)],
  ];

  return (
    <div className="mx-auto w-full max-w-md">
      <div
        id="virtual-bib"
        className="relative overflow-hidden rounded-2xl border-4 border-cmu-600 bg-white shadow-2xl"
      >
        <Image
          src="/images/FirstCard.png"
          alt=""
          aria-hidden="true"
          fill
          sizes="350px"
          className="pointer-events-none select-none object-cover object-center opacity-30"
        />

        <div className="relative">
          {/* แถบหัวบัตร */}
          <div className="flex items-center justify-between gap-3 bg-cmu-600 px-4 py-2 text-white">
            <span className="text-sm font-extrabold tracking-wide">
              CMU MARATHON 2026
            </span>
            <span className="shrink-0 rounded-full bg-gold-400 px-2.5 py-0.5 text-[11px] font-bold leading-5 text-cmu-900">
              {runner.raceType === "virtual" ? "VIRTUAL RUN" : "ONSITE"}
            </span>
          </div>

          {/* ประเภทและหมายเลข
            text-indent ชดเชยช่องไฟตัวสุดท้ายที่ tracking เพิ่มให้ท้ายบรรทัด
            ถ้าไม่ชดเชย ข้อความจะดูเยื้องไปทางซ้ายทั้งที่สั่ง text-center แล้ว */}
          <div className="px-6 pt-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cmu-500 [text-indent:0.3em]">
              {runner.categoryName}
            </p>
            <p className="mt-1.5 font-mono text-6xl font-black leading-none tracking-tight text-cmu-900 tabular-nums">
              {runner.bib}
            </p>
          </div>

          {/* รูป ชื่อ และข้อมูลประจำตัว
            items-start ไม่ใช่ items-center เพื่อให้บรรทัดชื่อเสมอกับขอบบนของรูป
            ถ้าใช้ items-center แล้วชื่อยาวขึ้นสองบรรทัด ทั้งกลุ่มจะขยับไม่เท่ากัน */}
          <div className="flex items-start gap-4 px-6 py-5">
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

            <div className="min-w-0 flex-1">
              <p className="break-words text-xl font-extrabold leading-tight text-cmu-900">
                {runner.firstName} {runner.lastName}
              </p>

              {/* ตารางสองคอลัมน์ ป้ายกำกับกว้างเท่ากันทุกบรรทัด
                ค่าจึงเรียงตรงกันเป็นแนวเดียว ต่างจากเดิมที่เขียนติดกันเป็นประโยค
                แล้วค่าของแต่ละบรรทัดเริ่มไม่ตรงกัน */}
              <dl className="mt-1.5 grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-2 gap-y-0.5 text-sm">
                <dt className="text-cmu-900/50">สัญชาติ</dt>
                <dd className="font-medium text-cmu-900/80">
                  {runner.nationality}
                </dd>
                <dt className="text-cmu-900/50">รุ่น</dt>
                <dd className="font-medium text-cmu-900/80">
                  {runner.ageGroupLabel}
                </dd>
              </dl>
            </div>
          </div>

          {/* แถวข้อมูลวันแข่ง — ความสูงเท่ากันทุกช่องด้วย grid rows
            ป้ายกำกับอยู่แถวบน ค่าอยู่แถวล่าง จึงเรียงตรงกันแม้ความยาวป้ายไม่เท่ากัน */}
          <div className="grid grid-cols-3 divide-x divide-cmu-100 border-t border-cmu-100 bg-cmu-50/40 text-center">
            {facts.map((f) => (
              <div key={f.label} className="px-2 py-3">
                <p className="text-[11px] leading-4 tracking-wide text-cmu-900/50">
                  {f.label}
                </p>
                <p className="mt-0.5 text-sm font-bold leading-5 text-cmu-900 tabular-nums">
                  {f.value}
                </p>
              </div>
            ))}
          </div>

          {/* โผล่เฉพาะตอนพิมพ์ อยู่ในกรอบ id="virtual-bib" จึงติดไปในไฟล์ PDF ด้วย
              บนหน้าจอซ่อนไว้ ไม่ให้บัตรรกจนหาเลข BIB ไม่เจอ */}
          <div className="hidden border-t border-cmu-100 px-6 py-4 print:block">
            <p className="text-[11px] font-bold uppercase tracking-wider text-cmu-500">
              รายละเอียดการสมัคร
            </p>
            <dl className="mt-2 grid grid-cols-[8.5rem_minmax(0,1fr)] gap-x-3 gap-y-1 text-[11px] leading-5">
              {details.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-cmu-900/50">{k}</dt>
                  <dd className="font-medium text-cmu-900 break-words">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 border-t border-cmu-100 pt-2 text-[10px] text-cmu-900/40">
              CMU Marathon 2026 · 13 ธันวาคม 2569 · มหาวิทยาลัยเชียงใหม่ —
              กรุณาแสดงบัตรนี้พร้อมบัตรประชาชนในวันรับอุปกรณ์
            </p>
          </div>
        </div>
      </div>

      {showExport && (
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-full bg-cmu-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-cmu-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cmu-500"
          >
            บันทึกบัตรเป็น PDF
          </button>
          <p className="mt-2 text-xs text-cmu-900/45">
            ในหน้าต่างที่เปิดขึ้น เลือกปลายทางเป็น &ldquo;บันทึกเป็น PDF&rdquo;
            ไฟล์จะมีเฉพาะบัตร BIB ไม่มีส่วนอื่นของหน้าเว็บ
          </p>
        </div>
      )}
    </div>
  );
}
