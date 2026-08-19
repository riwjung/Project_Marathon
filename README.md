# CMU Marathon 2026 — Term Project 953712

โครงเริ่มต้น (scaffold) สำหรับเว็บไซต์ CMU Marathon 2026
รายวิชา 953712 Software Frontend Development ภาคเรียนที่ 1/2569

## เริ่มต้นใช้งาน

```bash
npm install
npm run seed:admin   # สร้างบัญชีเจ้าหน้าที่  admin / cmu2026
npm run dev          # http://localhost:3000
npm run test:api     # ชุดทดสอบ API 34 กรณี (ต้องเปิด dev ไว้อีกหน้าต่าง)
npm run build        # ตรวจว่า build ผ่านก่อนส่งงาน
```

ระบบหลังบ้านอยู่ที่ http://localhost:3000/admin (ต้องเข้าสู่ระบบก่อน)

## โครงสร้างโปรเจค

```
src/
  app/
    page.js                       หน้าแรก (hero, countdown, ประเภท, ข้อมูลนักวิ่ง, weather)
    about/ categories/ course/ faq/   หน้าข้อมูล
    register/                     หน้าลงทะเบียน (ฟอร์ม 4 ขั้นตอน)
    bib/                          ค้นหา/แสดง Virtual BIB ด้วยหมายเลข BIB
    admin/                        ระบบหลังบ้านสำหรับเจ้าหน้าที่
    api/
      registrations/              GET (ค้นหา) / POST (สมัคร + ออก BIB)
      registrations/[bib]/        GET / PUT (แก้ไข) / DELETE
      stats/                      สรุปยอดผู้สมัคร
      weather/                    external API — Open-Meteo
  components/                     Navbar, Footer, Countdown, WeatherCard,
                                  RegistrationForm, VirtualBib, BibLookup,
                                  AdminDashboard, Reveal
  lib/
    categories.js                 ประเภทการแข่งขัน + รุ่นอายุ + ฟังก์ชันคำนวณอายุ
    validation.js                 ตรวจสอบฟอร์ม (ใช้ทั้ง client + server)
    db.js                         อ่าน/เขียน JSON file แบบ atomic + serialize
    bib.js                        ออกหมายเลข BIB ไม่ซ้ำ แยกตามประเภท
data/
  registrations.json              ที่เก็บข้อมูลผู้สมัคร (ตามข้อกำหนดโจทย์)
```

## ตัวอย่างการเรียก API

```bash
# สมัครวิ่ง
curl -X POST localhost:3000/api/registrations -H 'Content-Type: application/json' -d '{
  "firstName":"สมชาย","lastName":"ใจดี","gender":"male","birthDate":"1995-05-20",
  "nationality":"ไทย","email":"somchai@example.com","phone":"0812345678",
  "emergencyName":"สมหญิง","emergencyPhone":"0898765432",
  "category":"FULL","raceType":"onsite","shirtSize":"L","acceptTerms":true
}'

# ค้นหา (BIB / ชื่อ / รุ่น) + กรอง onsite-virtual
curl "localhost:3000/api/registrations?q=สมชาย&raceType=onsite"

# แก้ไขข้อมูลนักวิ่ง
curl -X PUT localhost:3000/api/registrations/A0001 \
  -H 'Content-Type: application/json' -d '{"shirtSize":"XL"}'
```

## หมายเหตุสำคัญ

- **External API**: `/api/weather` เรียก Open-Meteo (ไม่ต้องใช้ API key)
  หากรันในเครือข่ายที่บล็อกอยู่จะได้ 502 และการ์ดสภาพอากาศจะซ่อนตัวเองอัตโนมัติ
  ทดสอบบนเครื่องตัวเองจะทำงานปกติ
- **ข้อมูลงานเป็นข้อมูลสมมติ** (วันที่ ค่าสมัคร เส้นทาง) ต้องแทนที่ด้วยข้อมูลจริงจาก
  เพจ CMU Marathon ก่อนส่ง
- **ระบบ admin มี authentication แล้ว** — บัญชีเริ่มต้น `admin` / `cmu2026`
  เปลี่ยนได้ด้วย `npm run seed:admin -- <user> <password>`
  รายละเอียดการออกแบบอยู่ในรายงานหัวข้อ 4.11
- รูปนักวิ่งเก็บเป็น data URL ใน JSON เพื่อความง่าย ถ้าอัปโหลดหลายคนไฟล์จะใหญ่
  ทางเลือกที่ดีกว่าคือเขียนไฟล์ลง `public/uploads/` แล้วเก็บเฉพาะ path
