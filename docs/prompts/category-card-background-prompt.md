# Prompt สำหรับสร้างภาพพื้นหลังการ์ด "ประเภทการแข่งขัน"

Prompt สำหรับสร้างภาพพื้นหลังของการ์ด 4 ใบในส่วนประเภทการแข่งขันบนหน้าแรก
โดยแต่ละใบใช้สัญลักษณ์ของเชียงใหม่คนละอย่างและคนละสี

---

## 1. สเปกการ์ด — ต่างจากการ์ด "ทำไมนักวิ่งถึงไม่ควรพลาด" มาก

**อย่านำกฎจาก [highlight-card-background-prompt.md](highlight-card-background-prompt.md) มาใช้ตรง ๆ**
เพราะการ์ดสองชุดนี้มีรูปทรงและความหนาแน่นของเนื้อหาต่างกันคนละเรื่อง

| | การ์ด "ทำไมไม่ควรพลาด" | การ์ดประเภทการแข่งขัน (เอกสารนี้) |
|---|---|---|
| ขนาดจริง | ~357 × 200 px แนวนอน | **~265 × 290 px แนวตั้ง** |
| อัตราส่วน | 16:9 | **ประมาณ 9:10 เกือบจัตุรัส** |
| เนื้อหาในการ์ด | หัวข้อ + ย่อหน้าสั้น | **5 ชั้น** ระยะทาง, ชื่อ, รายการ 3 บรรทัด, ราคา, ปุ่ม |
| พื้นที่ว่าง | มุมบนซ้ายโล่ง | **แทบไม่มีที่ว่างเลย** |
| พื้นหลังที่การ์ดวางอยู่ | ขาว | ม่วงอ่อน `bg-cmu-50/60` |

**ผลที่ตามมาที่สำคัญที่สุด** การ์ดชุดนี้มีข้อความแน่นตั้งแต่บนจรดล่าง
ภาพจึงต้องเป็น **ลายน้ำ (watermark)** ไม่ใช่ภาพวิว คือรูปทรงเดียวใหญ่ ๆ จาง ๆ
ไม่ใช่ฉากที่มีองค์ประกอบหลายชิ้น

**ตำแหน่งที่ต้องวาง** ให้รูปทรงเกาะ **มุมขวาล่าง แล้วล้นออกนอกกรอบ**
เพราะ

- มุมบนซ้ายคือตัวเลขระยะทางตัวใหญ่ ต้องโล่งสนิท
- ท้ายการ์ดมีปุ่มสีม่วงทึบ อะไรที่อยู่ใต้ปุ่มถูกบังหมด ไม่ต้องวาดตรงนั้น

## 2. สีของแต่ละใบ

ตามที่ต้องการให้แยกสี โดยเลือกสีที่ผูกกับเรื่องของใบนั้นจริง ๆ
แต่ลดความสดลงให้อยู่ร่วมกับม่วง-ทองของเว็บได้

| การ์ด | ระยะทาง | สัญลักษณ์ | สีของรูปทรง | ที่มาของสี |
|---|---|---|---|---|
| 1 | 5 กม. Fun Run | วัดพระธาตุดอยสุเทพ | ทอง `#f5b731` | สีทองของพระธาตุ เป็นสีรองของเว็บอยู่แล้ว |
| 2 | 10.5 กม. Mini | รถแดง | แดงอิฐ `#c0553f` | สีรถแดง ลดความสดเป็นโทนดินเผา |
| 3 | 21.1 กม. Half | ช้าง | เขียวเสจ `#6b8f79` | สีป่าและธรรมชาติ |
| 4 | 42.195 กม. Marathon | ประตูท่าแพ | ม่วงแบรนด์ `#6a2492` | ใบเรือธง ใช้สีหลักของเว็บยึดไว้ |

**ข้อควรรู้** ใบที่ 2 และ 3 ใช้สีที่ยังไม่มีใน design token ของเว็บ
(`globals.css` มีแค่ม่วงกับทอง) ถ้าจะใช้สีพวกนี้ที่อื่นด้วยควรเพิ่มเป็น token ให้เรียบร้อย
ถ้าใช้แค่ในภาพก็ไม่ต้องเพิ่มอะไร

