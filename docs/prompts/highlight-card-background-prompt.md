# Prompt สำหรับสร้างภาพพื้นหลังการ์ด "ทำไมนักวิ่งถึงไม่ควรพลาด"

Prompt สำหรับสร้างภาพพื้นหลังของการ์ด 3 ใบบนหน้าแรก
(`src/app/page.js` ส่วน `HIGHLIGHTS`)

---

## อ่านก่อนใช้ — ข้อจำกัดที่กำหนดหน้าตาของ prompt ทั้งหมด

การ์ดเหล่านี้มี **ข้อความทับอยู่ด้านบน** ไม่ใช่ภาพประกอบที่วางลอย ๆ

| รายการ | ค่าจริงในโค้ด |
|---|---|
| ขนาดการ์ด (จอเดสก์ท็อป) | ประมาณ 357 × 200 px → อัตราส่วนราว 16:9 |
| ขนาดไฟล์ที่ควรทำ | 900 × 500 px (เผื่อจอความละเอียดสูง 2 เท่า) |
| สีหัวข้อ | `#33104a` ม่วงเข้มมาก |
| สีเนื้อความ | `#33104a` ความทึบ 65% |
| ตำแหน่งข้อความ | ชิดซ้าย เริ่มจากมุมบนซ้าย กินพื้นที่เกือบทั้งใบ |

**ผลที่ตามมา** ถ้าภาพพื้นหลังเข้มหรือมีรายละเอียดเยอะ ข้อความภาษาไทยจะอ่านไม่ออกทันที
โดยเฉพาะสระและวรรณยุกต์ที่เป็นเส้นบาง prompt ทุกอันด้านล่างจึงถูกเขียนให้ได้ภาพที่

1. **สว่างมาก** เกือบขาว ค่าความสว่างไม่ต่ำกว่า 85%
2. **รายละเอียดกองอยู่ครึ่งล่างและมุมขวา** ปล่อยมุมบนซ้ายให้ว่างเกือบสนิท
3. **ไม่มีตัวอักษรใด ๆ ในภาพ** เพราะ AI จะใส่ข้อความมั่วมาให้เสมอ

> ถ้าอยากได้การ์ดที่ภาพเด่นชัดแบบเต็มใบ ต้องเปลี่ยนสีข้อความเป็นสีขาวด้วย
> ดูหัวข้อ "ทางเลือก: การ์ดภาพเต็มใบ" ท้ายเอกสาร

---

## บล็อกสไตล์กลาง (ใช้ร่วมกันทั้ง 3 ใบ)

ส่วนนี้ทำให้การ์ดทั้งสามดูเป็นชุดเดียวกัน **ห้ามแก้** เวลาสร้างแต่ละใบ
ให้คัดลอกบล็อกนี้ไปต่อท้าย prompt เฉพาะของแต่ละใบ

```
STYLE (keep identical across all three images):
- Minimal flat vector illustration, geometric, clean, modern editorial style
- Very light and airy: overall brightness above 85%, almost white
- Strict palette only: white #ffffff, pale lavender #f6f2fb, light lilac #ebe0f7,
  soft violet #b993e0, deep purple #6a2492 (use sparingly, thin accents only),
  warm gold #f5b731 (tiny accent, less than 5% of the image)
- Composition: top-left quadrant almost empty white space; all visual interest
  in the lower half and toward the right edge
- Soft gradient fade from the illustration into pure white at the top-left
- Flat shapes, no photorealism, no heavy shadows, no 3D rendering, no gradients
  inside the shapes, thin line work only
- Landscape 16:9, seamless edges, no border, no frame
- ABSOLUTELY NO TEXT, no letters, no numbers, no logos, no watermark, no signature
- No people's faces, no crowds
```

---

## ใบที่ 1 — เส้นทางสวยที่สุดในเชียงใหม่

**ชื่อไฟล์** `card-1-course.webp`
**เนื้อหาที่สื่อ** อ่างแก้ว เชิงดอยสุเทพ ถนนสายต้นไม้ในมหาวิทยาลัย

