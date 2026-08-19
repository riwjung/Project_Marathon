# Prompt สำหรับสร้าง Infographic Sitemap ด้วย ChatGPT

เอกสารนี้มี prompt สำเร็จรูปสำหรับนำไปวางใน ChatGPT เพื่อสร้างภาพ infographic
แสดง sitemap ของโปรเจค CMU Marathon 2026 ทั้งระบบ

---

## อ่านก่อนใช้ — ข้อจำกัดที่ต้องรู้

**โมเดลสร้างภาพเขียนภาษาไทยผิดเกือบทุกครั้ง** สระและวรรณยุกต์จะลอยผิดตำแหน่ง
ตัวอักษรจะเพี้ยนเป็นอักขระที่ไม่มีจริง โดยเฉพาะข้อความยาว ๆ จำนวนมากในภาพเดียว
อย่างที่ sitemap ต้องการ

จึงมีให้เลือก 3 แบบ เรียงตามความน่าเชื่อถือของผลลัพธ์

| แบบ | ข้อความในภาพ | ความเสี่ยงที่ตัวอักษรเพี้ยน | เหมาะกับ |
|---|---|---|---|
| **แบบที่ 3 — Mermaid/SVG** | ถูกต้อง 100% | ไม่มีเลย | ใส่ในเล่มรายงาน ต้องการความถูกต้อง |
| แบบที่ 2 — ภาพ ป้ายอังกฤษ | ค่อนข้างแม่น | ต่ำ | สไลด์นำเสนอ ต้องการภาพสวย |
| แบบที่ 1 — ภาพ ป้ายไทย | มักเพี้ยน | **สูงมาก** | ลองดูก่อน ถ้าได้ก็ดี |

**คำแนะนำ** ใช้ **แบบที่ 3** สำหรับเล่มรายงาน และ **แบบที่ 2** สำหรับสไลด์
ถ้าจะใช้แบบที่ 1 ต้องตรวจตัวสะกดในภาพทุกคำก่อนส่งงาน

---

## แบบที่ 1 — Prompt ภาษาไทย (คัดลอกทั้งบล็อกไปวางใน ChatGPT)

```
ช่วยสร้างภาพ infographic แสดงแผนผังเว็บไซต์ (sitemap) ของเว็บไซต์งานวิ่ง
CMU Marathon 2026 ตามข้อมูลด้านล่างนี้

สไตล์ภาพ:
- แนวนอน อัตราส่วน 16:9 ความละเอียดสูง เหมาะกับใส่ในสไลด์นำเสนอ
- สไตล์ flat design สะอาดตา มืออาชีพ แบบ infographic ในเอกสารวิชาการ
- โทนสีหลัก: ม่วงเข้ม #6a2492 (สีมหาวิทยาลัยเชียงใหม่) และสีรอง: ทอง #f5b731
- พื้นหลังสีขาวหรือขาวนวล
- ใช้กล่องมุมมนเชื่อมกันด้วยเส้นบาง มีไอคอนเส้น (line icon) เล็ก ๆ ประกอบแต่ละกล่อง
- ข้อความภาษาไทยต้องสะกดถูกต้องทุกตัวอักษร วางสระและวรรณยุกต์ให้ถูกตำแหน่ง

โครงสร้างที่ต้องแสดง แบ่งเป็น 3 โซนแยกสีชัดเจน:

โซนที่ 1 — ส่วนสาธารณะ (กล่องสีม่วงอ่อน) มีหน้าแรกอยู่ตรงกลางแตกออกเป็น 6 หน้า
1. หน้าแรก — นับถอยหลัง, ประเภทการแข่งขัน, สภาพอากาศ
2. เกี่ยวกับงาน
3. ประเภทการแข่งขัน — 4 ระยะ, 18 รุ่นอายุ, ค่าสมัคร
4. เส้นทางวิ่ง — จุดสำคัญ 8 จุด
5. ลงทะเบียนวิ่ง — ฟอร์ม 4 ขั้นตอน ต่อไปยัง Virtual BIB
6. ตรวจสอบ BIB
7. คำถามที่พบบ่อย

โซนที่ 2 — ส่วนเจ้าหน้าที่ (กล่องสีทอง มีไอคอนกุญแจแสดงว่าต้องเข้าสู่ระบบ)
1. หน้าเข้าสู่ระบบ
2. ระบบจัดการผู้สมัคร — สรุปยอด, แยก Onsite/Virtual, ค้นหา, แก้ไขข้อมูล

โซนที่ 3 — ชั้น API (กล่องสีเทา วางเป็นแถบด้านล่าง)
1. API ลงทะเบียน — เปิดสาธารณะ
2. API รายชื่อผู้สมัคร — ต้องเข้าสู่ระบบ
3. API สรุปสถิติ — ต้องเข้าสู่ระบบ
4. API เข้าสู่ระบบและออกจากระบบ
5. API สภาพอากาศ — เชื่อมต่อบริการภายนอก Open-Meteo
6. ไฟล์เก็บข้อมูล JSON

ให้ลากเส้นจากหน้าลงทะเบียนและหน้าระบบจัดการผู้สมัคร ลงมายังชั้น API
และจากชั้น API ไปยังไฟล์เก็บข้อมูล JSON
ทำเครื่องหมายกุญแจบน API ที่ต้องเข้าสู่ระบบ
```

---

## แบบที่ 2 — Prompt ป้ายภาษาอังกฤษ (แนะนำสำหรับทำภาพสวย)