> **ทางเลือกที่อยากให้ชั่งน้ำหนักด้วย** แทนที่จะใช้ 4 สีต่างกัน อาจใช้ **ม่วงเฉดเดียว
> ไล่จากอ่อนไปเข้มตามระยะทาง** คือ 5 กม. `#ebe0f7` → 10.5 กม. `#b993e0` →
> 21.1 กม. `#7b2fa8` → 42.195 กม. `#551b76` ทั้งสี่ค่านี้เป็น design token ที่มีอยู่แล้ว
> ข้อดีคือสีจะสื่อ "ระดับความยาก" ให้ผู้ใช้อ่านออกทันทีโดยไม่ต้องอ่านตัวเลข
> และแบรนด์แน่นกว่า ส่วนสัญลักษณ์ทั้งสี่ยังใช้เหมือนเดิมได้ทุกอย่าง
> ถ้าสนใจแบบนี้ให้เปลี่ยนแค่ค่าสีในบล็อกสไตล์กลาง

## 3. บล็อกสไตล์กลาง (ใช้ร่วมกันทั้ง 4 ใบ)

คัดลอกบล็อกนี้ต่อท้าย prompt เฉพาะของแต่ละใบ **แก้เฉพาะบรรทัด ACCENT COLOR**

```
STYLE (keep identical across all four images):
- Minimal flat vector illustration, single subject rendered as a clean silhouette
  with thin line detail, modern editorial style
- This is a WATERMARK behind text, not a scene. One subject only. No landscape,
  no background scenery, no ground line, no sky.
- Very light and airy: overall brightness above 88%, the image reads as almost
  white at a glance
- ACCENT COLOR: <ใส่สีของใบนั้น>   ← แก้บรรทัดนี้ทีละใบ
- The subject is drawn in very pale tints of the accent colour, roughly 12 to 25
  percent opacity, like a soft watermark
- A few thin darker accent lines may pick out key details, used very sparingly
- Base: pure white #ffffff background
- Composition: the subject sits in the BOTTOM RIGHT corner and is cropped by the
  right and bottom edges of the frame, large in scale
- The entire TOP LEFT half of the image must be completely empty pure white
- Soft gradient fade so the subject dissolves into white toward the upper left
- Flat shapes, no photorealism, no shadows, no 3D, no texture, no gradients
  inside the shapes
- Portrait 3:4 aspect ratio, seamless edges, no border, no frame
- ABSOLUTELY NO TEXT, no letters, no numbers, no logos, no watermark, no signature
- No people
```

---

## 4. Prompt แต่ละใบ

### ใบที่ 1 — Fun Run 5 กม. · วัดพระธาตุดอยสุเทพ

**ชื่อไฟล์** `cat-fun.png` · **สี** ทอง `#f5b731`

```
Create a minimal flat vector watermark illustration of Wat Phra That Doi Suthep,
the famous golden temple of Chiang Mai, Thailand.

SUBJECT (single object only):
- The golden chedi: a tall bell shaped stupa on a square tiered base, drawn as
  simple stacked geometric shapes
- A tiered ceremonial umbrella (chatra) at the very top, drawn as three or four
  small stacked discs on a thin spire
- Simple horizontal banding lines around the bell of the chedi
- Optionally a small section of the temple's stepped platform at its base
- Nothing else. No mountain, no stairs, no trees, no naga, no clouds.

ACCENT COLOR: warm gold #f5b731

[วางบล็อกสไตล์กลางต่อท้ายตรงนี้ พร้อมแก้บรรทัด ACCENT COLOR]
```

### ใบที่ 2 — Mini Marathon 10.5 กม. · รถแดง

**ชื่อไฟล์** `cat-mini.png` · **สี** แดงอิฐ `#c0553f`

