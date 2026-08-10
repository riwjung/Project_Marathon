import { Suspense } from "react";
import BibLookup from "@/components/BibLookup";

export const metadata = { title: "ตรวจสอบ Virtual BIB | CMU Marathon 2026" };

export default function BibPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-cmu-900/50">กำลังโหลด...</div>}>
      <BibLookup />
    </Suspense>
  );
}
