# Prompt สำหรับสร้างภาพของรางวัล — เสื้อ เหรียญ และ BIB

Prompt สำหรับสร้างภาพ **แบบสมจริง** ของสิ่งที่นักวิ่งจะได้รับ เพื่อนำไปทำ component
แสดงของรางวัลบนหน้าแรก

---

## 1. ข้อขัดแย้งที่ต้องตัดสินใจก่อน

โจทย์คือ "สมจริง" แต่ต้อง "ตาม art style ของเว็บ" — สองอย่างนี้ขัดกันตรง ๆ
เพราะสไตล์ของเว็บตอนนี้คือ **flat vector สีจาง ไม่มีเงา ไม่มีมิติ**
ถ้าทำให้แบนตามสไตล์เดิม มันก็จะไม่สมจริง

**วิธีที่เอกสารนี้ใช้แก้** คือแยกว่า "ความสมจริง" กับ "ความเป็นแบรนด์" มาจากคนละที่

| มิติ | มาจากไหน |
|---|---|
| ความสมจริง | วัสดุ (โลหะ ผ้า กระดาษ) แสงสตูดิโอ เงาอ่อน ความลึกของภาพ |
| ความเป็นแบรนด์ | จานสีม่วง-ทองของเว็บ พื้นหลังขาวนวล ลายล้านนาบนเหรียญ องค์ประกอบที่โปร่ง |

ผลลัพธ์จะเป็น **ภาพถ่ายสินค้าในสตูดิโอ** ที่บังเอิญใช้สีเดียวกับเว็บพอดี
ซึ่งวางคู่กับภาพประกอบ flat ที่มีอยู่ได้โดยไม่ตีกัน เพราะทั้งคู่อยู่บนพื้นขาวและจานสีเดียวกัน

## 2. ต่างจาก prompt ของภาพพื้นหลังการ์ดอย่างไร

อย่านำกฎจาก [highlight-card-background-prompt.md](highlight-card-background-prompt.md)
มาใช้กับเอกสารนี้ เพราะเป้าหมายตรงข้ามกัน

| | ภาพพื้นหลังการ์ด | ภาพของรางวัล (เอกสารนี้) |
|---|---|---|
| หน้าที่ | อยู่ **หลัง** ข้อความ | เป็น **พระเอก** ของ component |
| ความเข้ม | จางมาก ห้ามแย่งสายตา | เข้มชัด ต้องแย่งสายตา |
| รายละเอียด | น้อยที่สุด | มากที่สุดเท่าที่จะทำได้ |
| พื้นที่ว่าง | ต้องเว้นมุมบนซ้ายให้ข้อความ | จัดวางได้อิสระ |

## 3. ข้อมูลจริงจากโปรเจคที่ต้องใส่ใน prompt

| รายการ | ค่าจริง |
|---|---|
| ชื่องาน | CMU MARATHON 2026 |
| วันแข่งขัน | 13 ธันวาคม 2569 |
| สีหลัก | ม่วง `#6a2492` เข้มสุด `#33104a` |
| สีรอง | ทอง `#f5b731` |
| ประเภทและอักษรนำหน้า BIB | Fun Run 5 กม. = F, Mini 10.5 กม. = M, Half 21.1 กม. = H, Marathon 42.195 กม. = A |
| รูปแบบหมายเลข BIB | อักษรนำหน้า + เลข 4 หลัก เช่น `A0001` |
| ที่มาของดีไซน์ | ออกแบบโดยนักศึกษาคณะวิจิตรศิลป์ ผลิตจำนวนจำกัด |
| ของที่ได้รับ | เสื้อนักวิ่ง, BIB, เหรียญ finisher, ถ้วยรางวัล (Overall 1-5 และตามรุ่นอายุ) |

## 4. ปัญหาตัวอักษร — เรื่องที่ต้องวางแผนก่อนสร้างภาพ

BIB มีตัวเลขและชื่องานอยู่บนตัวมัน ส่วนเสื้อมักมีโลโก้ **โมเดลสร้างภาพเขียนตัวอักษรผิดเสมอ**
โดยเฉพาะภาษาไทย และแม้แต่ภาษาอังกฤษก็มักสะกดเพี้ยนเมื่อเป็นข้อความยาว

มี 3 ทางเลือก เรียงตามคุณภาพผลลัพธ์

### ทางที่ 1 — สร้างภาพเปล่า แล้วซ้อนข้อความจริงด้วย HTML (แนะนำที่สุด)

