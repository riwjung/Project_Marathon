// สรุปสถิติผู้สมัคร ใช้ในหน้า admin dashboard และ counter หน้าแรก

import { NextResponse } from "next/server";
import { readDB } from "@/lib/db";
import { CATEGORIES } from "@/lib/categories";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  // ยอดผู้สมัครและรายได้เป็นข้อมูลภายใน เปิดให้เฉพาะเจ้าหน้าที่
  const denied = await requireAdmin();
  if (denied) return denied;

  const db = await readDB();
  const runners = db.runners;

  const byCategory = CATEGORIES.map((c) => ({
    code: c.code,
    name: c.name,
    distance: c.distance,
    onsite: runners.filter((r) => r.category === c.code && r.raceType === "onsite").length,
    virtual: runners.filter((r) => r.category === c.code && r.raceType === "virtual").length,
    total: runners.filter((r) => r.category === c.code).length,
  }));

  return NextResponse.json({
    total: runners.length,
    onsite: runners.filter((r) => r.raceType === "onsite").length,
    virtual: runners.filter((r) => r.raceType === "virtual").length,
    byCategory,
    revenue: runners.reduce((sum, r) => sum + (r.fee || 0), 0),
  });
}