```
Create a minimal flat vector background illustration for a website card about
a scenic university running route in Chiang Mai, Thailand.

SUBJECT:
- Layered mountain silhouettes suggesting Doi Suthep, drawn as simple overlapping
  geometric shapes in pale lavender and soft violet, occupying the lower right
- A calm reservoir (Ang Kaew lake) as a smooth horizontal band in the lower third,
  with two or three thin white ripple lines
- A gently curving running path drawn as a single thin line sweeping from the
  lower left toward the mountains, hinting at a route
- A few simplified round tree canopies along the path, flat shapes, no trunk detail
- One small gold dot on the path as a marker accent

[วางบล็อกสไตล์กลางต่อท้ายตรงนี้]
```

## ใบที่ 2 — อากาศดีที่สุดของปี

**ชื่อไฟล์** `card-2-weather.webp`
**เนื้อหาที่สื่อ** ธันวาคมเชียงใหม่เย็นสบาย 15-22°C หมอกเช้า

```
Create a minimal flat vector background illustration for a website card about
cool, crisp December morning weather in northern Thailand.

SUBJECT:
- Horizontal bands of morning mist as soft translucent layers in pale lavender,
  stacked across the lower half and fading upward into white
- A low sun disc as a simple flat circle in warm gold, small, sitting near the
  right edge just above the mist layers
- Two or three thin curved lines suggesting a light breeze, drawn sparsely
- A distant flat mountain ridge peeking through the top of the mist, very pale
- Overall feeling: calm, cool, early morning, high key, lots of breathing room

[วางบล็อกสไตล์กลางต่อท้ายตรงนี้]
```

## ใบที่ 3 — เหรียญและเสื้อดีไซน์พิเศษ

**ชื่อไฟล์** `card-3-medal.webp`
**เนื้อหาที่สื่อ** เหรียญและเสื้อออกแบบโดยนักศึกษาคณะวิจิตรศิลป์ ลายล้านนา

```
Create a minimal flat vector background illustration for a website card about
a limited edition marathon finisher medal and race shirt designed by art students.

SUBJECT:
- A circular finisher medal drawn as a flat disc outline in warm gold, positioned
  in the lower right, partially cropped by the edge of the frame
- The medal ribbon as two simple folded flat shapes in soft violet above the disc
- Inside the medal disc, a very simple geometric Lanna-inspired pattern:
  concentric circles and small repeating triangles, thin lines only
- A running shirt silhouette as a flat shape in pale lilac, smaller, placed to the
  left of the medal and slightly behind it, overlapping
- Overall feeling: crafted, special, celebratory but restrained

[วางบล็อกสไตล์กลางต่อท้ายตรงนี้]
```

---

## วิธีใช้กับเครื่องมือแต่ละตัว

| เครื่องมือ | สิ่งที่ต้องตั้งเพิ่ม |
|---|---|
| ChatGPT (GPT Image) | พิมพ์ต่อท้ายว่า "landscape 3:2 aspect ratio" |
| Midjourney | ต่อท้ายด้วย `--ar 16:9 --style raw --no text, letters, watermark, people` |
| Adobe Firefly | เลือก Content type = Art, Visual intensity = Low, Aspect = Widescreen |
| Canva Magic Media | เลือกสไตล์ Flat / Minimalist และอัตราส่วน Landscape |

**สร้างทั้งสามใบในบทสนทนาเดียวกัน** แล้วสั่งใบที่ 2 และ 3 ว่า
"ใช้สไตล์ สี และระดับความสว่างเดียวกับภาพก่อนหน้า" จะได้ชุดที่กลมกลืนกว่าการสร้างแยกกัน

---

## เช็คก่อนนำไปใช้จริง

ทดสอบง่าย ๆ คือ **หรี่ตามองภาพ** ถ้ายังเห็นรูปทรงเข้ม ๆ ตัดกันชัด แปลว่าเข้มเกินไป

| จุดตรวจ | เกณฑ์ผ่าน |
|---|---|
| มุมบนซ้ายของภาพ | เกือบขาวสนิท เพราะเป็นตำแหน่งไอคอนและหัวข้อ |
| ความสว่างรวม | เปิดใน Photoshop หรือ Photopea ดู Histogram แล้วมวลควรกองทางขวา |
| ตัวอักษรในภาพ | ต้องไม่มีเลย ถ้ามีให้สร้างใหม่ อย่าใช้วิธีลบทีหลัง |
| วางเทียบกันสามใบ | ต้องดูเป็นชุดเดียวกัน ไม่ใช่คนละสไตล์ |
| ขนาดไฟล์ | แปลงเป็น `.webp` ให้เหลือไม่เกิน 60 KB ต่อไฟล์ |

