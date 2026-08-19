import { Suspense } from "react";
import BibLookup from "@/components/BibLookup";
import { PageLoader } from "@/components/Loader";

export const metadata = { title: "ตรวจสอบ Virtual BIB | CMU Marathon 2026" };

export default function BibPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <BibLookup />
    </Suspense>
  );
}
