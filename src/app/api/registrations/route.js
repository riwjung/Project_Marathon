// API module: จัดการรายการผู้สมัคร
// GET  /api/registrations?q=&category=&raceType=  -> ค้นหา/กรองรายชื่อ
// POST /api/registrations                         -> สมัครใหม่ + ออก BIB

import { NextResponse } from "next/server";
import { readDB, updateDB } from "@/lib/db";
import { nextBib } from "@/lib/bib";
import { validateRegistration } from "@/lib/validation";
import { getCategory, resolveAgeGroup } from "@/lib/categories";
import { requireAdmin } from "@/lib/auth";

export async function GET(request) {
  // รายชื่อผู้สมัครทั้งหมดเป็นข้อมูลส่วนบุคคล เปิดให้เฉพาะเจ้าหน้าที่
  // (ส่วน POST ด้านล่างต้องเปิดสาธารณะ เพราะเป็นการสมัครของนักวิ่งเอง)
  const denied = await requireAdmin();
  if (denied) return denied;

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const category = searchParams.get("category") || "";
  const raceType = searchParams.get("raceType") || "";

  const db = await readDB();
  let runners = db.runners;

  if (category) runners = runners.filter((r) => r.category === category);
  if (raceType) runners = runners.filter((r) => r.raceType === raceType);
  if (q) {
    runners = runners.filter(
      (r) =>
        r.bib.toLowerCase().includes(q) ||
        `${r.firstName} ${r.lastName}`.toLowerCase().includes(q) ||
        (r.categoryName || "").toLowerCase().includes(q) ||
        (r.ageGroupLabel || "").toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ count: runners.length, runners });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "รูปแบบข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }

  const { valid, errors } = validateRegistration(body);
  if (!valid) {
    return NextResponse.json(
      { message: "ข้อมูลไม่ผ่านการตรวจสอบ", errors },
      { status: 422 }
    );
  }

  const cat = getCategory(body.category);
  const group = resolveAgeGroup(body.category, body.birthDate);

  const runner = await updateDB(async (db) => {
    const duplicate = db.runners.find(
      (r) => r.email.toLowerCase() === String(body.email).trim().toLowerCase()
    );
    if (duplicate) return { error: "อีเมลนี้ถูกใช้สมัครแล้ว", bib: duplicate.bib };

    const record = {
      bib: nextBib(db, cat.code),
      firstName: String(body.firstName).trim(),
      lastName: String(body.lastName).trim(),
      gender: body.gender,
      birthDate: body.birthDate,
      age: group.age,
      nationality: String(body.nationality).trim(),
      email: String(body.email).trim(),
      phone: String(body.phone).trim(),
      photo: body.photo || null, // data URL รูปนักวิ่งสำหรับ virtual BIB
      emergencyName: String(body.emergencyName).trim(),
      emergencyPhone: String(body.emergencyPhone).trim(),
      bloodType: body.bloodType || "-",
      category: cat.code,
      categoryName: `${cat.name} (${cat.distance})`,
      ageGroup: group.code,
      ageGroupLabel: group.label,
      raceType: body.raceType,
      shirtSize: body.shirtSize,
      fee: cat.price[body.raceType],
      // สถานะการชำระเงิน — รับได้เฉพาะสองค่านี้ ค่าอื่นที่ส่งมาจะถูกตีเป็น pending
      // ขั้นตอนชำระเงินในโครงงานเป็นการจำลอง ฝั่งหน้าเว็บจึงส่ง paid มาหลังกดยืนยัน
      // ถ้าเป็นระบบจริงต้องรอผลจากผู้ให้บริการรับชำระเงิน ไม่เชื่อค่าที่ผู้ใช้ส่งมา
      paymentStatus: body.paymentStatus === "paid" ? "paid" : "pending",
      status: "confirmed",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.runners.push(record);
    return record;
  });

  if (runner?.error) {
    return NextResponse.json({ message: runner.error }, { status: 409 });
  }

  return NextResponse.json(runner, { status: 201 });
}
