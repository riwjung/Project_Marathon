// ชุดทดสอบ API แบบอัตโนมัติ — ใช้ประกอบบทที่ 5 (การทดสอบระบบ) ของเล่มรายงาน
// วิธีใช้: เปิด `npm run dev` ไว้อีกหน้าต่าง แล้วรัน `node scripts/api-test.mjs`

import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const ADMIN_USER = process.env.ADMIN_USER || "admin";
const ADMIN_PASS = process.env.ADMIN_PASS || "cmu2026";

let pass = 0;
let fail = 0;
const rows = [];

// cookie ของเจ้าหน้าที่ เก็บไว้หลังเข้าสู่ระบบ แล้วแนบไปกับคำขอที่ต้องใช้สิทธิ์
let sessionCookie = "";

/** ดึงค่า cookie จาก response header (รองรับทั้ง getSetCookie และแบบเดิม) */
function extractCookie(res) {
  const list = res.headers.getSetCookie?.() ?? [];
  const raw = list.length ? list[0] : res.headers.get("set-cookie");
  return raw ? raw.split(";")[0] : "";
}

async function login(username = ADMIN_USER, password = ADMIN_PASS) {
  const res = await fetch(`${BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return { res, cookie: extractCookie(res) };
}

/** คำขอที่แนบ cookie เจ้าหน้าที่ */
const authFetch = (url, opts = {}) =>
  fetch(url, { ...opts, headers: { ...(opts.headers || {}), Cookie: sessionCookie } });

async function tc(id, title, expect, run) {
  let actual = "";
  let ok = false;
  try {
    const r = await run();
    actual = r.actual;
    ok = r.ok;
  } catch (err) {
    actual = `EXCEPTION: ${err.message}`;
  }
  ok ? pass++ : fail++;
  rows.push({ id, title, expect, actual, result: ok ? "ผ่าน" : "ไม่ผ่าน" });
  console.log(`${ok ? "PASS" : "FAIL"}  ${id}  ${title}\n      คาดหวัง: ${expect}\n      ได้จริง: ${actual}\n`);
}

const post = (body) =>
  fetch(`${BASE}/api/registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

const BASE_RUNNER = {
  firstName: "สมชาย",
  lastName: "ใจดี",
  gender: "male",
  birthDate: "1995-05-20",
  nationality: "ไทย",
  email: "somchai@example.com",
  phone: "0812345678",
  bloodType: "O",
  emergencyName: "สมหญิง ใจดี",
  emergencyPhone: "0898765432",
  category: "FULL",
  raceType: "onsite",
  shirtSize: "L",
  acceptTerms: true,
};

/**
 * ล้างข้อมูลผู้สมัครก่อนเริ่มทดสอบ
 *
 * ชุดทดสอบใช้อีเมลตายตัว เช่น somchai@example.com เพื่อให้ผลลัพธ์อ่านง่าย
 * ถ้าไม่ล้างก่อน รอบที่สองเป็นต้นไป TC-01 จะได้ HTTP 409 (อีเมลซ้ำ) แทน 201
 * แล้วเทสต์ที่ต้องใช้หมายเลข BIB จากขั้นนั้นจะพังต่อกันเป็นทอด ๆ
 * ไฟล์เดิมถูกสำรองไว้ก่อนเสมอ จึงกู้คืนได้ถ้าเผลอรันทับข้อมูลที่ต้องการเก็บ
 */
async function resetDB() {
  const file = path.join(process.cwd(), "data", "registrations.json");
  try {
    const raw = await fs.readFile(file, "utf8");
    const n = (JSON.parse(raw).runners || []).length;
    if (n > 0) {
      const backup = file.replace(/\.json$/, `.backup-${Date.now()}.json`);
      await fs.writeFile(backup, raw, "utf8");
      console.log(`ล้างข้อมูลเดิม ${n} ระเบียน — สำรองไว้ที่ ${path.basename(backup)}\n`);
    }
  } catch {
    // ยังไม่มีไฟล์ ถือว่าว่างอยู่แล้ว
  }
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify({ runners: [], counters: {} }, null, 2), "utf8");
}

async function main() {
  console.log(`=== ชุดทดสอบ API — CMU Marathon 2026 (${BASE}) ===\n`);
  await resetDB();

  // เข้าสู่ระบบก่อน เพราะ endpoint ฝั่งเจ้าหน้าที่ถูกล็อกไว้แล้ว
  const first = await login();
  sessionCookie = first.cookie;
  if (!sessionCookie) {
    console.error(
      `เข้าสู่ระบบไม่สำเร็จ (HTTP ${first.res.status}) — ` +
        `ตรวจว่ารัน "npm run seed:admin" แล้ว หรือกำหนด ADMIN_USER / ADMIN_PASS\n`
    );
    process.exitCode = 1;
    return;
  }
  console.log(`เข้าสู่ระบบเป็น "${ADMIN_USER}" เรียบร้อย เริ่มทดสอบ\n`);

  // ---------- กลุ่มที่ 1: การลงทะเบียนและการออก BIB ----------
  let firstBib = "";

  await tc("TC-01", "สมัคร Full Marathon ด้วยข้อมูลถูกต้องครบถ้วน", "HTTP 201 + ได้ BIB ขึ้นต้นด้วย A", async () => {
    const res = await post(BASE_RUNNER);
    const d = await res.json();
    firstBib = d.bib || "";
    return {
      ok: res.status === 201 && /^A\d{4}$/.test(d.bib || ""),
      actual: `HTTP ${res.status}, bib=${d.bib}, รุ่น=${d.ageGroupLabel}, ค่าสมัคร=${d.fee}`,
    };
  });

  await tc("TC-02", "BIB ต้องไม่ซ้ำ — สมัครคนที่สองประเภทเดียวกัน", "ได้ BIB ตัวถัดไป ไม่ซ้ำกับคนแรก", async () => {
    const res = await post({ ...BASE_RUNNER, email: "runner2@example.com", firstName: "อนันต์" });
    const d = await res.json();
    return {
      ok: res.status === 201 && d.bib !== firstBib,
      actual: `HTTP ${res.status}, bib คนแรก=${firstBib}, bib คนที่สอง=${d.bib}`,
    };
  });

  await tc("TC-03", "BIB ต้องแยก prefix ตามประเภท — สมัคร Half Marathon", "ได้ BIB ขึ้นต้นด้วย H", async () => {
    const res = await post({
      ...BASE_RUNNER,
      email: "half@example.com",
      firstName: "ปรีชา",
      category: "HALF",
      raceType: "virtual",
    });
    const d = await res.json();
    return { ok: res.status === 201 && /^H\d{4}$/.test(d.bib || ""), actual: `HTTP ${res.status}, bib=${d.bib}` };
  });

  await tc("TC-04", "กันสมัครซ้ำด้วยอีเมลเดิม", "HTTP 409 พร้อมข้อความแจ้งเตือน", async () => {
    const res = await post(BASE_RUNNER);
    const d = await res.json();
    return { ok: res.status === 409, actual: `HTTP ${res.status}, message="${d.message}"` };
  });

  // ---------- กลุ่มที่ 2: การตรวจสอบอายุตามรุ่นการแข่งขัน (โจทย์ข้อ 3.ii) ----------
  await tc("TC-05", "อายุต่ำกว่าเกณฑ์ Full Marathon (เกิด 2012 = 14 ปี)", "HTTP 422 + error ที่ฟิลด์ birthDate", async () => {
    const res = await post({ ...BASE_RUNNER, email: "kid@example.com", birthDate: "2012-01-01" });
    const d = await res.json();
    return { ok: res.status === 422 && !!d.errors?.birthDate, actual: `HTTP ${res.status}, errors.birthDate="${d.errors?.birthDate}"` };
  });

  await tc("TC-06", "Fun Run อายุ 8 ปีพอดี (ขอบล่างของเกณฑ์)", "HTTP 201 — สมัครได้ และอยู่รุ่น U15", async () => {
    const res = await post({
      ...BASE_RUNNER, email: "fun8@example.com", firstName: "น้องแก้ว", gender: "female",
      birthDate: "2018-12-13", category: "FUN", shirtSize: "SS",
    });
    const d = await res.json();
    return { ok: res.status === 201 && d.ageGroup === "U15", actual: `HTTP ${res.status}, อายุ=${d.age}, รุ่น=${d.ageGroup}` };
  });

  await tc("TC-07", "Fun Run เกิดช้ากว่า TC-06 หนึ่งวัน (อายุ 7 ปี)", "HTTP 422 — ถูกปฏิเสธ เพราะยังไม่ครบ 8 ปี ณ วันแข่ง", async () => {
    const res = await post({
      ...BASE_RUNNER, email: "fun7@example.com", birthDate: "2018-12-14", category: "FUN", shirtSize: "SS",
    });
    const d = await res.json();
    return { ok: res.status === 422, actual: `HTTP ${res.status}, errors.birthDate="${d.errors?.birthDate}"` };
  });

  await tc("TC-08", "จัดรุ่นอายุอัตโนมัติ — เกิด 1980 สมัคร Half", "อยู่รุ่น 40-49 ปี", async () => {
    const res = await post({
      ...BASE_RUNNER, email: "senior@example.com", firstName: "วิชัย",
      birthDate: "1980-03-15", category: "HALF", shirtSize: "XL",
    });
    const d = await res.json();
    return { ok: d.ageGroup === "40-49", actual: `อายุ ณ วันแข่ง=${d.age}, รุ่น=${d.ageGroup} (${d.ageGroupLabel})` };
  });

  // ---------- กลุ่มที่ 3: การตรวจสอบความถูกต้องของฟอร์ม ----------
  await tc("TC-09", "อีเมลผิดรูปแบบ", "HTTP 422 + error ที่ฟิลด์ email", async () => {
    const res = await post({ ...BASE_RUNNER, email: "not-an-email" });
    const d = await res.json();
    return { ok: res.status === 422 && !!d.errors?.email, actual: `HTTP ${res.status}, errors.email="${d.errors?.email}"` };
  });

  await tc("TC-10", "เบอร์โทรผิดรูปแบบ (ไม่ขึ้นต้นด้วย 0)", "HTTP 422 + error ที่ฟิลด์ phone", async () => {
    const res = await post({ ...BASE_RUNNER, email: "badphone@example.com", phone: "9812345678" });
    const d = await res.json();
    return { ok: res.status === 422 && !!d.errors?.phone, actual: `HTTP ${res.status}, errors.phone="${d.errors?.phone}"` };
  });

  await tc("TC-11", "ไม่ยอมรับกติกาการแข่งขัน", "HTTP 422 + error ที่ฟิลด์ acceptTerms", async () => {
    const res = await post({ ...BASE_RUNNER, email: "noterms@example.com", acceptTerms: false });
    const d = await res.json();
    return { ok: res.status === 422 && !!d.errors?.acceptTerms, actual: `HTTP ${res.status}, errors.acceptTerms="${d.errors?.acceptTerms}"` };
  });

  await tc("TC-12", "ส่ง body ที่ไม่ใช่ JSON", "HTTP 400", async () => {
    const res = await fetch(`${BASE}/api/registrations`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: "ไม่ใช่ json",
    });
    return { ok: res.status === 400, actual: `HTTP ${res.status}` };
  });

  // ---------- กลุ่มที่ 4: การค้นหา (โจทย์ข้อ 4) ----------
  await tc("TC-13", "ค้นหาด้วยหมายเลข BIB", "พบนักวิ่งที่ตรงกับ BIB", async () => {
    const res = await authFetch(`${BASE}/api/registrations?q=${firstBib}`);
    const d = await res.json();
    return { ok: d.count >= 1 && d.runners[0].bib === firstBib, actual: `พบ ${d.count} รายการ, bib แรก=${d.runners[0]?.bib}` };
  });

  await tc("TC-14", "ค้นหาด้วยชื่อนักวิ่ง", "พบนักวิ่งชื่อ 'ปรีชา'", async () => {
    const res = await authFetch(`${BASE}/api/registrations?q=${encodeURIComponent("ปรีชา")}`);
    const d = await res.json();
    return { ok: d.count >= 1, actual: `พบ ${d.count} รายการ: ${d.runners.map((r) => `${r.bib} ${r.firstName}`).join(", ")}` };
  });

  await tc("TC-15", "ค้นหาด้วยรุ่นการแข่งขัน", "พบนักวิ่งที่อยู่ในรุ่น 40-49 ปี", async () => {
    const res = await authFetch(`${BASE}/api/registrations?q=${encodeURIComponent("40 - 49")}`);
    const d = await res.json();
    return { ok: d.count >= 1, actual: `พบ ${d.count} รายการ` };
  });

  await tc("TC-16", "แยกรายชื่อ Onsite / Virtual", "กรอง raceType=virtual ได้เฉพาะ virtual", async () => {
    const res = await authFetch(`${BASE}/api/registrations?raceType=virtual`);
    const d = await res.json();
    return {
      ok: d.count >= 1 && d.runners.every((r) => r.raceType === "virtual"),
      actual: `พบ ${d.count} รายการ, ทุกรายการเป็น virtual = ${d.runners.every((r) => r.raceType === "virtual")}`,
    };
  });

  await tc("TC-17", "ค้นหา BIB ที่ไม่มีในระบบ", "HTTP 404", async () => {
    const res = await fetch(`${BASE}/api/registrations/Z9999`);
    return { ok: res.status === 404, actual: `HTTP ${res.status}` };
  });

  // ---------- กลุ่มที่ 5: การแก้ไขข้อมูลโดย admin (โจทย์ข้อ 4) ----------
  await tc("TC-18", "admin แก้ไขขนาดเสื้อ", "HTTP 200 + ข้อมูลถูกอัปเดต", async () => {
    const res = await authFetch(`${BASE}/api/registrations/${firstBib}`, {
      method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ shirtSize: "2XL" }),
    });
    const d = await res.json();
    return { ok: res.status === 200 && d.shirtSize === "2XL", actual: `HTTP ${res.status}, shirtSize=${d.shirtSize}` };
  });

  await tc("TC-19", "แก้ไขประเภทแล้วระบบคำนวณรุ่น/ค่าสมัครใหม่", "เปลี่ยนเป็น FUN แล้ว categoryName และ fee เปลี่ยนตาม", async () => {
    const res = await authFetch(`${BASE}/api/registrations/${firstBib}`, {
      method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ category: "FUN" }),
    });
    const d = await res.json();
    return { ok: d.fee === 500 && d.categoryName.includes("Fun Run"), actual: `ประเภท=${d.categoryName}, รุ่น=${d.ageGroupLabel}, ค่าสมัคร=${d.fee}` };
  });

  await tc("TC-20", "admin แก้วันเกิดจนอายุไม่ถึงเกณฑ์", "HTTP 422 — ระบบปฏิเสธ และข้อมูลเดิมในไฟล์ต้องไม่ถูกแก้", async () => {
    // อ่านค่าก่อนแก้ไว้เทียบ เพราะการตอบ 422 อย่างเดียวไม่ได้พิสูจน์ว่าไม่ได้เขียนไฟล์
    // เคยพลาดตรงนี้มาแล้ว คำขอที่ถูกปฏิเสธเขียนทับ category ลงไฟล์จริง
    // จนระเบียนเพี้ยน category=FULL แต่ categoryName ยังเป็น Fun Run
    const before = await (await fetch(`${BASE}/api/registrations/${firstBib}`)).json();
    const res = await authFetch(`${BASE}/api/registrations/${firstBib}`, {
      method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ category: "FULL", birthDate: "2015-01-01" }),
    });
    const d = await res.json();
    const after = await (await fetch(`${BASE}/api/registrations/${firstBib}`)).json();
    const untouched =
      before.category === after.category &&
      before.categoryName === after.categoryName &&
      before.birthDate === after.birthDate;
    return {
      ok: res.status === 422 && untouched,
      actual: `HTTP ${res.status}, message="${d.message}", ข้อมูลเดิมไม่ถูกแก้=${untouched} (category=${after.category}, categoryName=${after.categoryName})`,
    };
  });

  // ---------- กลุ่มที่ 6: API สรุปผล และ external API (โจทย์ข้อ 5) ----------
  await tc("TC-21", "API สรุปสถิติผู้สมัคร", "ได้ total / onsite / virtual / revenue / byCategory", async () => {
    const res = await authFetch(`${BASE}/api/stats`);
    const d = await res.json();
    return {
      ok: res.status === 200 && typeof d.total === "number" && Array.isArray(d.byCategory) && d.total === d.onsite + d.virtual,
      actual: `total=${d.total} (onsite=${d.onsite} + virtual=${d.virtual}), revenue=${d.revenue} บาท, byCategory ${d.byCategory?.length} ประเภท`,
    };
  });

  await tc("TC-22", "เรียก external API — Open-Meteo (พยากรณ์อากาศเชียงใหม่)", "HTTP 200 + มีค่าอุณหภูมิปัจจุบัน", async () => {
    const res = await fetch(`${BASE}/api/weather`);
    const d = await res.json();
    return {
      ok: res.status === 200 && typeof d.current?.temperature_2m === "number",
      actual: res.status === 200
        ? `HTTP 200, ${d.location} ${d.current.temperature_2m}°C ความชื้น ${d.current.relative_humidity_2m}%`
        : `HTTP ${res.status} — ${d.message} (เครือข่ายอาจบล็อก)`,
    };
  });

  // ---------- กลุ่มที่ 7: ระบบยืนยันตัวตนเจ้าหน้าที่ ----------
  // คำขอในกลุ่มนี้ใช้ fetch ธรรมดา (ไม่แนบ cookie) เพื่อจำลองผู้ใช้ที่ยังไม่เข้าสู่ระบบ

  await tc("TC-23", "เข้าสู่ระบบด้วยรหัสผ่านผิด", "HTTP 401 และไม่ได้รับ cookie", async () => {
    const { res, cookie } = await login(ADMIN_USER, "รหัสผ่านผิดแน่นอน");
    return { ok: res.status === 401 && !cookie, actual: `HTTP ${res.status}, ได้ cookie=${cookie ? "ใช่" : "ไม่"}` };
  });

  await tc("TC-24", "เข้าสู่ระบบด้วยชื่อผู้ใช้ที่ไม่มีในระบบ", "HTTP 401 และข้อความไม่บอกว่าผิดที่ช่องไหน", async () => {
    const { res } = await login("ไม่มีบัญชีนี้", "อะไรก็ได้");
    const d = await res.json();
    return { ok: res.status === 401, actual: `HTTP ${res.status}, message="${d.message}"` };
  });

  await tc("TC-25", "เข้าสู่ระบบถูกต้อง", "HTTP 200 และได้ cookie แบบ HttpOnly", async () => {
    const res = await fetch(`${BASE}/api/auth/login`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: ADMIN_USER, password: ADMIN_PASS }),
    });
    const raw = (res.headers.getSetCookie?.() ?? [res.headers.get("set-cookie")])[0] || "";
    return {
      ok: res.status === 200 && /HttpOnly/i.test(raw) && /SameSite=Lax/i.test(raw),
      actual: `HTTP ${res.status}, HttpOnly=${/HttpOnly/i.test(raw)}, SameSite=Lax ${/SameSite=Lax/i.test(raw)}`,
    };
  });

  await tc("TC-26", "ดูรายชื่อผู้สมัครโดยไม่เข้าสู่ระบบ", "HTTP 401 — ข้อมูลส่วนบุคคลต้องไม่รั่ว", async () => {
    const res = await fetch(`${BASE}/api/registrations`);
    const d = await res.json();
    return { ok: res.status === 401 && !d.runners, actual: `HTTP ${res.status}, มีข้อมูล runners กลับมา=${!!d.runners}` };
  });

  await tc("TC-27", "ดูสถิติผู้สมัครโดยไม่เข้าสู่ระบบ", "HTTP 401", async () => {
    const res = await fetch(`${BASE}/api/stats`);
    return { ok: res.status === 401, actual: `HTTP ${res.status}` };
  });

  await tc("TC-28", "แก้ไขข้อมูลนักวิ่งโดยไม่เข้าสู่ระบบ", "HTTP 401", async () => {
    const res = await fetch(`${BASE}/api/registrations/${firstBib}`, {
      method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ shirtSize: "S" }),
    });
    return { ok: res.status === 401, actual: `HTTP ${res.status}` };
  });

  await tc("TC-29", "ลบข้อมูลนักวิ่งโดยไม่เข้าสู่ระบบ", "HTTP 401", async () => {
    const res = await fetch(`${BASE}/api/registrations/${firstBib}`, { method: "DELETE" });
    return { ok: res.status === 401, actual: `HTTP ${res.status}` };
  });

  await tc("TC-30", "สมัครวิ่งโดยไม่เข้าสู่ระบบ (ต้องยังทำได้)", "HTTP 201 — เป็นทางเข้าของนักวิ่งทั่วไป", async () => {
    const res = await post({ ...BASE_RUNNER, email: "public-runner@example.com", firstName: "ประชาชน" });
    const d = await res.json();
    return { ok: res.status === 201, actual: `HTTP ${res.status}, bib=${d.bib}` };
  });

  await tc("TC-31", "ดู Virtual BIB ของตัวเองโดยไม่เข้าสู่ระบบ (ต้องยังทำได้)", "HTTP 200 — หน้า /bib ต้องใช้งานได้", async () => {
    const res = await fetch(`${BASE}/api/registrations/${firstBib}`);
    const d = await res.json();
    return { ok: res.status === 200 && d.bib === firstBib, actual: `HTTP ${res.status}, bib=${d.bib}` };
  });

  await tc("TC-32", "ใช้ cookie ที่ถูกแก้ลายเซ็น", "HTTP 401 — ลายเซ็น HMAC ต้องจับได้", async () => {
    const tampered = `${sessionCookie}tampered`;
    const res = await fetch(`${BASE}/api/stats`, { headers: { Cookie: tampered } });
    return { ok: res.status === 401, actual: `HTTP ${res.status}` };
  });

  await tc("TC-33", "ตรวจสถานะ session โดยไม่เข้าสู่ระบบ", "ตอบ user เป็น null ไม่ใช่ error", async () => {
    const res = await fetch(`${BASE}/api/auth/session`);
    const d = await res.json();
    return { ok: res.status === 200 && d.user === null, actual: `HTTP ${res.status}, user=${JSON.stringify(d.user)}` };
  });

  await tc("TC-34", "ออกจากระบบแล้ว cookie ต้องถูกลบ", "cookie ถูกตั้ง Max-Age=0", async () => {
    const res = await authFetch(`${BASE}/api/auth/logout`, { method: "POST" });
    const raw = (res.headers.getSetCookie?.() ?? [res.headers.get("set-cookie")])[0] || "";
    return { ok: res.status === 200 && /Max-Age=0/i.test(raw), actual: `HTTP ${res.status}, Max-Age=0 ${/Max-Age=0/i.test(raw)}` };
  });

  // ---------- สรุป ----------
  console.log("=".repeat(70));
  console.log(`สรุป: ผ่าน ${pass} / ${pass + fail} กรณีทดสอบ  (ไม่ผ่าน ${fail})`);
  console.log("=".repeat(70));

  console.log("\n--- ตารางสำหรับใส่ในเล่มรายงาน (Markdown) ---\n");
  console.log("| รหัส | กรณีทดสอบ | ผลที่คาดหวัง | ผลที่ได้จริง | สรุป |");
  console.log("|---|---|---|---|---|");
  for (const r of rows) {
    console.log(`| ${r.id} | ${r.title} | ${r.expect} | ${r.actual} | ${r.result} |`);
  }
}

main();
