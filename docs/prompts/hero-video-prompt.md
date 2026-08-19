# Prompt สำหรับสร้างวิดีโอพื้นหลัง Hero Section

Prompt สำหรับสร้างวิดีโอที่จะใช้เป็นพื้นหลังของ hero section หน้าแรก
คอนเซปต์: ปล่อยตัวนักวิ่ง → ถอยกล้องออกเห็นดอยสุเทพ → ของรางวัล

---

## 1. สิ่งที่ยังไม่รู้ และผลกระทบ

ผมยังไม่เห็น source ของ `@reactbits-pro/hero-9` จึงไม่ทราบว่ามันวางวิดีโอไว้ตรงไหน
ใช้ mask หรือ overlay แบบใด และข้อความอยู่ตำแหน่งไหน

เอกสารนี้จึงออกแบบจาก **hero ที่มีอยู่จริงในโปรเจคนี้** ซึ่งข้อความทั้งหมดชิดซ้าย
ได้แก่ ป้ายวันที่ หัวข้อใหญ่ 2 บรรทัด ย่อหน้าอธิบาย ปุ่ม 2 ปุ่ม และนาฬิกานับถอยหลัง
กินพื้นที่ราวครึ่งซ้ายของจอและเกือบเต็มความสูง

**ผลที่ตามมา** วิดีโอต้องมีฝั่งซ้ายที่ "เงียบ" คือมืดสม่ำเสมอหรือไม่มีรายละเอียดวิ่งไปมา
ไม่งั้นข้อความสีขาวจะอ่านไม่ออกตอนภาพเคลื่อน ทุก prompt ด้านล่างจึงกำหนดให้
**แอ็กชันหลักอยู่ฝั่งขวาของเฟรม**

พอแนบ source ของ hero-9 มาแล้วให้บอกอีกที ถ้าข้อความมันอยู่กลางจอ
prompt ต้องเปลี่ยนเป็นให้แอ็กชันอยู่ขอบซ้าย-ขวาแทน

## 2. ข้อจำกัดของ AI สร้างวิดีโอ ที่กำหนดรูปร่างของ prompt ทั้งหมด

### 2.1 ทำเป็นคลิปเดียวจบไม่ได้

สิ่งที่คุณอธิบายมามี 3 ฉากที่ต่างกันคนละเรื่อง — ปล่อยตัวนักวิ่ง, วิวดอยสุเทพ, ของรางวัล
โมเดลปัจจุบันสร้างได้ครั้งละ **5-10 วินาที** และรักษาความต่อเนื่องข้ามการเปลี่ยนฉาก
ขนาดนั้นไม่ได้ ถ้าใส่ทั้งหมดในprompt เดียวจะได้ภาพที่บิดเบี้ยวและของกลายร่างกลางคัน

**ต้องแยกเป็น 3 ช็อต แล้วนำมาต่อกัน** ในโปรแกรมตัดต่อ (CapCut, DaVinci Resolve ใช้ฟรีทั้งคู่)

### 2.2 ตัวอักษรในวิดีโอจะเพี้ยน

เหมือนกับภาพนิ่ง ห้ามสั่งให้มีชื่องาน หมายเลข BIB หรือโลโก้ในวิดีโอ
ข้อความจริงทั้งหมดจะซ้อนด้วย HTML อยู่แล้ว ซึ่งคมชัดกว่าและแก้ได้ทีหลัง

### 2.3 ฝูงชนและใบหน้ามักเพี้ยน

นักวิ่งหลายคนพร้อมกันเป็นจุดที่โมเดลพังบ่อยที่สุด — แขนขาเกิน ใบหน้าบิด
**ทางแก้คือถ่ายจากด้านหลัง มุมสูง หรือทำเป็นเงาย้อนแสง** พร้อม motion blur
ซึ่งนอกจากเลี่ยงปัญหาแล้วยังดูเป็นหนังมากกว่าด้วย

### 2.4 วิดีโอพื้นหลังต้องวนซ้ำได้เนียน

ผู้ใช้จะเห็นมันวนไปเรื่อย ๆ ถ้าจุดต่อกระตุกจะสะดุดตามาก มีวิธีแก้ในหัวข้อ 6

## 3. โครงสร้าง 3 ช็อต

| ช็อต | เนื้อหา | ความยาว | การเคลื่อนกล้อง |
|---|---|---|---|
| A | ปล่อยตัวนักวิ่ง | 3-4 วิ | ดันเข้าช้า ๆ หรืออยู่นิ่ง |
| B | ถอยออกเห็นดอยสุเทพ | 4-5 วิ | ถอยกล้องและยกขึ้น |
| C | ของรางวัล | 3-4 วิ | แพนช้า ๆ หรือหมุนรอบ |

