// ระบบยืนยันตัวตนสำหรับเจ้าหน้าที่ (admin)
//
// ออกแบบให้ไม่ต้องพึ่ง dependency ภายนอก ใช้เฉพาะ node:crypto ที่มากับ Node.js
//  - รหัสผ่านเก็บเป็น scrypt hash พร้อม salt เฉพาะของแต่ละบัญชี
//  - session เป็นแบบ stateless เก็บใน cookie ที่เซ็นด้วย HMAC-SHA256
//
// ด่านตรวจจริงคือ requireAdmin() ซึ่งถูกเรียกในหน้า /admin และใน route handler
// ทุกตัวที่ต้องล็อก ส่วน src/proxy.js เป็นเพียงการเด้งกลับแบบ optimistic

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";

const DATA_DIR = path.join(process.cwd(), "data");
const ADMIN_FILE = path.join(DATA_DIR, "admins.json");

export const SESSION_COOKIE = "cmu_admin_session";
export const SESSION_MAX_AGE = 8 * 60 * 60; // 8 ชั่วโมง (หน่วยวินาที)

// บัญชีเริ่มต้นที่สร้างให้อัตโนมัติเมื่อยังไม่มีไฟล์ admins.json
// มีไว้เพื่อให้ผู้ตรวจงานเข้าใช้ได้ทันทีโดยไม่ต้องตั้งค่า เนื่องจาก /data ถูก gitignore
export const DEFAULT_USERNAME = "admin";
export const DEFAULT_PASSWORD = "cmu2026";

/* ---------- การเข้ารหัสรหัสผ่าน ---------- */

/** สร้าง scrypt hash พร้อม salt สุ่มใหม่ */
export function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, hash };
}

/** เทียบรหัสผ่านแบบ timing-safe เพื่อไม่ให้เดารหัสจากเวลาที่ใช้ตอบกลับได้ */
export function verifyPassword(password, salt, expectedHash) {
  const actual = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, "hex");
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

/* ---------- ไฟล์เก็บบัญชีเจ้าหน้าที่ ---------- */

function emptyStore() {
  return { secret: crypto.randomBytes(32).toString("hex"), admins: [] };
}

/**
 * อ่านไฟล์บัญชีเจ้าหน้าที่ ถ้ายังไม่มีจะสร้างพร้อมบัญชีเริ่มต้นให้
 * แล้วพิมพ์คำเตือนในเทอร์มินัลว่าควรเปลี่ยนรหัสผ่าน
 */
export async function readAdminStore() {
  try {
    const raw = await fs.readFile(ADMIN_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed?.secret && Array.isArray(parsed.admins) && parsed.admins.length) {
      return parsed;
    }
  } catch {
    // ไฟล์ยังไม่มีหรืออ่านไม่ได้ -> สร้างใหม่ด้านล่าง
  }

  const store = emptyStore();
  const { salt, hash } = hashPassword(DEFAULT_PASSWORD);
  store.admins.push({
    username: DEFAULT_USERNAME,
    salt,
    hash,
    createdAt: new Date().toISOString(),
  });
  await writeAdminStore(store);

  console.warn(
    `\n[auth] สร้างไฟล์ ${ADMIN_FILE} พร้อมบัญชีเริ่มต้นแล้ว\n` +
      `[auth] ชื่อผู้ใช้: ${DEFAULT_USERNAME}  รหัสผ่าน: ${DEFAULT_PASSWORD}\n` +
      `[auth] กรุณาเปลี่ยนรหัสผ่านด้วย "npm run seed:admin -- <user> <password>" ก่อนใช้งานจริง\n`
  );
  return store;
}

export async function writeAdminStore(store) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${ADMIN_FILE}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(store, null, 2), "utf8");
  await fs.rename(tmp, ADMIN_FILE);
}

/* ---------- session ---------- */

const b64url = (buf) => Buffer.from(buf).toString("base64url");

function sign(payload, secret) {
  return crypto.createHmac("sha256", secret).update(payload).digest("base64url");
}

/** สร้างค่า session สำหรับใส่ใน cookie: <payload>.<signature> */
export function createSessionToken(username, secret, maxAgeSec = SESSION_MAX_AGE) {
  const payload = b64url(
    JSON.stringify({ u: username, exp: Date.now() + maxAgeSec * 1000 })
  );
  return `${payload}.${sign(payload, secret)}`;
}

/** ตรวจลายเซ็นและวันหมดอายุ คืนชื่อผู้ใช้เมื่อผ่าน มิฉะนั้นคืน null */
export function readSessionToken(token, secret) {
  if (typeof token !== "string") return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const expected = sign(payload, secret);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data?.u || typeof data.exp !== "number") return null;
    if (Date.now() > data.exp) return null;
    return { username: data.u, expiresAt: data.exp };
  } catch {
    return null;
  }
}

/* ---------- ด่านตรวจที่ใช้จริง ---------- */

/**
 * อ่าน session จาก cookie แล้วตรวจความถูกต้อง
 * คืน { username, expiresAt } เมื่อผ่าน มิฉะนั้นคืน null
 */
export async function getSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const store = await readAdminStore();
  return readSessionToken(token, store.secret);
}

/**
 * ใช้ใน route handler ที่ต้องล็อก
 * คืน null เมื่อผ่าน หรือคืน Response 401 เมื่อไม่ผ่าน เพื่อให้ handler ส่งกลับได้ทันที
 *
 *   const denied = await requireAdmin();
 *   if (denied) return denied;
 */
export async function requireAdmin() {
  const session = await getSession();
  if (session) return null;
  return Response.json(
    { message: "ต้องเข้าสู่ระบบเจ้าหน้าที่ก่อนใช้งานส่วนนี้" },
    { status: 401 }
  );
}

/** ตรวจชื่อผู้ใช้และรหัสผ่าน คืนชื่อผู้ใช้เมื่อถูกต้อง มิฉะนั้นคืน null */
export async function authenticate(username, password) {
  const store = await readAdminStore();
  const account = store.admins.find((a) => a.username === String(username || "").trim());

  if (!account) {
    // เทียบกับ hash หลอกเพื่อให้เวลาที่ใช้ตอบกลับใกล้เคียงกัน
    // ไม่เช่นนั้นผู้โจมตีจะเดาได้ว่าชื่อผู้ใช้ใดมีอยู่จริงจากเวลาที่ตอบ
    crypto.scryptSync(String(password || ""), "decoy", 64);
    return null;
  }
  if (!verifyPassword(String(password || ""), account.salt, account.hash)) return null;
  return account.username;
}
