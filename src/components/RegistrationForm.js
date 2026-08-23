"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import VirtualBib from "./VirtualBib";
import {
  CATEGORIES,
  SHIRT_SIZES,
  RACE_TYPES,
  getCategory,
  ageOnRaceDay,
  resolveAgeGroup,
} from "@/lib/categories";
import { validateRegistration } from "@/lib/validation";

const NATIONALITIES = [
  "ไทย",
  "ลาว",
  "เมียนมา",
  "กัมพูชา",
  "จีน",
  "ญี่ปุ่น",
  "เกาหลีใต้",
  "สหรัฐอเมริกา",
  "สหราชอาณาจักร",
  "อื่นๆ",
];
const BLOOD = ["A", "B", "AB", "O", "ไม่ทราบ"];
const STEPS = [
  "เลือกการแข่งขัน",
  "ข้อมูลนักวิ่ง",
  "เสื้อและรูปภาพ",
  "ตรวจสอบ",
  "ชำระเงิน",
];

/** หน่วงเวลาให้เห็นสถานะ "กำลังตรวจสอบ" ก่อนแจ้งผล
    ถ้าเปลี่ยนสถานะทันทีผู้ใช้จะไม่ทันเห็นว่าระบบทำอะไร */
const VERIFY_MS = 1600;

const EMPTY = {
  category: "",
  raceType: "onsite",
  firstName: "",
  lastName: "",
  gender: "",
  birthDate: "",
  nationality: "ไทย",
  email: "",
  phone: "",
  bloodType: "ไม่ทราบ",
  emergencyName: "",
  emergencyPhone: "",
  shirtSize: "",
  photo: null,
  acceptTerms: false,
};

