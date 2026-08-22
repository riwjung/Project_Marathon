# Prompt สำหรับทำโลโก้ CMU Chiang Mai Marathon ให้เคลื่อนไหว

ไฟล์ต้นทาง `public/hero/logo.jpg` (1280 × 1280 px)

---

## 0. อ่านตรงนี้ก่อน — Nano Banana ทำวิดีโอไม่ได้

**Nano Banana คือ Gemini 2.5 Flash Image ซึ่งเป็นโมเดลสร้างและแก้ "ภาพนิ่ง"**
ถ้าพิมพ์ว่า "make this logo animated" เข้าไปตรง ๆ จะได้ภาพนิ่งหนึ่งใบที่หน้าตา
เหมือนโลโก้เดิมกลับมา ไม่ได้ไฟล์ที่ขยับได้

สิ่งที่ Nano Banana เก่งจริงและใช้กับงานนี้ได้คือ **การแก้ภาพเดิมโดยรักษาของเดิมไว้**
เราจึงใช้มันผลิต "วัตถุดิบ" แล้วเอาไปทำให้ขยับด้วยวิธีอื่น มี 3 เส้นทาง

| เส้นทาง | ใช้เครื่องมืออะไร | ได้อะไร | เหมาะกับ |
|---|---|---|---|
| **A. Sprite Sheet** | Nano Banana | ภาพเดียวที่มีเปลวไฟ 8 ท่า | GIF / WebM / CSS `steps()` |
| **B. แยกชั้น** | Nano Banana | โลโก้แยกเป็น 3 ชิ้น (ด้าม / เปลวไฟ / ตัวหนังสือ) | **CSS + SVG animation — ดีที่สุดสำหรับเว็บ** |
| **C. Image-to-Video** | Veo 3 / Kling / Runway | คลิปวิดีโอ 3-5 วินาที | วิดีโอเปิดตัว, สไลด์นำเสนอ |

> **ถ้าจะเอาไปใส่ในเว็บจริง ให้ใช้เส้นทาง B**
> เพราะโลโก้บนแถบนำทางมีขนาดแค่ ~40 px วิดีโอหรือ GIF จะเบลอและไฟล์ใหญ่เกินจำเป็น
> ส่วน SVG คมทุกขนาด ไฟล์ไม่กี่ KB พื้นหลังใสจริง และคุมด้วย CSS ได้
> จึงต่อกับกฎ `prefers-reduced-motion` ที่เว็บเรามีอยู่แล้วได้ทันที

---

## 1. สเปกโลโก้ที่ต้องบอกโมเดล

ทุก prompt ต้องอธิบายของเดิมให้แม่น ไม่งั้นโมเดลจะวาดคบเพลิงใหม่เป็นของตัวเอง

| ส่วน | รายละเอียด |
|---|---|
| ทรงรวม | คบเพลิงสไตล์กราฟิกแบน ไม่มีเงา ไม่มีมิติ |
| ด้ามคบเพลิง | ริบบิ้นสีขาวหนา ม้วนเป็นทรงคล้ายเลขเก้า ปากเปิดอยู่บนซ้าย หางเรียวลงล่าง |
| เปลวไฟ | หยดโค้งปลายแหลม **5 ชิ้นแยกกัน** พุ่งขึ้นแล้วสะบัดไปทางขวา ไล่สีเหลืองอำพัน `#F5A623` ไปส้ม `#EF7423` |
| ตัวหนังสือ | `CMU` / `CHIANG MAI` / `MARATHON` สามบรรทัด ตัวพิมพ์ใหญ่ สีขาว ฟอนต์ sans-serif แบบเรขาคณิตตัวแคบ วางในช่องว่างขวาของด้าม |
| พื้นหลัง | ม่วงมะเขือม่วงเข้ม ประมาณ `#2E1A47` |
| สัดส่วน | จัตุรัส 1:1 |

