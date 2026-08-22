// GET    /api/registrations/:bib  -> ดูข้อมูลนักวิ่ง 1 คน (ใช้แสดง virtual BIB)
// PUT    /api/registrations/:bib  -> admin แก้ไขข้อมูลนักวิ่ง
// DELETE /api/registrations/:bib  -> admin ยกเลิกการสมัคร

import { NextResponse } from "next/server";
import { readDB, updateDB } from "@/lib/db";
import { getCategory, resolveAgeGroup } from "@/lib/categories";
import { requireAdmin } from "@/lib/auth";

const EDITABLE = [
  "firstName",
  "lastName",
  "gender",
  "birthDate",
  "nationality",
  "email",
  "phone",
  "emergencyName",
  "emergencyPhone",
  "bloodType",
  "category",
  "raceType",
  "shirtSize",
  "status",
  "paymentStatus",
  "photo",
];

export async function GET(request, { params }) {
  const { bib } = await params;
  const db = await readDB();
  const runner = db.runners.find(
    (r) => r.bib.toLowerCase() === String(bib).toLowerCase()
  );
  if (!runner)
    return NextResponse.json({ message: "ไม่พบหมายเลข BIB นี้" }, { status: 404 });
  return NextResponse.json(runner);
}

export async function PUT(request, { params }) {
  // GET ด้านบนเปิดสาธารณะ (นักวิ่งดูบัตรตัวเองที่หน้า /bib)
  // แต่การแก้ไขและลบเป็นสิทธิ์ของเจ้าหน้าที่เท่านั้น
  const denied = await requireAdmin();
  if (denied) return denied;

  const { bib } = await params;
  const patch = await request.json();

  const result = await updateDB(async (db) => {
    const runner = db.runners.find(
      (r) => r.bib.toLowerCase() === String(bib).toLowerCase()
    );
    if (!runner) return { error: "ไม่พบหมายเลข BIB นี้", status: 404 };

    // ทดลองแก้บนสำเนาก่อน แล้วค่อยเขียนกลับเมื่อผ่านการตรวจแล้วเท่านั้น
    // ถ้าแก้ลงบน runner ตรง ๆ แล้วค่อยตรวจ ข้อมูลที่ผิดกติกาจะถูกเขียนลงไฟล์ไปแล้ว
    // ทั้งที่ API ตอบกลับว่า 422 ปฏิเสธ ทำให้ระเบียนเพี้ยน เช่น category เป็น FULL
    // แต่ categoryName ยังค้างเป็น Fun Run จากค่าเดิม
    const draft = { ...runner };
    for (const key of EDITABLE) {
      if (key in patch) draft[key] = patch[key];
    }

    // ถ้าเปลี่ยนประเภทหรือวันเกิด ต้องคำนวณรุ่นการแข่งขันใหม่ + ตรวจอายุซ้ำ
    const cat = getCategory(draft.category);
    const group = resolveAgeGroup(draft.category, draft.birthDate);
    if (!cat || !group) {
      return { error: "อายุไม่ตรงกับรุ่นการแข่งขันที่เลือก", status: 422 };
    }
    draft.age = group.age;
    draft.ageGroup = group.code;
    draft.ageGroupLabel = group.label;
    draft.categoryName = `${cat.name} (${cat.distance})`;
    draft.fee = cat.price[draft.raceType];
    draft.updatedAt = new Date().toISOString();

    Object.assign(runner, draft);
    return runner;
  });

  if (result?.error)
    return NextResponse.json({ message: result.error }, { status: result.status });
  return NextResponse.json(result);
}

export async function DELETE(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { bib } = await params;
  const result = await updateDB(async (db) => {
    const i = db.runners.findIndex(
      (r) => r.bib.toLowerCase() === String(bib).toLowerCase()
    );
    if (i === -1) return { error: "ไม่พบหมายเลข BIB นี้" };
    db.runners.splice(i, 1);
    return { ok: true };
  });
  if (result?.error)
    return NextResponse.json({ message: result.error }, { status: 404 });
  return NextResponse.json({ ok: true });
}