export default function RegistrationForm() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    ...EMPTY,
    category: searchParams.get("category") || "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [serverError, setServerError] = useState("");
  // สถานะการชำระเงินจำลอง — "idle" ยังไม่กด, "verifying" กำลังตรวจ, "paid" ตรวจผ่านแล้ว
  const [payState, setPayState] = useState("idle");
  // ผู้ใช้เลือก "อื่นๆ" ในช่องสัญชาติหรือยัง
  // ต้องเก็บแยกจาก form.nationality เพราะค่าที่พิมพ์เองจะไม่ตรงกับ option ไหนเลย
  // ถ้าเอา form.nationality ไปเป็น value ของ select ตรง ๆ select จะไม่มีตัวเลือกที่ตรง
  // แล้วเด้งกลับไปเลือกตัวแรกในรายการเอง
  const [otherNationality, setOtherNationality] = useState(false);

  const category = getCategory(form.category);
  const age = ageOnRaceDay(form.birthDate);
  const ageGroup = useMemo(
    () => resolveAgeGroup(form.category, form.birthDate),
    [form.category, form.birthDate],
  );
  const ageBlocked = category && age !== null && age < category.minAge;

  const set = (key) => (e) => {
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((x) => ({ ...x, [key]: undefined }));
  };

  const onPhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setErrors((x) => ({ ...x, photo: "ไฟล์ต้องมีขนาดไม่เกิน 2 MB" }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, photo: reader.result }));
    reader.readAsDataURL(file);
  };

  /** ตรวจเฉพาะฟิลด์ของ step ปัจจุบันก่อนไปต่อ */
  const stepFields = [
    ["category", "raceType"],
    [
      "firstName",
      "lastName",
      "gender",
      "birthDate",
      "nationality",
      "email",
      "phone",
      "emergencyName",
      "emergencyPhone",
    ],
    ["shirtSize"],
    ["acceptTerms"],
    [], // ขั้นชำระเงินไม่มีฟิลด์ให้กรอก จึงไม่มีอะไรต้องตรวจก่อนไปต่อ
  ];

  const next = () => {
    const { errors: all } = validateRegistration(form);
    const mine = {};
    for (const f of stepFields[step]) if (all[f]) mine[f] = all[f];
    if (Object.keys(mine).length) {
      setErrors(mine);
      return;
    }
    setErrors({});
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const back = () => {
    setErrors({});
    setPayState("idle"); // ย้อนกลับไปแก้ข้อมูลแล้ว ต้องยืนยันการชำระเงินใหม่
    setStep((s) => Math.max(s - 1, 0));
  };

  /**
   * จำลองการตรวจสอบการชำระเงิน
   *
   * เป็นการจำลองล้วน ๆ ผ่านทุกกรณีเสมอ ไม่มีการติดต่อธนาคารและไม่มีการตัดเงินจริง
   * โครงงานนี้ไม่มีระบบชำระเงินจริงตามที่ระบุไว้ในขอบเขต ขั้นตอนนี้จึงมีไว้เพื่อ
   * แสดงว่าเส้นทางของผู้ใช้ครบวงจรตั้งแต่เลือกประเภทจนถึงได้ Virtual BIB
   *
   * เมื่อตรวจ "ผ่าน" แล้วจึงค่อยส่งข้อมูลไปบันทึกจริงที่ API
   * เรียงลำดับแบบนี้เพื่อไม่ให้มีผู้สมัครค้างอยู่ในไฟล์ทั้งที่ยังไม่ได้จ่าย
   */
  const confirmPayment = () => {
    setPayState("verifying");
    setTimeout(async () => {
      setPayState("paid");
      const ok = await submit();
      // บันทึกไม่ผ่าน เช่น อีเมลซ้ำ ต้องปลดปุ่มให้กดแก้แล้วลองใหม่ได้
      if (!ok) setPayState("idle");
    }, VERIFY_MS);
  };

  const submit = async () => {
    const { valid, errors: all } = validateRegistration(form);
    if (!valid) {
      setErrors(all);
      return false;
    }
    setSubmitting(true);
    setServerError("");
    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // แนบสถานะการชำระเงินไปด้วย ฟังก์ชันนี้ถูกเรียกหลังการชำระเงินจำลองผ่านแล้วเท่านั้น
        body: JSON.stringify({ ...form, paymentStatus: "paid" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors || {});
        setServerError(data.message || "สมัครไม่สำเร็จ");
        return false;
      }
      setResult({ ...data, startTime: category.startTime });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return true;
    } catch {
      setServerError("เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ กรุณาลองใหม่");
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  // ---------- หน้าผลลัพธ์: Virtual BIB ----------
  if (result) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <h1 className="mt-3 text-3xl font-extrabold text-cmu-900">
          ลงทะเบียนสำเร็จ!
        </h1>
        <p className="mt-2 text-cmu-900/65">
          หมายเลข BIB ของคุณคือ{" "}
          <strong className="text-cmu-600">{result.bib}</strong> —
          บันทึกภาพนี้ไว้แสดงในวันรับเสื้อ
        </p>

        <div className="mt-8">
          <VirtualBib runner={result} />
        </div>

        {/* ปุ่มบันทึกเป็น PDF อยู่ใน VirtualBib แล้ว ไม่ต้องมีซ้ำตรงนี้ */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href={`/bib?q=${result.bib}`}
            className="rounded-full bg-cmu-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-cmu-700"
          >
            ตรวจสอบข้อมูลการสมัคร
          </Link>
        </div>
      </div>
    );
  }

  // ---------- ฟอร์ม ----------
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-cmu-900">ลงทะเบียนวิ่ง</h1>
      <p className="mt-1 text-cmu-900/60">
        CMU Marathon 2026 · 13 ธันวาคม 2569
      </p>

      {/* progress */}
      <ol className="mt-8 flex gap-2">
        {STEPS.map((s, i) => (
          <li key={s} className="flex-1">
            <div
              className={`h-1.5 rounded-full transition ${
                i <= step ? "bg-cmu-600" : "bg-cmu-100"
              }`}
            />
            <p
              className={`mt-2 text-[11px] font-medium sm:text-xs ${
                i <= step ? "text-cmu-700" : "text-cmu-900/35"
              }`}
            >
              {i + 1}. {s}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-2xl border border-cmu-100 bg-white p-6 shadow-sm">
        {/* ===== STEP 1 ===== */}
        {step === 0 && (
          <div className="space-y-6">
            <Field label="ประเภทการแข่งขัน" error={errors.category} required>
              <div className="grid gap-3 sm:grid-cols-2">
                {CATEGORIES.map((c) => (
                  <label
                    key={c.code}
                    className={`cursor-pointer rounded-xl border-2 p-4 transition ${
                      form.category === c.code
                        ? "border-cmu-600 bg-cmu-50"
                        : "border-cmu-100 hover:border-cmu-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="category"
                      className="sr-only"
                      checked={form.category === c.code}
                      onChange={() => {
                        setForm((f) => ({ ...f, category: c.code }));
                        setErrors((x) => ({ ...x, category: undefined }));
                      }}
                    />
                    <p className="text-xl font-extrabold text-cmu-600">
                      {c.distance}
                    </p>
                    <p className="font-semibold text-cmu-900">{c.name}</p>
                    <p className="mt-1 text-xs text-cmu-900/55">
                      อายุขั้นต่ำ {c.minAge} ปี · ปล่อยตัว {c.startTime} น.
                    </p>
                  </label>
                ))}
              </div>
            </Field>

            <Field label="รูปแบบการวิ่ง" error={errors.raceType} required>
              <div className="grid gap-3 sm:grid-cols-2">
                {RACE_TYPES.map((t) => (
                  <label
                    key={t.code}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border-2 p-4 transition ${
                      form.raceType === t.code
                        ? "border-cmu-600 bg-cmu-50"
                        : "border-cmu-100 hover:border-cmu-300"
                    }`}
                  >
                    <span>
                      <input
                        type="radio"
                        name="raceType"
                        className="sr-only"
                        checked={form.raceType === t.code}
                        onChange={() =>
                          setForm((f) => ({ ...f, raceType: t.code }))
                        }
                      />
                      <span className="block font-semibold text-cmu-900">
                        {t.label}
                      </span>
                    </span>
                    {category && (
                      <span className="font-bold text-cmu-600">
                        {category.price[t.code].toLocaleString()} ฿
                      </span>
                    )}
                  </label>
                ))}
              </div>
            </Field>
          </div>
        )}

        {/* ===== STEP 2 ===== */}
        {step === 1 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="ชื่อ" error={errors.firstName} required>
              <Input value={form.firstName} onChange={set("firstName")} />
            </Field>
            <Field label="นามสกุล" error={errors.lastName} required>
              <Input value={form.lastName} onChange={set("lastName")} />
            </Field>

            <Field label="เพศ" error={errors.gender} required>
              <Select value={form.gender} onChange={set("gender")}>
                <option value="">— เลือก —</option>
                <option value="male">ชาย</option>
                <option value="female">หญิง</option>
              </Select>
            </Field>
            <Field label="สัญชาติ" error={errors.nationality} required>
              <Select
                value={otherNationality ? "อื่นๆ" : form.nationality}
                onChange={(e) => {
                  const value = e.target.value;
                  const isOther = value === "อื่นๆ";
                  setOtherNationality(isOther);
                  // เลือกอื่นๆ แล้วล้างค่าเดิมทิ้ง ไม่ส่งคำว่า "อื่นๆ" ไปเป็นสัญชาติ
                  // และบังคับให้ผู้ใช้พิมพ์จริง เพราะ validation ไม่ยอมให้เว้นว่าง
                  setForm((f) => ({ ...f, nationality: isOther ? "" : value }));
                  setErrors((x) => ({ ...x, nationality: undefined }));
                }}
              >
                {NATIONALITIES.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </Select>

              {/* ห่อด้วย div เพื่อเว้นระยะ เพราะ Input กำหนด className ตายตัวไว้ข้างใน
                  ส่งเข้าไปทาง props จะถูกเขียนทับ */}
              {otherNationality && (
                <div className="mt-2">
                  <Input
                    value={form.nationality}
                    onChange={set("nationality")}
                    placeholder="ระบุสัญชาติ เช่น เนปาล"
                    aria-label="ระบุสัญชาติ"
                    autoFocus
                  />
                </div>
              )}
            </Field>

            <div className="sm:col-span-2">
              <Field label="วันเกิด" error={errors.birthDate} required>
                <Input
                  type="date"
                  value={form.birthDate}
                  onChange={set("birthDate")}
                />
              </Field>

              {/* feedback การตรวจอายุแบบทันที */}
              {age !== null && category && (
                <div
                  className={`mt-2 rounded-lg px-3 py-2 text-sm ${
                    ageBlocked
                      ? "bg-red-50 text-red-700"
                      : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {ageBlocked ? (
                    <>
                      ⚠️ อายุ {age} ปี ณ วันแข่งขัน — {category.name}{" "}
                      กำหนดอายุขั้นต่ำ {category.minAge} ปี กรุณาเลือกประเภทอื่น
                    </>
                  ) : (
                    <>
                      ✓ อายุ {age} ปี ณ วันแข่งขัน — อยู่ในรุ่น{" "}
                      <strong>{ageGroup?.label}</strong>
                    </>
                  )}
                </div>
              )}
            </div>

            <Field label="อีเมล" error={errors.email} required>
              <Input
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="you@example.com"
              />
            </Field>
            <Field label="เบอร์โทรศัพท์" error={errors.phone} required>
              <Input
                value={form.phone}
                onChange={set("phone")}
                placeholder="0812345678"
                inputMode="numeric"
              />
            </Field>

            <Field label="กรุ๊ปเลือด">
              <Select value={form.bloodType} onChange={set("bloodType")}>
                {BLOOD.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </Select>
            </Field>
            <div />

            <Field
              label="ผู้ติดต่อกรณีฉุกเฉิน"
              error={errors.emergencyName}
              required
            >
              <Input
                value={form.emergencyName}
                onChange={set("emergencyName")}
              />
            </Field>
            <Field
              label="เบอร์ผู้ติดต่อฉุกเฉิน"
              error={errors.emergencyPhone}
              required
            >
              <Input
                value={form.emergencyPhone}
                onChange={set("emergencyPhone")}
                inputMode="numeric"
              />
            </Field>
          </div>
        )}

        {/* ===== STEP 3 ===== */}
        {step === 2 && (
          <div className="space-y-6">
            <Field label="ขนาดเสื้อนักวิ่ง" error={errors.shirtSize} required>
              <div className="flex flex-wrap gap-2">
                {SHIRT_SIZES.map((s) => (
                  <label
                    key={s.code}
                    title={s.label}
                    className={`cursor-pointer rounded-lg border-2 px-4 py-2.5 text-sm font-semibold transition ${
                      form.shirtSize === s.code
                        ? "border-cmu-600 bg-cmu-600 text-white"
                        : "border-cmu-100 text-cmu-900 hover:border-cmu-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="shirtSize"
                      className="sr-only"
                      checked={form.shirtSize === s.code}
                      onChange={() => {
                        setForm((f) => ({ ...f, shirtSize: s.code }));
                        setErrors((x) => ({ ...x, shirtSize: undefined }));
                      }}
                    />
                    {s.code}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-xs text-cmu-900/50">
                {SHIRT_SIZES.find((s) => s.code === form.shirtSize)?.label ||
                  "เลื่อนเมาส์เพื่อดูรอบอกแต่ละไซส์"}
              </p>
            </Field>

            <Field label="รูปภาพสำหรับ Virtual BIB" error={errors.photo}>
              <div className="flex items-center gap-4">
                {form.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={form.photo}
                    alt="ตัวอย่างรูป"
                    className="h-20 w-20 rounded-full object-cover ring-2 ring-cmu-100"
                  />
                ) : (
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-cmu-50 text-2xl">
                    📷
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={onPhoto}
                  className="text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-cmu-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
                />
              </div>
              <p className="mt-2 text-xs text-cmu-900/50">
                รองรับ JPG/PNG ขนาดไม่เกิน 2 MB
              </p>
            </Field>
          </div>
        )}

        {/* ===== STEP 4 ===== */}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-lg font-bold text-cmu-900">
              ตรวจสอบข้อมูลก่อนยืนยัน
            </h2>
            <dl className="grid gap-x-6 gap-y-3 rounded-xl bg-cmu-50/70 p-5 text-sm sm:grid-cols-2">
              <Row k="ชื่อ-นามสกุล" v={`${form.firstName} ${form.lastName}`} />
              <Row k="เพศ" v={form.gender === "male" ? "ชาย" : "หญิง"} />
              <Row k="วันเกิด" v={form.birthDate} />
              <Row k="อายุ ณ วันแข่ง" v={age !== null ? `${age} ปี` : "-"} />
              <Row k="สัญชาติ" v={form.nationality} />
              <Row k="อีเมล" v={form.email} />
              <Row k="เบอร์โทร" v={form.phone} />
              <Row
                k="ผู้ติดต่อฉุกเฉิน"
                v={`${form.emergencyName} (${form.emergencyPhone})`}
              />
              <Row
                k="ประเภท"
                v={category ? `${category.name} ${category.distance}` : "-"}
              />
              <Row k="รุ่นการแข่งขัน" v={ageGroup?.label || "-"} />
              <Row
                k="รูปแบบ"
                v={RACE_TYPES.find((t) => t.code === form.raceType)?.label}
              />
              <Row k="ขนาดเสื้อ" v={form.shirtSize} />
            </dl>

            <div className="flex items-center justify-between rounded-xl border-2 border-cmu-600 bg-white p-5">
              <span className="font-semibold text-cmu-900">ค่าสมัครรวม</span>
              <span className="text-2xl font-extrabold text-cmu-600">
                {category ? category.price[form.raceType].toLocaleString() : 0}{" "}
                บาท
              </span>
            </div>

            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={form.acceptTerms}
                onChange={set("acceptTerms")}
                className="mt-1 h-4 w-4 accent-cmu-600"
              />
              <span className="text-cmu-900/75">
                ข้าพเจ้ายอมรับกติกาการแข่งขัน
                และรับรองว่าข้อมูลข้างต้นเป็นความจริง
                รวมถึงมีสุขภาพแข็งแรงพร้อมเข้าร่วมการแข่งขัน
              </span>
            </label>
            {errors.acceptTerms && (
              <p className="text-sm text-red-600">{errors.acceptTerms}</p>
            )}
            {serverError && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {serverError}
              </p>
            )}
          </div>
        )}

        {/* ===== STEP 5 — ชำระเงิน (จำลอง) ===== */}
        {step === 4 && (
          <div className="space-y-5">
            <h2 className="text-lg font-bold text-cmu-900">ชำระค่าสมัคร</h2>

            {/* บอกให้ชัดตั้งแต่แรกว่าเป็นการจำลอง เพื่อไม่ให้มีใครสแกนจ่ายจริง */}
            <p className="rounded-xl border border-gold-400 bg-gold-400/10 px-4 py-3 text-sm text-cmu-900">
              <b>โหมดสาธิต</b> — ขั้นตอนนี้เป็นการจำลองเพื่อแสดงเส้นทางการใช้งาน
              ระบบไม่มีการตัดเงินจริงและไม่ได้เชื่อมต่อกับธนาคาร
              ไม่ต้องสแกนจ่ายจริง
            </p>

            <div className="grid gap-6 sm:grid-cols-[240px_minmax(0,1fr)] sm:items-start">
              <figure className="mx-auto w-full max-w-[240px]">
                <Image
                  src="/payment/promptpay-qr.jpg"
                  alt="ตัวอย่าง QR พร้อมเพย์สำหรับชำระค่าสมัคร (ภาพจำลอง)"
                  width={996}
                  height={1646}
                  className="w-full rounded-xl border border-cmu-100"
                />
                <figcaption className="mt-2 text-center text-xs text-cmu-900/50">
                  ภาพจำลอง ไม่ใช่ QR สำหรับชำระเงินจริง
                </figcaption>
              </figure>

              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl border-2 border-cmu-600 bg-white p-5">
                  <span className="font-semibold text-cmu-900">
                    ยอดที่ต้องชำระ
                  </span>
                  <span className="text-2xl font-extrabold text-cmu-600">
                    {category
                      ? category.price[form.raceType].toLocaleString()
                      : 0}{" "}
                    บาท
                  </span>
                </div>

                <ol className="list-decimal space-y-1.5 pl-5 text-sm text-cmu-900/75">
                  <li>เปิดแอปธนาคารแล้วสแกน QR ด้านซ้าย</li>
                  <li>ตรวจสอบว่ายอดเงินตรงกับค่าสมัครของประเภทที่เลือก</li>
                  <li>เมื่อโอนเสร็จแล้วกดปุ่มด้านล่างเพื่อให้ระบบตรวจสอบ</li>
                </ol>

                {payState === "verifying" && (
                  <p
                    aria-live="polite"
                    className="rounded-lg bg-cmu-50 px-4 py-3 text-sm font-semibold text-cmu-700"
                  >
                    กำลังตรวจสอบการชำระเงิน...
                  </p>
                )}
                {payState === "paid" && (
                  <p
                    aria-live="polite"
                    className="rounded-lg bg-green-50 px-4 py-3 text-sm font-semibold text-green-800"
                  >
                    ตรวจสอบการชำระเงินสำเร็จ กำลังออกหมายเลข BIB ให้คุณ
                  </p>
                )}
              </div>
            </div>

            {serverError && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {serverError}
              </p>
            )}
          </div>
        )}

        {/* ปุ่มควบคุม */}
        <div className="mt-8 flex items-center justify-between border-t border-cmu-50 pt-5">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-cmu-700 disabled:invisible hover:bg-cmu-50"
          >
            ← ย้อนกลับ
          </button>
          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={next}
              className="rounded-full bg-cmu-600 px-7 py-2.5 text-sm font-bold text-white transition hover:bg-cmu-700"
            >
              ถัดไป →
            </button>
          ) : (
            <button
              type="button"
              onClick={confirmPayment}
              disabled={payState !== "idle" || submitting}
              className="rounded-full bg-gold-400 px-7 py-2.5 text-sm font-bold text-cmu-900 transition hover:bg-gold-500 disabled:opacity-50"
            >
              {payState === "verifying"
                ? "กำลังตรวจสอบ..."
                : submitting
                  ? "กำลังบันทึก..."
                  : "ชำระเงินแล้ว ยืนยันการสมัคร"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- UI helpers ---------- */
function Field({ label, error, required, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-cmu-900">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className="w-full rounded-lg border border-cmu-100 px-3 py-2.5 text-sm outline-none transition focus:border-cmu-500 focus:ring-2 focus:ring-cmu-100"
    />
  );
}

function Select(props) {
  return (
    <select
      {...props}
      className="w-full rounded-lg border border-cmu-100 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-cmu-500 focus:ring-2 focus:ring-cmu-100"
    />
  );
}

function Row({ k, v }) {
  return (
    <div className="flex justify-between gap-3 sm:block">
      <dt className="text-cmu-900/50">{k}</dt>
      <dd className="font-semibold text-cmu-900">{v || "-"}</dd>
    </div>
  );
}
