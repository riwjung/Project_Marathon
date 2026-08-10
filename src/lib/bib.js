// สร้างหมายเลข BIB ไม่ซ้ำ แยกตามประเภทการแข่งขัน
// รูปแบบ: <prefix><running number 4 หลัก> เช่น A0001, H0042

import { getCategory } from "./categories";

export function nextBib(db, categoryCode) {
  const cat = getCategory(categoryCode);
  if (!cat) throw new Error("ไม่พบประเภทการแข่งขัน");
  db.counters = db.counters || {};
  const current = db.counters[cat.code] || 0;
  const next = current + 1;
  db.counters[cat.code] = next;
  return `${cat.bibPrefix}${String(next).padStart(4, "0")}`;
}
