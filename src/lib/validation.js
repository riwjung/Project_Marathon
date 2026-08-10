// ตรวจสอบข้อมูลฟอร์มสมัคร — ใช้ทั้งฝั่ง client (แสดง error ทันที) และ server (กันข้อมูลเสีย)

import {
  getCategory,
  ageOnRaceDay,
  resolveAgeGroup,
  SHIRT_SIZES,
  RACE_TYPES,
} from "./categories";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^0\d{8,9}$/;

export function validateRegistration(input) {
  const e = {};
  const v = (s) => (typeof s === "string" ? s.trim() : "");

  // --- ข้อมูลส่วนบุคคล ---
  if (!v(input.firstName)) e.firstName = "กรุณากรอกชื่อ";
  if (!v(input.lastName)) e.lastName = "กรุณากรอกนามสกุล";
  if (!v(input.nationality)) e.nationality = "กรุณาเลือกสัญชาติ";
  if (!["male", "female"].includes(input.gender)) e.gender = "กรุณาเลือกเพศ";
  if (!EMAIL_RE.test(v(input.email))) e.email = "รูปแบบอีเมลไม่ถูกต้อง";
  if (!PHONE_RE.test(v(input.phone)))
    e.phone = "เบอร์โทรต้องขึ้นต้นด้วย 0 และมี 9-10 หลัก";
  if (!v(input.birthDate)) e.birthDate = "กรุณาเลือกวันเกิด";
  if (!v(input.emergencyName)) e.emergencyName = "กรุณากรอกชื่อผู้ติดต่อฉุกเฉิน";
  if (!PHONE_RE.test(v(input.emergencyPhone)))
    e.emergencyPhone = "เบอร์ผู้ติดต่อฉุกเฉินไม่ถูกต้อง";

  // --- ข้อมูลการแข่งขัน ---
  const cat = getCategory(input.category);
  if (!cat) e.category = "กรุณาเลือกประเภทการแข่งขัน";
  if (!RACE_TYPES.some((t) => t.code === input.raceType))
    e.raceType = "กรุณาเลือกรูปแบบการวิ่ง";

  // --- ตรวจสอบอายุตามรุ่นการแข่งขัน ---
  const age = ageOnRaceDay(v(input.birthDate));
  if (cat && age !== null) {
    if (age < cat.minAge) {
      e.birthDate = `${cat.name} (${cat.distance}) กำหนดอายุขั้นต่ำ ${cat.minAge} ปี ณ วันแข่งขัน — คุณอายุ ${age} ปี`;
    } else if (!resolveAgeGroup(cat.code, v(input.birthDate))) {
      e.birthDate = "ไม่พบรุ่นการแข่งขันที่ตรงกับอายุของคุณ";
    }
  }

  // --- ข้อมูลเสื้อ ---
  if (!SHIRT_SIZES.some((s) => s.code === input.shirtSize))
    e.shirtSize = "กรุณาเลือกขนาดเสื้อ";

  if (!input.acceptTerms) e.acceptTerms = "กรุณายอมรับกติกาการแข่งขัน";

  return { valid: Object.keys(e).length === 0, errors: e };
}