```
Create a high-resolution 16:9 landscape infographic showing the sitemap of a
university marathon event website called "CMU MARATHON 2026".

Visual style:
- Clean flat design, professional, suitable for an academic presentation slide
- Primary color: deep purple #6a2492, accent color: gold #f5b731
- White or off-white background, thin connector lines, rounded rectangle cards
- Small minimal line icons on each card
- All text in English, spelled exactly as written below
- Clear visual hierarchy with three distinctly colored zones

ZONE 1 - PUBLIC SITE (light purple cards, arranged as a hub around "Home"):
- Home  (countdown timer, race categories, live weather)
- About the Event
- Race Categories  (4 distances, 18 age groups, entry fees)
- Race Course  (8 checkpoints)
- Registration  (4-step form) -> flows to -> Virtual BIB
- BIB Lookup
- FAQ

ZONE 2 - STAFF AREA (gold cards, each marked with a small padlock icon):
- Admin Login
- Admin Dashboard  (summary stats, Onsite/Virtual tabs, search, edit runner)

ZONE 3 - API LAYER (grey horizontal band across the bottom):
- Registration API  (public)
- Runners List API  (padlock - protected)
- Statistics API  (padlock - protected)
- Auth API  (login / logout)
- Weather API  ->  external service "Open-Meteo"
- JSON Data Store

Draw connector lines from Registration and Admin Dashboard down into the API
layer, and from the API layer into the JSON Data Store. Place a padlock badge
on every protected endpoint. Keep all labels short and legible.
```

---

## แบบที่ 3 — ให้ ChatGPT สร้างเป็นโค้ดแผนภาพแทนรูปภาพ (แนะนำสำหรับเล่มรายงาน)

วิธีนี้ได้ข้อความไทยที่ถูกต้อง 100% เพราะเป็นตัวอักษรจริง ไม่ใช่ภาพวาด
นำผลลัพธ์ไปวางในไฟล์ Markdown ได้เลย หรือเปิดใน https://mermaid.live แล้วส่งออกเป็น PNG/SVG

```
ช่วยเขียนโค้ด Mermaid diagram (แบบ flowchart TD) แสดงแผนผังเว็บไซต์
CMU Marathon 2026 พร้อมกำหนดสีให้แต่ละโซนด้วย classDef

โครงสร้าง:

โซนสาธารณะ (สีม่วงอ่อน #ebe0f7 เส้นขอบ #6a2492):
- หน้าแรก / เป็นศูนย์กลาง เชื่อมไปทุกหน้า
- เกี่ยวกับงาน /about
- ประเภทการแข่งขัน /categories
- เส้นทางวิ่ง /course
- ลงทะเบียนวิ่ง /register -> Virtual BIB -> ตรวจสอบ BIB
- ตรวจสอบ BIB /bib
- คำถามที่พบบ่อย /faq

โซนเจ้าหน้าที่ (สีทองอ่อน #fdf0d5 เส้นขอบ #e0a218):
- เข้าสู่ระบบ /admin/login -> ระบบจัดการผู้สมัคร /admin
- ระบบจัดการผู้สมัคร แตกเป็น: สรุปยอด, แยก Onsite/Virtual, ค้นหา, แก้ไขข้อมูล

โซน API (สีเทาอ่อน #f1f1f1):
- POST /api/registrations (สาธารณะ)
- GET /api/registrations (ต้องเข้าสู่ระบบ)
- GET /api/registrations/[bib] (สาธารณะ)
- PUT, DELETE /api/registrations/[bib] (ต้องเข้าสู่ระบบ)
- GET /api/stats (ต้องเข้าสู่ระบบ)
- POST /api/auth/login, POST /api/auth/logout, GET /api/auth/session
- GET /api/weather -> Open-Meteo (บริการภายนอก)

โซนข้อมูล:
- data/registrations.json
- data/admins.json

ให้ใส่สัญลักษณ์กุญแจนำหน้าชื่อ endpoint ที่ต้องเข้าสู่ระบบ
และลากเส้นจากหน้าเว็บไปยัง API ที่หน้านั้นเรียกใช้จริง
ตอบกลับมาเป็นโค้ด Mermaid อย่างเดียว ไม่ต้องอธิบาย
```

---

## เคล็ดลับเมื่อผลลัพธ์ยังไม่ถูกใจ

| ปัญหาที่เจอ | สิ่งที่พิมพ์ต่อใน ChatGPT |
|---|---|
| ตัวอักษรไทยเพี้ยน | "ตัวอักษรไทยในภาพสะกดผิด ช่วยสร้างใหม่โดยใช้ป้ายภาษาอังกฤษทั้งหมด" |
| กล่องเยอะจนอ่านไม่ออก | "ลดรายละเอียดย่อยในแต่ละกล่องออก เหลือแค่ชื่อหน้า และเพิ่มระยะห่างระหว่างกล่อง" |
| ภาพแน่นเกินไป | "จัดใหม่เป็นแนวตั้ง 3 ชั้นจากบนลงล่าง: ส่วนสาธารณะ, ส่วนเจ้าหน้าที่, ชั้น API" |
| สีไม่ตรงกับเว็บ | "ใช้เฉพาะสีม่วง #6a2492, ทอง #f5b731, เทา #f1f1f1 และขาว เท่านั้น" |
| อยากได้ไว้ทำสไลด์ | "สร้างเวอร์ชันพื้นหลังโปร่งใส และอีกเวอร์ชันพื้นหลังสีเข้ม" |

## หลังได้ภาพแล้ว

1. บันทึกลง `docs/images/` ตั้งชื่อ `21-sitemap-infographic.png`
2. ตรวจตัวสะกดในภาพทุกคำ โดยเฉพาะถ้าใช้ป้ายภาษาไทย
3. ใส่ในเล่มรายงานหัวข้อ 3.2 (Sitemap) ควบคู่กับแผนภาพ Mermaid ที่มีอยู่แล้ว
4. ใส่ในสไลด์นำเสนอหน้าที่พูดถึงการออกแบบโครงสร้างเว็บไซต์