รวมประมาณ **10-13 วินาที** ซึ่งเป็นความยาวที่เหมาะกับ hero loop
สั้นกว่านี้จะรู้สึกวนถี่ ยาวกว่านี้ไฟล์จะใหญ่โดยไม่จำเป็น

---

## 4. Prompt แต่ละช็อต

### ช็อต A — ปล่อยตัวนักวิ่ง

```
Cinematic slow motion shot of the mass start of a large city marathon at dawn.

- Hundreds of runners surging forward through a start gate, shot from an elevated
  position behind and slightly above the crowd so we see backs, shoulders and
  motion, no clear faces
- Runners are silhouetted against low golden morning sunlight streaming from the
  right side of the frame, creating strong backlit rim light on their shoulders
- Visible cool morning mist and breath vapour in the cold air, dust and light
  particles catching the sun
- Shallow depth of field, foreground runners slightly blurred with natural motion
  blur, mid ground in focus
- The dense crowd occupies the RIGHT two thirds of the frame; the LEFT third is
  open shaded road and soft dark mist with no detail
- Colour grade: deep purple and violet shadows, warm gold highlights, desaturated
  cool midtones
- Camera: very slow push in, steady, no shake, no whip pans
- Anamorphic cinematic look, film grain, 24fps motion cadence

Absolutely no text, no banners with writing, no logos, no race numbers, no
readable signage anywhere in the frame.
```

### ช็อต B — ถอยออกเห็นดอยสุเทพ

นี่คือช็อตที่ขายคอนเซปต์ "วิ่งสู่ดอย" ควรทุ่มเวลากับช็อตนี้มากที่สุด

```
Cinematic aerial shot pulling back and rising away from a stream of marathon
runners on a tree lined road, revealing a large misty mountain behind them.

- Starts close on a ribbon of runners moving along a curving road lined with tall
  green trees, seen from above
- The camera pulls back and cranes upward smoothly and continuously, the runners
  becoming small, revealing the wide landscape
- A tall forested mountain dominates the RIGHT side of the frame as it is
  revealed, its ridges layered in morning haze, with a tiny golden temple spire
  catching sunlight near the summit
- A calm reservoir glints in the mid ground below the mountain
- Low golden sunrise light from the right, long soft shadows, layers of cool mist
  sitting in the valleys
- The LEFT third of the frame stays open sky and soft haze with no detail
- Colour grade: violet and deep purple in the shadows and haze, warm gold on the
  sunlit ridges
- Camera: one single continuous smooth drone pull back and rise, no cuts, no
  shake, slow and graceful

Absolutely no text, no logos, no signage, no readable writing anywhere.
```

### ช็อต C — ของรางวัล

```
Cinematic macro product shot of a marathon race kit resting on a soft off white
surface, slowly revealed by moving light.

- A heavy gold finisher medal with deep purple enamel inlay and an engraved
  geometric pattern of repeating triangles and diamonds, attached to a wide deep
  purple woven ribbon
- Beside it a neatly folded deep purple technical running shirt with visible fine
  mesh fabric texture
- A blank matte white race bib with no printing on it, one corner lifting slightly
- Objects arranged in the RIGHT half of the frame, the LEFT half is empty softly
  lit surface falling into shadow
- Extremely shallow depth of field, focus racking slowly across the medal so the
  engraving catches a moving highlight
- Warm golden key light sweeping slowly from the right, deep violet shadows
- Fine dust particles drifting slowly in the light beam
- Camera: very slow lateral drift to the left combined with a gentle focus pull
- Macro lens, cinematic, film grain, high production value

Absolutely no text, no numbers, no letters, no logos anywhere in the frame.
The bib must be completely blank.
```

---

## 5. วิธีที่ให้ผลดีกว่ามาก — Image to Video

**นี่คือคำแนะนำสำคัญที่สุดในเอกสารนี้**

แทนที่จะพิมพ์ prompt แล้วหวังว่าจะได้ภาพตรงใจ ให้ทำสองขั้น

1. สร้าง **ภาพนิ่ง** ให้ได้เฟรมที่พอใจก่อน โดยใช้ prompt จาก
   [race-kit-showcase-prompt.md](race-kit-showcase-prompt.md) สำหรับช็อต C
   และ prompt ในเอกสารนี้สำหรับช็อต A และ B
2. อัปโหลดภาพนั้นเข้าโหมด **image to video** แล้วสั่งเฉพาะการเคลื่อนไหว

