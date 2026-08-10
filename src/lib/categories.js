// ข้อมูลประเภทการแข่งขัน CMU Marathon 2026
// ใช้ร่วมกันทั้งฝั่ง frontend (ฟอร์มสมัคร) และ backend (ตรวจสอบข้อมูล)

export const RACE_DATE = "2026-12-13"; // วันแข่งขัน (สมมติ) ใช้เป็นฐานคำนวณอายุ

export const CATEGORIES = [
  {
    code: "FUN",
    name: "Fun Run",
    distance: "5 กม.",
    bibPrefix: "F",
    startTime: "06:30",
    cutoff: "1 ชม. 30 นาที",
    price: { onsite: 500, virtual: 400 },
    minAge: 8,
    ageGroups: [
      { code: "U15", label: "อายุไม่เกิน 15 ปี", min: 8, max: 15 },
      { code: "16-39", label: "16 - 39 ปี", min: 16, max: 39 },
      { code: "40+", label: "40 ปีขึ้นไป", min: 40, max: 99 },
    ],
  },
  {
    code: "MINI",
    name: "Mini Marathon",
    distance: "10.5 กม.",
    bibPrefix: "M",
    startTime: "06:00",
    cutoff: "2 ชม. 30 นาที",
    price: { onsite: 700, virtual: 550 },
    minAge: 15,
    ageGroups: [
      { code: "15-29", label: "15 - 29 ปี", min: 15, max: 29 },
      { code: "30-39", label: "30 - 39 ปี", min: 30, max: 39 },
      { code: "40-49", label: "40 - 49 ปี", min: 40, max: 49 },
      { code: "50-59", label: "50 - 59 ปี", min: 50, max: 59 },
      { code: "60+", label: "60 ปีขึ้นไป", min: 60, max: 99 },
    ],
  },
  {
    code: "HALF",
    name: "Half Marathon",
    distance: "21.1 กม.",
    bibPrefix: "H",
    startTime: "05:00",
    cutoff: "3 ชม. 30 นาที",
    price: { onsite: 900, virtual: 700 },
    minAge: 16,
    ageGroups: [
      { code: "16-29", label: "16 - 29 ปี", min: 16, max: 29 },
      { code: "30-39", label: "30 - 39 ปี", min: 30, max: 39 },
      { code: "40-49", label: "40 - 49 ปี", min: 40, max: 49 },
      { code: "50-59", label: "50 - 59 ปี", min: 50, max: 59 },
      { code: "60+", label: "60 ปีขึ้นไป", min: 60, max: 99 },
    ],
  },
  {
    code: "FULL",
    name: "Marathon",
    distance: "42.195 กม.",
    bibPrefix: "A",
    startTime: "04:00",
    cutoff: "6 ชม. 30 นาที",
    price: { onsite: 1200, virtual: 900 },
    minAge: 18,
    ageGroups: [
      { code: "18-29", label: "18 - 29 ปี", min: 18, max: 29 },
      { code: "30-39", label: "30 - 39 ปี", min: 30, max: 39 },
      { code: "40-49", label: "40 - 49 ปี", min: 40, max: 49 },
      { code: "50-59", label: "50 - 59 ปี", min: 50, max: 59 },
      { code: "60+", label: "60 ปีขึ้นไป", min: 60, max: 99 },
    ],
  },
];

export const SHIRT_SIZES = [
  { code: "SS", label: "SS (รอบอก 32 นิ้ว)" },
  { code: "S", label: "S (รอบอก 34 นิ้ว)" },
  { code: "M", label: "M (รอบอก 36 นิ้ว)" },
  { code: "L", label: "L (รอบอก 38 นิ้ว)" },
  { code: "XL", label: "XL (รอบอก 40 นิ้ว)" },
  { code: "2XL", label: "2XL (รอบอก 42 นิ้ว)" },
  { code: "3XL", label: "3XL (รอบอก 44 นิ้ว)" },
];

export const RACE_TYPES = [
  { code: "onsite", label: "Onsite (วิ่งจริงที่ มช.)" },
  { code: "virtual", label: "Virtual Run (วิ่งที่ไหนก็ได้)" },
];

export function getCategory(code) {
  return CATEGORIES.find((c) => c.code === code) || null;
}

/** คำนวณอายุ ณ วันแข่งขัน (ตามกติกางานวิ่งสากล) */
export function ageOnRaceDay(birthDate, raceDate = RACE_DATE) {
  if (!birthDate) return null;
  const b = new Date(birthDate);
  const r = new Date(raceDate);
  if (Number.isNaN(b.getTime())) return null;
  let age = r.getFullYear() - b.getFullYear();
  const m = r.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && r.getDate() < b.getDate())) age -= 1;
  return age;
}

/** หา age group ที่ตรงกับอายุ ในประเภทการแข่งขันที่เลือก */
export function resolveAgeGroup(categoryCode, birthDate) {
  const cat = getCategory(categoryCode);
  const age = ageOnRaceDay(birthDate);
  if (!cat || age === null) return null;
  const group = cat.ageGroups.find((g) => age >= g.min && age <= g.max);
  return group ? { ...group, age } : null;
}