สั่งให้ BIB เป็นกระดาษเปล่า ๆ ไม่มีตัวอักษรเลย แล้วใช้ CSS วางข้อความจริงทับลงไป
ได้ตัวอักษรคมชัด สะกดถูก แก้ทีหลังได้ และ**ใช้ฟอนต์เดียวกับเว็บ**

โปรเจคนี้มีคอมโพเนนต์ `VirtualBib` ที่เรนเดอร์ BIB จริงอยู่แล้วที่
[src/components/VirtualBib.js](../../src/components/VirtualBib.js) จึงใช้ของจริงได้เลย
ไม่ต้องให้ AI วาด BIB ด้วยซ้ำ

### ทางที่ 2 — ให้มีเฉพาะตัวเลข ไม่มีคำ

ตัวเลขล้วนออกมาถูกบ่อยกว่าคำมาก สั่งว่าให้ BIB มีแค่ `0 1 2 3` ตัวใหญ่ ๆ
แล้วเว้นที่ว่างด้านบนไว้ ยอมรับได้ถ้าไม่ซีเรียส

### ทางที่ 3 — ยอมให้มีข้อความ แล้วเลือกภาพที่สะกดถูก

สร้างหลายรอบแล้วคัดเอาอันที่ถูก เสียเวลาและมักไม่ได้เป๊ะ **ไม่แนะนำถ้าจะส่งเป็นงาน**

> prompt ด้านล่างทุกอันเขียนตาม **ทางที่ 2** เป็นค่าตั้งต้น
> และมีบรรทัดให้สลับไปทางที่ 1 กำกับไว้

---

## 5. Prompt หลัก — ของรางวัลทั้งหมดในรูปเดียว

ใช้เป็นภาพเปิดของ component อัตราส่วน 3:2 แนวนอน

```
A photorealistic studio product photograph showing a complete marathon race kit
laid out together: a folded running shirt, a finisher medal on its ribbon, and a
race number bib. Editorial product photography for a premium university marathon
event.

LAYOUT (flat lay, shot from directly above):
- Center: a neatly folded technical running shirt in deep purple, made of
  lightweight breathable performance fabric with a visible fine mesh texture
- Right: a heavy die-cast metal finisher medal, brushed gold finish with polished
  bevelled edges, hanging from a wide deep purple woven ribbon that curves
  naturally across the frame
- Left: a race number bib printed on matte white Tyvek paper with four large bold
  numerals, four small reinforced corner holes, sitting slightly overlapping the
  shirt
- Small gold safety pins scattered loosely near the bib

MEDAL DESIGN:
- Circular, roughly 70mm, with concentric raised rings
- Engraved geometric Lanna-inspired pattern around the outer ring: repeating
  triangles and small diamond shapes
- Center features a raised relief of a layered mountain silhouette suggesting
  Doi Suthep, with a small stylized temple spire at the peak
- Subtle purple enamel inlay filling the recessed areas, contrasting the gold

MATERIALS AND LIGHT:
- Soft large diffused key light from the upper left, gentle fill from the right
- Realistic soft contact shadows under every object, no harsh shadows
- Genuine metallic specular highlights on the medal, matte non-reflective fabric
  on the shirt, slightly rough paper texture on the bib
- Shallow but not extreme depth of field, every object readable

COLOR AND BACKGROUND:
- Background: a clean seamless off-white surface with a very faint warm lavender
  tint, softly lit, no props, no clutter
- Strict palette: deep purple #6a2492, dark plum #33104a, warm gold #f5b731,
  off-white #f6f2fb
- Bright, airy, high key overall exposure

TEXT RULE:
- The bib shows ONLY four large numerals and nothing else
- No event name, no words, no logos, no letters anywhere in the image
- No watermark, no signature

Landscape 3:2 aspect ratio, high resolution, sharp focus, commercial quality.
```

**ถ้าจะใช้ทางที่ 1** ให้แทนบล็อก TEXT RULE ด้วย

```
TEXT RULE:
- The bib is completely blank matte white paper with no printing whatsoever
- No numerals, no words, no logos, no letters anywhere in the image
```

---

## 6. Prompt แยกชิ้น — สำหรับ component แบบ 3 ช่อง

ถ้าจะทำ component เป็น 3 การ์ดเรียงกัน ให้สร้างแยกทีละชิ้น อัตราส่วน 1:1
**สร้างในบทสนทนาเดียวกันทั้งสามชิ้น** แล้วสั่งชิ้นที่ 2 และ 3 ว่า
"ใช้แสง พื้นหลัง และโทนสีเดียวกับภาพแรก" ไม่งั้นจะได้คนละชุด

