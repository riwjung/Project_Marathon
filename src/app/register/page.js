import { Suspense } from "react";
import RegistrationForm from "@/components/RegistrationForm";

export const metadata = { title: "ลงทะเบียนวิ่ง | CMU Marathon 2026" };

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-cmu-900/50">กำลังโหลดแบบฟอร์ม...</div>}>
      <RegistrationForm />
    </Suspense>
  );
}