**ทำไมถึงดีกว่า**

- คุมองค์ประกอบและสีได้แน่นอน เพราะเฟรมแรกคือภาพที่เลือกเองแล้ว
- ได้แบรนด์ตรงกันทั้งสามช็อต เพราะสร้างภาพนิ่งชุดเดียวกันมาก่อน
- ประหยัดกว่ามาก เพราะสร้างภาพนิ่งใหม่ถูกกว่าสร้างวิดีโอใหม่หลายรอบ
- ช็อต C ใช้ภาพของรางวัลที่ทำไว้แล้วได้เลย ไม่ต้องเริ่มใหม่

**prompt สำหรับขั้นที่ 2 ให้สั้นและพูดถึงแค่การเคลื่อนไหว**

```
ช็อต A:  Slow push in. The runners surge forward with natural motion blur.
         Mist and dust drift through the backlight. Camera steady, no shake.

ช็อต B:  Smooth continuous drone pull back and rise, revealing the mountain
         behind. Haze drifts slowly. One single move, no cuts.

ช็อต C:  Very slow lateral camera drift to the left with a gentle focus pull
         across the medal. Dust particles float slowly in the light.
```

---

## 6. ทำให้วนซ้ำเนียน

วิดีโอ hero จะวนไม่หยุด ถ้าจุดต่อกระตุกจะสะดุดตามาก มี 3 วิธี เรียงตามคุณภาพ

| วิธี | วิธีทำ | ผล |
|---|---|---|
| **Cross fade** (แนะนำ) | ตัดต่อให้ 1 วินาทีสุดท้ายจางซ้อนกับ 1 วินาทีแรก | เนียนที่สุด ทำง่าย |
| จบด้วยเฟรมมืด | ให้ช็อต C จบด้วยการเฟดเป็นสีม่วงเข้ม และช็อต A เริ่มจากสีม่วงเข้ม | เนียนดี ดูตั้งใจ |
| Ping pong | เล่นไปกลับ | ง่ายสุดแต่ดูแปลกเพราะคนวิ่งถอยหลัง ไม่แนะนำ |

## 7. การตั้งค่าตามโมเดล

| โมเดล | จุดแข็ง | สิ่งที่ต้องตั้ง |
|---|---|---|
| **Google Veo 3** | การเคลื่อนกล้องแบบ drone ดีที่สุด เหมาะกับช็อต B | ระบุ `16:9`, ปิดเสียงทีหลัง |
| **Sora 2** | เข้าใจ prompt ยาวและซับซ้อนดี | ระบุความยาวเป็นวินาทีให้ชัด |
| **Kling 2.x** | image to video ดีมาก เหมาะกับช็อต C | ใช้โหมด Professional, Creativity ต่ำเพื่อให้ยึดภาพต้นฉบับ |
| **Runway Gen-4** | คุมกล้องได้ละเอียดผ่าน Camera Control | ตั้ง motion ต่ำ เพื่อไม่ให้ภาพเดือด |
| **Luma Dream Machine** | ราคาถูก ใช้ลองไอเดียก่อน | คุณภาพรองลงมา ใช้ทดสอบองค์ประกอบ |

**คำแนะนำ** ถ้ามีงบจำกัด ทุ่มไปที่ **ช็อต B ช็อตเดียว** แล้วใช้เป็น hero
เพราะเป็นช็อตที่สื่อคอนเซปต์ "วิ่งสู่ดอย" ได้ครบที่สุดในตัวเอง
ส่วนของรางวัลไปโชว์เป็นภาพนิ่งใน component แยกตามที่วางไว้แล้ว

## 8. สเปกไฟล์สำหรับใช้บนเว็บ

วิดีโอ hero เป็นสาเหตุอันดับต้น ๆ ที่ทำให้เว็บโหลดช้า ต้องบีบอัดก่อนเสมอ

| รายการ | ค่าที่ควรใช้ | เหตุผล |
|---|---|---|
| ความละเอียด | 1920×1080 | สูงกว่านี้ไม่คุ้มสำหรับพื้นหลังที่มีฝ้าทับ |
| รูปแบบ | `.webm` (VP9) เป็นหลัก + `.mp4` (H.264) สำรอง | Safari รุ่นเก่ายังต้องใช้ mp4 |
| ขนาดไฟล์ | **ไม่เกิน 4 MB** | เกินกว่านี้มือถือเน็ตช้าจะเห็นแต่จอเปล่า |
| เฟรมเรต | 24-30 fps | สูงกว่านี้ไฟล์ใหญ่โดยไม่จำเป็น |
| เสียง | **ตัดออกทั้งหมด** | เบราว์เซอร์บล็อก autoplay ที่มีเสียง และเปลืองขนาดไฟล์ |
| ภาพ poster | JPG หรือ WebP 1 เฟรมจากวิดีโอ | แสดงทันทีระหว่างวิดีโอยังโหลดไม่เสร็จ |