### 6.1 เสื้อนักวิ่ง

```
A photorealistic studio product photograph of a single technical running shirt for
a university marathon, shown alone on a clean seamless off-white background.

- Short sleeve performance running shirt in deep purple #6a2492
- Lightweight breathable polyester with a visible fine mesh texture and flatlock
  seams, subtle sheen typical of athletic fabric
- Thin warm gold #f5b731 piping along the sleeve cuffs and the side panels
- A geometric Lanna-inspired band pattern printed across the upper chest in a
  slightly lighter purple, repeating triangles and diamonds, tone on tone
- Presented on an invisible mannequin so the shirt holds a natural 3D body shape,
  floating slightly above the surface with a soft contact shadow beneath
- Soft large diffused light from the upper left, gentle fill from the right
- Background: seamless off-white #f6f2fb, softly lit, completely empty
- Absolutely no text, no letters, no numbers, no logos, no brand marks
- Square 1:1, high resolution, sharp focus, commercial product photography
```

### 6.2 เหรียญ finisher

```
A photorealistic studio product photograph of a single marathon finisher medal,
shown alone on a clean seamless off-white background.

- Heavy die-cast metal medal, roughly 70mm, brushed gold finish with polished
  bevelled edges and realistic metallic specular highlights
- Engraved geometric Lanna-inspired pattern around the outer ring: repeating
  triangles and small diamond shapes
- Center features a raised relief of a layered mountain silhouette suggesting
  Doi Suthep with a small stylized temple spire at the peak
- Deep purple enamel inlay filling the recessed background areas, contrasting
  against the raised gold relief
- Hanging from a wide deep purple #6a2492 woven ribbon that falls naturally and
  curves softly into the frame from the top
- Shot at a slight three quarter angle so the raised relief catches the light and
  reads as genuinely three dimensional, not flat
- Soft large diffused light from the upper left, gentle fill from the right,
  soft contact shadow beneath
- Background: seamless off-white #f6f2fb, softly lit, completely empty
- Absolutely no text, no letters, no numbers, no logos
- Square 1:1, high resolution, macro sharpness on the engraving
```

### 6.3 BIB

```
A photorealistic studio product photograph of a single marathon race number bib,
shown alone on a clean seamless off-white background.

- Rectangular race bib printed on matte white Tyvek paper with a slightly rough
  fibrous texture and very subtle natural creases
- Four large bold numerals printed in dark plum #33104a, centered
- A deep purple #6a2492 band across the top edge and a thin warm gold #f5b731
  line across the bottom edge
- A narrow geometric Lanna-inspired pattern strip running down the left edge
- Four small reinforced round holes, one in each corner
- Two gold safety pins resting loosely beside the bib
- Lying almost flat with one corner lifting very slightly, casting a soft
  realistic contact shadow
- Soft large diffused light from the upper left, gentle fill from the right
- Background: seamless off-white #f6f2fb, softly lit, completely empty
- ONLY the four numerals may appear, no other text, no words, no logos
- Square 1:1, high resolution, sharp focus
```

---

## 7. ตัวเลือกเพิ่ม — ถ้าอยากใส่ถ้วยรางวัลด้วย

หน้าแรกระบุว่ามี "ถ้วยรางวัล Overall 1-5 และรางวัลตามรุ่นอายุทุกรุ่น"
ถ้าอยากให้ครบจริง ๆ ให้เติมบล็อกนี้เข้าไปใน prompt หลัก

```
- Add a slender modern trophy at the back of the arrangement: a tapered gold
  metal cup on a dark plum wooden base, simple contemporary silhouette, partially
  out of focus so it sits behind the shirt and medal without competing
```

**ข้อควรพิจารณา** ใส่ของสี่ชิ้นในภาพเดียวจะเริ่มแน่นและแต่ละชิ้นเล็กลง
ถ้าจุดประสงค์คือโชว์ของที่นักวิ่ง**ทุกคน**ได้รับ ถ้วยรางวัลไม่ควรอยู่ด้วยซ้ำ
เพราะเป็นของเฉพาะผู้ชนะ อาจทำให้เข้าใจผิด

---

## 8. การตั้งค่าตามเครื่องมือ

