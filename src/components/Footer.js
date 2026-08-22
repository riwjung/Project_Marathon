import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-24 bg-cmu-900 text-cmu-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold text-white">CMU MARATHON 2026</p>
          <p className="mt-2 text-sm text-cmu-100/70">
            มหาวิทยาลัยเชียงใหม่ 239 ถ.ห้วยแก้ว ต.สุเทพ อ.เมือง จ.เชียงใหม่ 50200
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">ลิงก์ที่เกี่ยวข้อง</p>
          <ul className="mt-3 space-y-2 text-sm text-cmu-100/70">
            <li><Link href="/categories" className="hover:text-white">ประเภทการแข่งขัน</Link></li>
            <li><Link href="/course" className="hover:text-white">เส้นทางวิ่ง</Link></li>
            <li><Link href="/bib" className="hover:text-white">ตรวจสอบหมายเลข BIB</Link></li>
            {/* prefetch={false} เพราะหน้านี้ต้องล็อกอิน การ prefetch ตอนยังไม่ล็อกอิน
                จะได้ผลลัพธ์ "เด้งกลับหน้า login" มาเก็บไว้ใน Router Cache
                แล้วไปรบกวนการนำทางหลังล็อกอินสำเร็จ */}
            <li><Link href="/admin" prefetch={false} className="hover:text-white">ระบบสำหรับเจ้าหน้าที่</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">ติดต่อเรา</p>
          <ul className="mt-3 space-y-2 text-sm text-cmu-100/70">
            <li>อีเมล: cmumarathon@cmu.ac.th</li>
            <li>โทร: 053-943-000</li>
            <li>
              <a
                href="https://www.facebook.com/cmumarathon/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Facebook: CMU Marathon
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-cmu-100/50">
        © 2026 Chiang Mai University — จัดทำเพื่อการศึกษา รายวิชา 953712 Software Frontend Development
      </div>
    </footer>
  );
}
