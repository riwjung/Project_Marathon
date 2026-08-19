// คอนฟิกด้านการแสดงผลของประเภทการแข่งขัน — ภาพประกอบและสีประจำประเภท
//
// แยกออกจาก src/lib/categories.js โดยตั้งใจ เพราะไฟล์นั้นเก็บกติกาการแข่งขัน
// และถูกเรียกใช้ทั้งฝั่งเซิร์ฟเวอร์และตอนตรวจสอบข้อมูลผู้สมัคร
// ไม่ควรผูกเรื่องหน้าตาเข้าไปปนกับข้อมูลที่มีผลต่อการรับสมัคร
//
// ใช้ร่วมกันระหว่างการ์ดบนหน้าแรกและหน้า /categories

export const CATEGORY_BG = {
  FUN: "/categories/cat-fun.jpg", // วัดพระธาตุดอยสุเทพ
  MINI: "/categories/cat-mini.jpg", // รถแดง
  HALF: "/categories/cat-half.jpg", // ช้าง
  FULL: "/categories/cat-full.jpg", // ประตูท่าแพ
};

// สีประจำแต่ละประเภท เข้ากับสีของภาพในการ์ดนั้น
// ตอนปกติการ์ดเป็นพื้นขาวธรรมดา สีทั้งหมดจะปรากฏเมื่อ hover เท่านั้น
//
// ต้องเขียนชื่อคลาสเป็นข้อความเต็มทุกตัว เพราะ Tailwind สแกนหาชื่อคลาสจากซอร์ส
// ถ้าประกอบด้วยตัวแปร เช่น `bg-${color}-500` จะไม่ถูกสร้าง CSS ให้ และสีจะหายไปเงียบ ๆ
//
//   tint   ชั้นสีพื้นหลัง
//   border ใช้กับการ์ดหน้า /categories ที่ใช้ border
//   ring   ใช้กับการ์ดหน้าแรกที่ใช้ ring
//   chip   ป้ายรุ่นอายุในหน้า /categories
export const CATEGORY_THEME = {
  FUN: {
    tint: "bg-gradient-to-br from-gold-400/8 via-gold-400/14 to-gold-400/30",
    border: "group-hover:border-gold-400/45",
    // ชุดที่แสดงตลอดเวลา ใช้ในหน้า /categories ที่ไม่ต้องรอ hover
    borderStatic: "border-gold-400/45",
    chipStatic: "bg-gold-400/20",
    ring: "group-hover:ring-gold-400/45",
    chip: "group-hover:bg-gold-400/20",
  },
  MINI: {
    tint: "bg-gradient-to-br from-brick-500/8 via-brick-500/12 to-brick-500/25",
    border: "group-hover:border-brick-500/40",
    // ชุดที่แสดงตลอดเวลา ใช้ในหน้า /categories ที่ไม่ต้องรอ hover
    borderStatic: "border-brick-500/40",
    chipStatic: "bg-brick-500/15",
    ring: "group-hover:ring-brick-500/40",
    chip: "group-hover:bg-brick-500/15",
  },
  HALF: {
    tint: "bg-gradient-to-br from-sage-500/8 via-sage-500/14 to-sage-500/28",
    border: "group-hover:border-sage-500/45",
    // ชุดที่แสดงตลอดเวลา ใช้ในหน้า /categories ที่ไม่ต้องรอ hover
    borderStatic: "border-sage-500/45",
    chipStatic: "bg-sage-500/18",
    ring: "group-hover:ring-sage-500/45",
    chip: "group-hover:bg-sage-500/18",
  },
  FULL: {
    tint: "bg-gradient-to-br from-cmu-600/8 via-cmu-600/12 to-cmu-600/25",
    border: "group-hover:border-cmu-600/40",
    // ชุดที่แสดงตลอดเวลา ใช้ในหน้า /categories ที่ไม่ต้องรอ hover
    borderStatic: "border-cmu-600/40",
    chipStatic: "bg-cmu-600/15",
    ring: "group-hover:ring-cmu-600/40",
    chip: "group-hover:bg-cmu-600/15",
  },
};