```
Create a minimal flat vector watermark illustration of a Chiang Mai red songthaew,
the local shared taxi.

SUBJECT (single object only):
- A small pickup truck seen from a three quarter rear side angle
- The rear passenger cabin is a simple box with an open back, a flat canopy roof,
  and two thin vertical support poles at the corners
- Two bench seats hinted inside with a couple of thin horizontal lines
- Simple round wheels drawn as flat circles
- A small roof rack line on top
- Nothing else. No road, no buildings, no passengers, no exhaust, no motion lines.

ACCENT COLOR: muted brick red #c0553f

[วางบล็อกสไตล์กลางต่อท้ายตรงนี้ พร้อมแก้บรรทัด ACCENT COLOR]
```

### ใบที่ 3 — Half Marathon 21.1 กม. · ช้าง

**ชื่อไฟล์** `cat-half.png` · **สี** เขียวเสจ `#6b8f79`

```
Create a minimal flat vector watermark illustration of a Thai elephant.

SUBJECT (single object only):
- A single elephant standing in profile facing left, drawn as one clean flat
  silhouette with a smooth simplified outline
- Trunk curving gently downward, one visible tusk drawn as a thin curved line
- Large rounded ear drawn as a single flat shape in a slightly deeper tint
- A few thin curved lines suggesting the fold of the ear and the line of the back
- Legs simplified into four sturdy rounded shapes
- Nothing else. No howdah, no decoration, no rider, no grass, no trees.

ACCENT COLOR: muted sage green #6b8f79

[วางบล็อกสไตล์กลางต่อท้ายตรงนี้ พร้อมแก้บรรทัด ACCENT COLOR]
```

### ใบที่ 4 — Marathon 42.195 กม. · ประตูท่าแพ

**ชื่อไฟล์** `cat-full.png` · **สี** ม่วง `#6a2492`

```
Create a minimal flat vector watermark illustration of Tha Phae Gate, the historic
brick city gate of Chiang Mai old town.

SUBJECT (single object only):
- A symmetrical fortress gate: a thick rectangular brick wall block with a tall
  arched opening in the centre
- Crenellated battlements along the top edge, drawn as evenly spaced square teeth
- Two short flanking wall sections stepping down on either side
- A simple grid of thin lines suggesting brick coursing, used very sparingly
- Nothing else. No plaza, no birds, no flags, no people, no sky, no ground.

ACCENT COLOR: deep purple #6a2492

[วางบล็อกสไตล์กลางต่อท้ายตรงนี้ พร้อมแก้บรรทัด ACCENT COLOR]
```

---

## 5. วิธีสร้างให้ได้เป็นชุดเดียวกัน

**สร้างทั้งสี่ใบในบทสนทนาเดียว** แล้วสั่งใบที่ 2, 3, 4 ว่า

```
ใช้สไตล์ น้ำหนักเส้น ระดับความจาง และการจัดวางเหมือนภาพแรกทุกประการ
เปลี่ยนแค่ตัวสัญลักษณ์และสี
```

ถ้าสร้างแยกกันคนละครั้งจะได้ความจางไม่เท่ากัน วางเรียงกันแล้วดูไม่เป็นชุด
ซึ่งเป็นข้อผิดพลาดที่เห็นชัดที่สุดเมื่อการ์ดสี่ใบอยู่ติดกันในแถวเดียว

| เครื่องมือ | สิ่งที่ต้องตั้งเพิ่ม |
|---|---|
| ChatGPT (GPT Image) | ต่อท้ายว่า "portrait 3:4 aspect ratio" |
| Midjourney | `--ar 3:4 --style raw --no text, letters, people, scenery` |
| Adobe Firefly | Content type = Art, Visual intensity = Low, Aspect = Portrait |
| Canva Magic Media | สไตล์ Flat / Minimalist อัตราส่วน Portrait |

## 6. เช็คก่อนนำไปใช้

