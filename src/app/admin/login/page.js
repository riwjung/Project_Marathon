import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";
import { PageLoader } from "@/components/Loader";

export const metadata = { title: "เข้าสู่ระบบเจ้าหน้าที่ | CMU Marathon 2026" };

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <LoginForm />
    </Suspense>
  );
}
