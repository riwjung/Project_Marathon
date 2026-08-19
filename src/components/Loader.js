/**
 * ตัวโหลดหลักของเว็บไซต์ — หยดสามหยดที่ผุดขึ้นไล่กันเป็นจังหวะ
 *
 * ใช้ Tailwind ร่วมกับ keyframes ใน globals.css แทน styled-components
 * เพื่อไม่ต้องเพิ่ม dependency และไม่ต้องตั้ง SSR registry ให้ CSS-in-JS
 *
 * รูปทรงหยดใช้สี currentColor จึงเปลี่ยนสีได้จากคลาส text-* ของตัวครอบ
 * ค่าตั้งต้นคือ text-cmu-600 ให้เข้ากับสีหลักของเว็บไซต์
 *
 *   <Loader />                          ขนาดปกติ ใช้แทรกในเนื้อหา
 *   <Loader size="sm" />                ขนาดเล็ก ใช้ในปุ่มหรือตาราง
 *   <Loader label="กำลังค้นหา..." />     มีข้อความกำกับ
 *   <PageLoader />                      เต็มพื้นที่ ใช้เป็น fallback ตอนเปลี่ยนหน้า
 */

const SIZES = {
  sm: "h-6 w-6",
  md: "h-10 w-10",
  lg: "h-[50px] w-[50px]",
};

function Blob() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <path
        fill="currentColor"
        d="M158 77c6 23-8 48-28 63-21 16-49 21-68 8-19-12-28-43-20-68s33-45 58-45c26 0 52 20 58 42z"
      />
    </svg>
  );
}

export default function Loader({ size = "md", label, className = "" }) {
  const box = SIZES[size] || SIZES.md;

  return (
    <div
      // role=status ทำให้โปรแกรมอ่านหน้าจอประกาศสถานะเมื่อตัวโหลดปรากฏ
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center gap-2 text-cmu-600 ${className}`}
    >
      <div className="flex items-center justify-center">
        <span className={`loader-blob -mx-1 ${box}`}>
          <Blob />
        </span>
        <span className={`loader-blob -mx-1 ${box}`}>
          <Blob />
        </span>
        <span className={`loader-blob -mx-1 ${box}`}>
          <Blob />
        </span>
      </div>
      {/* ข้อความสำหรับผู้ใช้ทั่วไป ถ้าไม่ส่ง label มาจะเหลือเฉพาะข้อความสำหรับ
          โปรแกรมอ่านหน้าจอ เพื่อไม่ให้หน้าจอว่างเปล่าโดยไม่มีคำอธิบายใด ๆ */}
      {label ? (
        <p className="text-sm text-cmu-900/55">{label}</p>
      ) : (
        <span className="sr-only">กำลังโหลด</span>
      )}
    </div>
  );
}

/** ตัวโหลดแบบเต็มพื้นที่ ใช้เป็น fallback ตอนเปลี่ยนหน้าหรือรอ Suspense */
export function PageLoader({ label = "กำลังโหลด..." }) {
  return (
    <div className="grid min-h-[60vh] place-items-center px-4">
      <Loader size="lg" label={label} />
    </div>
  );
}