คำสั่งบีบอัดด้วย ffmpeg

```bash
# webm ตัวหลัก
ffmpeg -i hero-raw.mp4 -an -c:v libvpx-vp9 -crf 36 -b:v 0 -vf scale=1920:-2 hero.webm

# mp4 สำรอง
ffmpeg -i hero-raw.mp4 -an -c:v libx264 -crf 26 -preset slow -vf scale=1920:-2 hero.mp4

# ภาพ poster จากวินาทีที่ 2
ffmpeg -i hero-raw.mp4 -ss 2 -vframes 1 -q:v 3 hero-poster.jpg
```

## 9. สิ่งที่ต้องเตรียมให้ครบก่อนทำ component

วางไฟล์ทั้งหมดใน `public/hero/`

```
hero.webm          วิดีโอหลัก ไม่เกิน 4 MB ไม่มีเสียง
hero.mp4           สำรองสำหรับ Safari
hero-poster.jpg    เฟรมนิ่งสำหรับแสดงระหว่างโหลด
```

ตอนทำ component จะต้องจัดการเพิ่มอีก 3 เรื่อง ซึ่งผมทำให้ได้ตอนได้ไฟล์แล้ว

1. **ฝ้าทับ** ไล่จากม่วงเข้มฝั่งซ้ายไปโปร่งฝั่งขวา ให้ข้อความขาวอ่านออก
   และยังคงสีม่วงประจำแบรนด์ไว้
2. **`prefers-reduced-motion`** ต้องหยุดวิดีโอและแสดงภาพ poster แทน
   เว็บนี้เคารพค่านี้อยู่แล้วในส่วน `.reveal` และตัวโหลด ต้องทำให้สม่ำเสมอ
3. **ไม่ให้โหลดวิดีโอบนมือถือ** ที่เน็ตช้า แสดง poster อย่างเดียว
   เพราะ 4 MB บนเน็ตมือถือคือหลายวินาทีที่ผู้ใช้เห็นจอเปล่า

## 10. เช็คก่อนนำไปใช้

| จุดตรวจ | เกณฑ์ผ่าน |
|---|---|
| ตัวอักษรในภาพ | ต้องไม่มีเลย ป้าย ผ้าใบ เสื้อ ต้องเปล่าหมด |
| ใบหน้า | ต้องไม่มีหน้าคนชัด ๆ ที่ดูบิดเบี้ยว |
| แขนขา | นับให้ครบ โมเดลชอบแถขาที่สาม |
| ฝั่งซ้ายของเฟรม | ต้องเงียบพอให้ข้อความขาวอ่านออก |
| จุดวนซ้ำ | เล่นวน 3 รอบแล้วต้องไม่รู้สึกสะดุด |
| สี | ม่วง-ทอง ไม่ใช่ฟ้า-ส้มแบบหนังฮอลลีวูดทั่วไป |
| ขนาดไฟล์ | เปิด DevTools แท็บ Network ดูว่าไม่เกิน 4 MB |
| ปิด motion | เปิดโหมดลดการเคลื่อนไหวในระบบแล้วต้องเห็นภาพนิ่ง |

## 11. ถ้าผลลัพธ์ยังไม่ถูกใจ

| ปัญหา | สิ่งที่พิมพ์ต่อ |
|---|---|
| ภาพเดือด รายละเอียดเปลี่ยนไปมา | "Reduce motion strength, keep the scene stable, only the camera moves" |
| นักวิ่งแขนขาเพี้ยน | "Show the runners only as backlit silhouettes from behind, no visible limbs in detail" |
| มีตัวอักษรโผล่บนป้าย | "All banners and signage must be completely blank with no writing" |
| สีออกฟ้า-ส้ม | "Grade the shadows violet purple and the highlights warm gold, remove all teal and orange" |
| กล้องสั่น | "Perfectly smooth camera movement, gimbal stabilised, no handheld shake" |
| ถอยกล้องเร็วไป | "Slow the pull back down, make it gradual and graceful across the full duration" |
| ฝั่งซ้ายรกเกินไป | "Keep the left third of the frame empty, dark and free of detail" |
| ดูเหมือนการ์ตูน | "Photorealistic live action cinematography, not animation, not CGI" |
