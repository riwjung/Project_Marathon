// UI ระหว่างเปลี่ยนหน้า — Next.js App Router จะแสดงไฟล์นี้อัตโนมัติ
// เป็น Suspense fallback ให้ทุกเส้นทางที่อยู่ใต้ app/ ระหว่างที่หน้าปลายทางยังโหลดไม่เสร็จ

import { PageLoader } from "@/components/Loader";

export default function Loading() {
  return <PageLoader />;
}