**สีที่ห้ามหลุด** — ขาวล้วน, เหลืองอำพันถึงส้ม, ม่วงเข้ม เท่านั้น
ห้ามเพิ่มสีแดง สีฟ้า หรือประกายทองที่ไม่มีในต้นฉบับ

---

## 2. เส้นทาง A — Sprite Sheet เปลวไฟ 8 เฟรม

**วิธีใช้** อัปโหลด `logo.jpg` เข้า Nano Banana แล้ววาง prompt นี้

การขอ 8 เฟรมมาใน **ภาพเดียว** สำคัญมาก ถ้าสั่งทีละเฟรม 8 ครั้ง
สไตล์เปลวไฟจะเพี้ยนไปคนละทางจนต่อกันเป็นลูปไม่ได้

```
Using the uploaded logo as the exact reference, create a single 4-column
by 2-row sprite sheet (8 cells, square cells, no gaps, no borders,
no labels or numbers).

Every cell contains the SAME torch logo, pixel-identical in these parts:
- the thick white ribbon handle curled into a shape resembling the
  numeral nine, opening at the upper left, tapering to a tail at the bottom
- the white uppercase wordmark "CMU / CHIANG MAI / MARATHON" on three lines,
  same font, same size, same position
- the same deep aubergine purple background (#2E1A47)
- the same overall scale, centering and framing in every cell

The ONLY thing that changes between cells is the flame above the handle.
The flame is a flat vector cluster of five separate curved teardrop shapes
with pointed tips, gradient from amber (#F5A623) at the base to orange
(#EF7423) at the tips, rising upward and curling to the right.

Across the 8 cells the flame should read as one smooth looping cycle:
the teardrops sway left and right, stretch taller and shorter, and the
tips flick, as if licking in a gentle breeze. Cell 8 must flow naturally
back into cell 1 so the loop is seamless. Keep the flame roughly the same
overall height in every cell — no cell should have a dramatically bigger
or smaller flame than the others.

Style: flat vector illustration, hard clean edges, no gradients other than
the amber-to-orange one on the flame, no glow, no drop shadow, no 3D,
no realistic fire, no sparks, no embers, no smoke.
```

**เอาไปทำต่ออย่างไร** ตัดภาพเป็น 8 ช่องแล้วต่อเป็น GIF/WebM หรือใช้ทั้งแผ่นเป็น
พื้นหลัง CSS แล้วเลื่อนตำแหน่งด้วย `animation-timing-function: steps(8)`

---

## 3. เส้นทาง B — แยกชั้นไปทำ SVG/CSS (แนะนำสำหรับเว็บ)

ต้องสั่ง **3 ครั้งแยกกัน** โดยอัปโหลด `logo.jpg` ทุกครั้ง

### B1 — ชิ้นเปลวไฟอย่างเดียว

```
From the uploaded logo, output ONLY the flame cluster at the top —
the five curved teardrop shapes with pointed tips, amber (#F5A623) to
orange (#EF7423) gradient.

Remove the white ribbon handle, remove the wordmark, remove everything else.
Place the flame centered on a completely flat, uniform pure green
background (#00FF00) with no texture, no gradient, no shading and no
anti-aliasing halo, so the background can be keyed out cleanly.

Keep the flame at exactly the same shape, proportions, angle and colours
as in the original. Flat vector style, hard edges, no glow, no shadow.
Square 1:1 image.
```

### B2 — ด้ามคบเพลิงกับตัวหนังสือ ไม่เอาเปลวไฟ

```
From the uploaded logo, output ONLY the white parts — the thick white
ribbon handle curled into a shape resembling the numeral nine, and the
white uppercase wordmark "CMU / CHIANG MAI / MARATHON" on three lines.

Remove the flame entirely. Leave clean empty space where the flame was.
Keep the handle and the wordmark at exactly the same shapes, sizes and
relative positions as the original.

Place them on a completely flat, uniform pure green background (#00FF00)
with no texture, no gradient and no shading. Flat vector style, hard edges,
no glow, no shadow. Square 1:1 image.
```

