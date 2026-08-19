/**
 * ตัวโหลดหลักของเว็บไซต์ — คลื่นน้ำกระเพื่อมอยู่ในวงกลม
 *
 * พอร์ตจากดีไซน์ Figma (Loading Animation, Community) node 3:5
 * เส้น path ของคลื่นทั้งสองเส้นคัดลอกมาจากไฟล์ต้นทางตรง ๆ ไม่ได้วาดใหม่
 * ส่วนตัว animation เขียนขึ้นเอง เพราะไฟล์ Figma เป็นภาพนิ่งไม่มี keyframe
 *
 * โครงสร้าง: วงกลมทำหน้าที่เป็น clip แล้วมีคลื่นสองชั้นเลื่อนแนวนอนอยู่ข้างใน
 * ชั้นล่างสีทอง ชั้นบนสีม่วง เลื่อนคนละความเร็วและคนละทิศ ผิวน้ำจึงไม่ซ้ำรอบ
 *
 *   <Loader />                          ขนาดปกติ ใช้แทรกในเนื้อหา
 *   <Loader size="sm" />                ขนาดเล็ก ใช้ในปุ่มหรือตาราง
 *   <Loader label="กำลังค้นหา..." />     มีข้อความกำกับ
 *   <PageLoader />                      เต็มพื้นที่ ใช้เป็น fallback ตอนเปลี่ยนหน้า
 */

const SIZES = {
  sm: "h-8 w-8",
  md: "h-14 w-14",
  lg: "h-24 w-24",
};

// เส้นคลื่นจากไฟล์ Figma — พิกัดอ้างอิงกรอบเดิมที่วงกลมอยู่ที่ (190,156) รัศมี 75
const WAVE_GOLD =
  "M-391.734 110.95C-332.781 128.779 -299.916 6.33015 -237.821 54.8078C-217.627 70.574 -218.116 78.8845 -197.921 94.6507C-135.827 143.128 -86.6868 -9.96917 -24.5925 38.5085C-4.3979 54.2747 4.05992 78.8845 24.2546 94.6507C86.3488 143.128 129.186 6.33016 191.28 54.8078C211.475 70.574 219.933 95.1839 240.127 110.95C302.222 159.428 345.059 22.6295 407.153 71.1072C427.348 86.8734 456 231 456 231H-621C-621 231 -563.791 5.55297 -520.942 18.5403C-503.374 23.8652 -478.398 54.8078 -478.398 54.8078C-478.398 54.8078 -426.596 100.407 -391.734 110.95Z";

const WAVE_PURPLE =
  "M1012.66 128.422C948.288 143.656 912.401 39.0286 844.599 80.4508C822.548 93.9224 823.082 101.023 801.031 114.495C733.229 155.917 679.572 25.1015 611.77 66.5237C589.719 79.9953 580.483 101.023 558.432 114.495C490.63 155.917 443.855 39.0286 376.053 80.4508C354.002 93.9224 337.051 101.023 315 114.495C247.198 155.917 213.802 25.1014 146 66.5237C123.949 79.9953 87 231 87 231H1263C1263 231 1200.53 38.3645 1153.74 49.4617C1134.56 54.0116 1107.29 80.4508 1107.29 80.4508C1107.29 80.4508 1050.73 119.413 1012.66 128.422Z";

function WaveCircle({ className = "" }) {
  return (
    <svg
      viewBox="115 81 150 150"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* ไล่สีตามไฟล์ Figma แต่เปลี่ยนคู่สีอุ่นจากส้ม-แดงเป็นทองของแบรนด์
            เพื่อไม่ให้มีสีที่สี่โผล่เข้ามานอกจานสีม่วง-ทองของเว็บ */}
        <linearGradient id="ldr-gold" x1="0" y1="40" x2="0" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0.05" stopColor="var(--color-gold-400)" />
          <stop offset="0.45" stopColor="var(--color-gold-500)" />
          <stop offset="1" stopColor="var(--color-gold-500)" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="ldr-purple" x1="0" y1="40" x2="0" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0.05" stopColor="var(--color-cmu-300)" />
          <stop offset="0.35" stopColor="var(--color-cmu-600)" />
          <stop offset="1" stopColor="var(--color-cmu-900)" />
        </linearGradient>
        <clipPath id="ldr-clip">
          <circle cx="190" cy="156" r="75" />
        </clipPath>
      </defs>

      {/* ขอบวงกลมจาง ๆ ให้เห็นขอบภาชนะแม้ตอนที่น้ำยังไม่เต็ม */}
      <circle
        cx="190"
        cy="156"
        r="74"
        fill="var(--color-cmu-50)"
        stroke="var(--color-cmu-100)"
        strokeWidth="2"
      />

      <g clipPath="url(#ldr-clip)">
        <g className="loader-bob">
          {/* เลื่อนคลื่นลงมาให้เส้นผิวน้ำตกอยู่กลางวงกลม
              พิกัดเดิมจากไฟล์ Figma ทำให้คลื่นสูงกว่าขอบบนของวง จึงท่วมทั้งใบ
              ชั้นทองอยู่สูงกว่าชั้นม่วง จะได้เห็นเป็นแถบทองคาดอยู่เหนือผิวน้ำม่วง */}
          <g transform="translate(0,50)">
            <g className="loader-wave-a">
              <path d={WAVE_GOLD} fill="url(#ldr-gold)" />
            </g>
          </g>
          <g transform="translate(0,78)">
            <g className="loader-wave-b">
              <path d={WAVE_PURPLE} fill="url(#ldr-purple)" />
            </g>
          </g>
        </g>
      </g>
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
      className={`flex flex-col items-center gap-2 ${className}`}
    >
      <WaveCircle className={box} />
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
