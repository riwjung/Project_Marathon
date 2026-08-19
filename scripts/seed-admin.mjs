// สร้างหรือเปลี่ยนบัญชีเจ้าหน้าที่สำหรับเข้าระบบหลังบ้าน
//
//   npm run seed:admin                        -> สร้างบัญชีเริ่มต้น admin / cmu2026
//   npm run seed:admin -- somchai s3cret      -> สร้างหรือเปลี่ยนรหัสของบัญชี somchai
//
// เขียนลง data/admins.json ซึ่งอยู่ใน .gitignore จึงไม่ถูก commit ขึ้น git

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const ADMIN_FILE = path.join(DATA_DIR, "admins.json");

const username = process.argv[2] || "admin";
const password = process.argv[3] || "cmu2026";

function hashPassword(pw, salt = crypto.randomBytes(16).toString("hex")) {
  return { salt, hash: crypto.scryptSync(pw, salt, 64).toString("hex") };
}

async function main() {
  await fs.mkdir(DATA_DIR, { recursive: true });

  let store = { secret: crypto.randomBytes(32).toString("hex"), admins: [] };
  try {
    const parsed = JSON.parse(await fs.readFile(ADMIN_FILE, "utf8"));
    // เก็บ secret เดิมไว้ เพื่อไม่ให้ session ของคนที่ล็อกอินอยู่หลุดโดยไม่จำเป็น
    if (parsed?.secret) store = { secret: parsed.secret, admins: parsed.admins || [] };
  } catch {
    // ยังไม่มีไฟล์ ใช้ store ที่สร้างใหม่ด้านบน
  }

  const { salt, hash } = hashPassword(password);
  const existing = store.admins.findIndex((a) => a.username === username);
  const record = { username, salt, hash, createdAt: new Date().toISOString() };

  if (existing === -1) {
    store.admins.push(record);
  } else {
    record.createdAt = store.admins[existing].createdAt;
    record.updatedAt = new Date().toISOString();
    store.admins[existing] = record;
  }

  const tmp = `${ADMIN_FILE}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(store, null, 2), "utf8");
  await fs.rename(tmp, ADMIN_FILE);

  console.log(`\nบันทึกบัญชีเจ้าหน้าที่ลง ${ADMIN_FILE} แล้ว`);
  console.log(`  ชื่อผู้ใช้ : ${username}`);
  console.log(`  รหัสผ่าน  : ${password}`);
  console.log(`  สถานะ     : ${existing === -1 ? "สร้างบัญชีใหม่" : "เปลี่ยนรหัสผ่านบัญชีเดิม"}`);
  console.log(`  บัญชีทั้งหมดในระบบ: ${store.admins.map((a) => a.username).join(", ")}\n`);
  console.log("เข้าสู่ระบบได้ที่ http://localhost:3000/admin/login\n");
}

main();
