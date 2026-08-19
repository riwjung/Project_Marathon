import { Suspense } from "react";
import RegistrationForm from "@/components/RegistrationForm";
import { PageLoader } from "@/components/Loader";

export const metadata = { title: "ลงทะเบียนวิ่ง | CMU Marathon 2026" };

export default function RegisterPage() {
  return (
    <Suspense fallback={<PageLoader label="กำลังโหลดแบบฟอร์ม..." />}>
      <RegistrationForm />
    </Suspense>
  );
}