---

## การนำไปใส่ในโค้ด

บันทึกไฟล์ลง `public/cards/` แล้วแก้ `src/app/page.js`

**1. เพิ่ม `image` ในข้อมูล `HIGHLIGHTS`**

```javascript
const HIGHLIGHTS = [
  {
    icon: "🏔️",
    title: "เส้นทางสวยที่สุดในเชียงใหม่",
    text: "วิ่งผ่านอ่างแก้ว เชิงดอยสุเทพ และถนนสายต้นไม้ในรั้วมหาวิทยาลัย",
    image: "/cards/card-1-course.webp",
  },
  // ... ใบที่ 2 ใส่ card-2-weather.webp, ใบที่ 3 ใส่ card-3-medal.webp
];
```

**2. แก้ตัวการ์ดให้มีพื้นหลัง**

```jsx
<div
  key={h.title}
  className="relative overflow-hidden rounded-2xl border border-cmu-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cmu-100"
>
  {/* พื้นหลัง — aria-hidden เพราะเป็นภาพตกแต่ง ไม่ใช่เนื้อหา */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-60"
    style={{ backgroundImage: `url(${h.image})` }}
  />
  {/* ฝ้าขาวไล่จากซ้ายบน กันข้อความจมภาพ */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white via-white/85 to-white/40"
  />

  <div className="relative">
    <span className="text-3xl">{h.icon}</span>
    <h3 className="mt-3 text-lg font-bold text-cmu-900">{h.title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-cmu-900/65">{h.text}</p>
  </div>
</div>
```

ปรับ `opacity-60` ขึ้นลงเพื่อหาจุดที่ภาพเห็นชัดพอโดยข้อความยังอ่านง่าย
ถ้าภาพที่ได้เข้มกว่าที่สั่งไว้ ให้ลดลงเป็น `opacity-40`

---

## ทางเลือก: การ์ดภาพเต็มใบ (ถ้าอยากได้แบบเด่นกว่านี้)

ถ้าต้องการให้ภาพเด่นชัดเต็มใบ ต้องเปลี่ยนข้อความเป็นสีขาว จึงต้องสั่งภาพใหม่
โดยแก้บล็อกสไตล์กลางเป็น

```
- Rich deep purple background (#33104a to #6a2492 gradient), NOT light
- Illustration in soft violet and warm gold line work on top of the dark ground
- Lower left area must stay visually calm and dark for white text overlay
- Everything else in the style block stays the same
```

แล้วแก้การ์ดเป็นข้อความสีขาวและเพิ่มฝ้าดำแทน

```jsx
<div aria-hidden="true"
  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cmu-900/90 via-cmu-900/60 to-cmu-900/30" />
<div className="relative">
  <span className="text-3xl">{h.icon}</span>
  <h3 className="mt-3 text-lg font-bold text-white">{h.title}</h3>
  <p className="mt-2 text-sm leading-relaxed text-white/80">{h.text}</p>
</div>
```

**ข้อควรพิจารณา** แบบนี้ดูโดดเด่นกว่า แต่จะแย่งความสนใจจากส่วน "ประเภทการแข่งขัน"
ที่อยู่ถัดลงไป ซึ่งเป็นจุดที่เราต้องการให้ผู้ใช้กดจริง คณะผู้จัดทำจึงเลือกแบบพื้นอ่อน
เป็นค่าตั้งต้น

---

## ถ้าสร้างภาพแล้วยังไม่ถูกใจ

| ปัญหา | สิ่งที่พิมพ์ต่อ |
|---|---|
| ภาพเข้มเกินไป ข้อความจม | "Make it much lighter and more washed out, closer to white, reduce all contrast by half" |
| รายละเอียดเยอะจนรก | "Simplify drastically, remove at least half the elements, more empty white space" |
| มีตัวอักษรโผล่มา | "Remove all text and symbols completely, pure illustration only" |
| สามใบดูคนละสไตล์ | "Redraw using exactly the same color palette, line weight and brightness as the first image" |
| สีเพี้ยนจากเว็บ | "Use only these hex colors: #ffffff #f6f2fb #ebe0f7 #b993e0 #6a2492 #f5b731" |
| มุมบนซ้ายไม่ว่าง | "Move all illustration elements to the bottom and right, leave the top-left third completely empty white" |