### B3 — โลโก้เต็มพื้นหลังใส สำหรับใช้ทั่วไป

```
Reproduce the uploaded logo exactly — same torch, same flame, same
wordmark, same proportions and same colours — but replace the purple
background with a completely flat, uniform pure green background (#00FF00),
edge to edge, with no texture, gradient, vignette or shading.

Do not redraw or restyle any element. Do not add glow, shadow, outline,
sparkle or any new decoration. Flat vector style, hard clean edges.
Square 1:1 image at the highest resolution available.
```

> **ทำไมสั่งพื้นเขียว `#00FF00` ไม่สั่งพื้นใส**
> โมเดลตระกูล Gemini ออกไฟล์เป็นภาพทึบ สั่ง "transparent background" มักได้
> ลายตารางหมากรุกวาดมาเป็นภาพจริง ๆ การใช้สีเขียวที่ไม่มีในโลโก้เลย
> ทำให้ลบพื้นออกได้สะอาดใน Photoshop, Figma หรือ remove.bg

**เอาไปทำต่ออย่างไร** ลบพื้นเขียว → import เข้า Figma → `Trace bitmap` เป็นเวกเตอร์
→ export SVG → แล้วเขียน CSS ให้เปลวไฟแต่ละหยดขยับคนละจังหวะ
(หลักการเดียวกับคลื่นน้ำใน `src/components/Loader.js` ที่ทำไว้แล้ว)

---

## 4. เส้นทาง C — ถ้าอยากได้วิดีโอจริง

Nano Banana ทำไม่ได้ ต้องใช้ **Veo 3, Kling, Hailuo หรือ Runway** ซึ่งรับภาพเป็นเฟรมแรก
อัปโหลด `logo.jpg` เป็น start frame แล้วใช้ prompt นี้

```
Animate this logo as a seamless 4-second loop.

The white ribbon handle, the wordmark "CMU / CHIANG MAI / MARATHON" and
the deep purple background stay completely locked — no movement, no scaling,
no rotation, no perspective shift, no camera motion whatsoever. The frame
is perfectly still.

Only the amber-to-orange flame moves: the five teardrop shapes sway gently
side to side, stretch and contract, and their pointed tips flick softly,
as if the torch is burning in a light breeze. The motion is slow, smooth
and calm — never violent or flickering.

Keep the flat vector look throughout: hard clean edges, no realistic fire,
no glow, no sparks, no embers, no smoke, no lens flare, no film grain.
The last frame must match the first frame so the clip loops seamlessly.

Static camera. No zoom. No pan. No text changes.
```

**ข้อควรระวัง** โมเดลวิดีโอชอบ "ขยับกล้อง" เอง ถ้าผลออกมาแล้วตัวหนังสือไหวหรือ
โลโก้ค่อย ๆ ซูม ให้เติมประโยคย้ำท้าย prompt ว่า
`The wordmark must remain perfectly sharp, static and unchanged in every frame.`

---

## 5. สรุปสั้น ๆ

1. อยากได้เร็วที่สุด → **เส้นทาง A** ได้ sprite sheet ในครั้งเดียว
2. อยากได้ของที่ใช้บนเว็บจริงและคมทุกขนาด → **เส้นทาง B** แล้วทำ SVG + CSS
3. อยากได้คลิปไปเปิดในสไลด์นำเสนอ → **เส้นทาง C** ด้วย Veo หรือ Kling

ถ้าเลือกเส้นทาง B แล้วได้ไฟล์ SVG มา บอกได้ ผมเขียน component
ให้เปลวไฟขยับด้วย CSS พร้อมรองรับ `prefers-reduced-motion` แบบเดียวกับที่ทำใน
`Loader.js` คือชะลอความเร็วลงแทนการปิดทั้งหมด