| จุดตรวจ | เกณฑ์ผ่าน |
|---|---|
| มุมบนซ้าย | ขาวสนิท เพราะเป็นที่ของตัวเลข "42.195 กม." ตัวใหญ่ |
| ความจาง | หรี่ตามองแล้วต้องเกือบไม่เห็นรูป ถ้ายังเห็นชัดคือเข้มเกิน |
| จำนวนวัตถุ | ต้องมีสิ่งเดียวเท่านั้น ถ้ามีฉากหลังโผล่มาให้สร้างใหม่ |
| ตัวอักษร | ต้องไม่มีเลย |
| ความเป็นชุด | วางสี่ใบเรียงกันแล้วต้องเหมือนเป็นชุดเดียวกัน |
| สัดส่วน | แนวตั้ง ไม่ใช่แนวนอน |
| ขนาดไฟล์ | ไม่ต้องย่อเอง `next/image` จัดการให้ |

## 7. การนำไปใส่ในโค้ด

บันทึกลง `public/categories/` แล้วเพิ่มการจับคู่ในหน้าแรก
ชื่อไฟล์ตั้งให้ตรงกับรหัสประเภทใน `src/lib/categories.js` (`FUN`, `MINI`, `HALF`, `FULL`)

```javascript
// จับคู่ภาพพื้นหลังกับรหัสประเภท เก็บแยกจาก CATEGORIES
// เพราะ categories.js ถูกใช้ทั้งฝั่งเซิร์ฟเวอร์และการตรวจสอบข้อมูล
// ไม่ควรผูกเรื่องการแสดงผลเข้าไปปนกับข้อมูลการแข่งขัน
const CATEGORY_BG = {
  FUN: "/categories/cat-fun.png",
  MINI: "/categories/cat-mini.png",
  HALF: "/categories/cat-half.png",
  FULL: "/categories/cat-full.png",
};
```

แล้วแก้ตัวการ์ดในส่วน "ประเภทการแข่งขัน"

```jsx
<div
  key={c.code}
  className="group relative flex flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-cmu-100 transition hover:-translate-y-1 hover:shadow-xl"
>
  <Image
    src={CATEGORY_BG[c.code]}
    alt=""
    fill
    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
    className="pointer-events-none select-none object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white via-white/80 to-white/40"
  />

  {/* เนื้อหาเดิมทั้งหมด ห่อด้วย relative flex flex-col เพื่อให้ลอยเหนือภาพ
      และยังดัน "เลือกรุ่นนี้" ลงล่างสุดได้เหมือนเดิม */}
  <div className="relative flex flex-1 flex-col">
    ...เนื้อหาเดิม...
  </div>
</div>
```

**จุดที่ต้องระวัง** การ์ดเดิมใช้ `flex flex-col` เพื่อจัดปุ่มไว้ล่างสุด
ถ้าห่อเนื้อหาด้วย `<div>` เฉย ๆ โครง flex จะขาด ปุ่มจะลอยขึ้นมาชิดเนื้อหา
ต้องใส่ `flex flex-1 flex-col` ให้ตัวห่อด้วย ตามโค้ดข้างบน

## 8. ถ้าผลลัพธ์ยังไม่ถูกใจ

| ปัญหา | สิ่งที่พิมพ์ต่อ |
|---|---|
| เข้มเกินไป ตัวเลขอ่านยาก | "Much lighter, reduce the subject to about 12 percent opacity, almost invisible" |
| มีฉากหลังโผล่มา | "Remove all background elements, only the single subject on pure white, no ground, no sky" |
| รูปอยู่กลางภาพ | "Move the subject to the bottom right corner and crop it with the right and bottom edges" |
| รายละเอียดเยอะไป | "Simplify into a single clean silhouette, remove all interior detail lines" |
| สี่ใบดูคนละชุด | "Match the line weight, opacity level and placement of the first image exactly" |
| สีสดเกินไป | "Desaturate the accent colour, make it muted and soft, not vivid" |
| รถแดงดูเหมือนรถบรรทุก | "Make it clearly a small pickup truck with an open rear passenger canopy, not a lorry" |
| ช้างดูแปลก | "Simplify the elephant into one smooth clean silhouette in side profile, no anatomical detail" |