| เครื่องมือ | สิ่งที่ต้องตั้งเพิ่ม |
|---|---|
| ChatGPT (GPT Image) | ต่อท้ายว่า "photorealistic, landscape 3:2" หรือ "square 1:1" |
| Midjourney | `--ar 3:2 --style raw --stylize 150 --no text, letters, words, logo, watermark` |
| Adobe Firefly | Content type = **Photo**, Visual intensity สูง, เปิด Lighting = Studio light |
| Canva Magic Media | เลือกสไตล์ Photo หรือ Product ไม่ใช่ Illustration |

Firefly มักได้ผลดีที่สุดกับงานถ่ายสินค้า เพราะฝึกกับภาพสต็อกเชิงพาณิชย์โดยตรง

## 9. เช็คก่อนนำไปใช้

| จุดตรวจ | เกณฑ์ผ่าน |
|---|---|
| ตัวอักษร | ต้องไม่มีคำใด ๆ ถ้ามีให้สร้างใหม่ อย่าลบทีหลัง |
| จำนวนสิ่งของ | นับให้ครบและไม่เกิน AI ชอบแถเหรียญมาสองอัน |
| เงา | ต้องมีเงาสัมผัสใต้ของทุกชิ้น ถ้าไม่มีจะดูเหมือนภาพตัดแปะ |
| จานสี | ม่วงต้องเป็นม่วงเว้าของเว็บ ไม่ใช่ม่วงน้ำเงินหรือชมพู |
| พื้นหลัง | ขาวนวลสะอาด ไม่มีของอื่นโผล่ |
| ความคมของลาย | ลายล้านนาบนเหรียญต้องอ่านออก ไม่เละเป็นก้อน |
| ชุดเดียวกัน | ถ้าทำ 3 ภาพแยก ต้องแสงและพื้นหลังเหมือนกัน |
| ขนาดไฟล์ | ไม่ต้องย่อเอง ใส่ผ่าน `next/image` แล้วระบบย่อและแปลง WebP ให้ |

## 10. ข้อมูลสำหรับตอนทำ component

ระบุไว้เพื่อให้สร้างภาพในสัดส่วนที่ใช้ได้จริงตั้งแต่แรก ไม่ต้องมาครอปทีหลัง

| รูปแบบ component | ภาพที่ต้องใช้ | อัตราส่วน |
|---|---|---|
| ภาพใหญ่ภาพเดียวเต็มความกว้าง | prompt หัวข้อ 5 | 3:2 แนวนอน |
| การ์ด 3 ช่องเรียงกัน | prompt หัวข้อ 6 ทั้งสามอัน | 1:1 ต่อชิ้น |
| ภาพใหญ่ซ้าย + รายการขวา | prompt หัวข้อ 5 | 1:1 หรือ 4:5 แนวตั้ง |

บันทึกลง `public/rewards/` แล้วเรียกผ่าน `next/image` เหมือนที่ทำกับ `public/cards/`
ซึ่งย่อจาก PNG 780 KB เหลือ WebP 3.2 KB มาแล้ว

**หมายเหตุเรื่อง BIB** ถ้าเลือกทางที่ 1 ในหัวข้อ 4 จะไม่ต้องสร้างภาพ BIB เลย
ให้ใช้คอมโพเนนต์ `VirtualBib` ที่มีอยู่แล้วมาแสดงคู่กับภาพเสื้อและเหรียญแทน
ได้เปรียบตรงที่เป็นของจริงจากระบบ และเปลี่ยนตามข้อมูลผู้สมัครได้

## 11. ถ้าผลลัพธ์ยังไม่ถูกใจ

| ปัญหา | สิ่งที่พิมพ์ต่อ |
|---|---|
| ดูเหมือนภาพวาด ไม่เหมือนภาพถ่าย | "More photorealistic, real studio product photography, real materials and real light, not an illustration" |
| มีตัวอักษรมั่วโผล่มา | "Remove all text completely, the bib must be blank" |
| ม่วงเพี้ยนเป็นน้ำเงินหรือชมพู | "The purple must be exactly #6a2492, a warm violet purple, not blue and not magenta" |
| เหรียญดูแบน ไม่เหมือนโลหะ | "The medal must look like heavy die-cast metal with real specular highlights and visible depth in the engraving" |
| ภาพมืดหรือดรามาเกินไป | "Brighter, high key lighting, soft and airy, light background" |
| ของกองแน่นเกินไป | "More negative space between the objects, simpler arrangement" |
| เสื้อดูเหมือนแขวนไม้แขวน | "Use an invisible mannequin so the shirt holds a natural body shape" |
| สามภาพดูคนละชุด | "Match the lighting direction, background tone and exposure of the first image exactly" |
