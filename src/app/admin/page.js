import { redirect } from "next/navigation";
import AdminDashboard from "@/components/AdminDashboard";
import { getSession } from "@/lib/auth";
import SoftBackdrop from "@/components/SoftBackdrop";

export const metadata = { title: "ระบบหลังบ้าน | CMU Marathon 2026" };

export default async function AdminPage() {
  // ด่านตรวจจริง — src/proxy.js ดูแค่ว่ามี cookie ไหม ปลอมได้
  // ตรงนี้ตรวจลายเซ็นและวันหมดอายุ
  const session = await getSession();
  if (!session) redirect("/admin/login?from=/admin");

  return (
    <>
      <SoftBackdrop />
      <AdminDashboard username={session.username} />
    </>
  );
}
