// Data layer: เก็บข้อมูลผู้สมัครลง JSON file (ตามข้อกำหนดของโจทย์)
// อ่าน/เขียนผ่าน fs แบบ atomic write + queue กันเขียนชนกัน

import fs from "node:fs/promises";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "registrations.json");

const EMPTY = { runners: [], counters: {} };

let writeQueue = Promise.resolve();

async function ensureFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DB_FILE);
  } catch {
    await fs.writeFile(DB_FILE, JSON.stringify(EMPTY, null, 2), "utf8");
  }
}

export async function readDB() {
  await ensureFile();
  const raw = await fs.readFile(DB_FILE, "utf8");
  try {
    const parsed = JSON.parse(raw);
    return { runners: [], counters: {}, ...parsed };
  } catch {
    return { ...EMPTY };
  }
}

export async function writeDB(db) {
  // serialize การเขียนทั้งหมดให้เป็นคิวเดียว กัน race condition
  writeQueue = writeQueue.then(async () => {
    await ensureFile();
    const tmp = `${DB_FILE}.${Date.now()}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
    await fs.rename(tmp, DB_FILE);
  });
  return writeQueue;
}

/** อ่าน-แก้ไข-เขียน แบบต่อคิว เพื่อไม่ให้ข้อมูลหายเวลาสมัครพร้อมกัน */
export async function updateDB(mutator) {
  let result;
  writeQueue = writeQueue.then(async () => {
    await ensureFile();
    const raw = await fs.readFile(DB_FILE, "utf8");
    let db;
    try {
      db = { runners: [], counters: {}, ...JSON.parse(raw) };
    } catch {
      db = { ...EMPTY };
    }
    result = await mutator(db);

    // mutator ที่ปฏิเสธคำขอจะคืนวัตถุที่มี error กลับมา กรณีนั้นห้ามเขียนไฟล์
    // ไม่งั้นคำขอที่ API ตอบว่าไม่สำเร็จ อาจทิ้งร่องรอยการแก้ไขไว้ในไฟล์จริง
    if (result && typeof result === "object" && "error" in result) return;

    const tmp = `${DB_FILE}.${Date.now()}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
    await fs.rename(tmp, DB_FILE);
  });
  await writeQueue;
  return result;
}
