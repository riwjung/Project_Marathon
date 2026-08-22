/**
 * ป้ายสถานะการชำระเงินในตารางผู้สมัคร
 *
 * ใช้ทั้งไอคอนและข้อความ ไม่ใช้สีอย่างเดียวบอกความหมาย
 * เพราะผู้ที่แยกสีเขียว-เหลืองไม่ออกจะอ่านตารางไม่ได้เลย
 *
 * ระเบียนที่สมัครไว้ก่อนจะมีระบบชำระเงินจะไม่มีฟิลด์นี้
 * จึงตกมาที่ "ยังไม่ชำระ" ซึ่งตรงกับความจริงมากกว่าการเดาว่าจ่ายแล้ว
 */

const STATES = {
  paid: {
    label: "ชำระแล้ว",
    icon: "✓",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
    mark: "bg-emerald-500 text-white",
  },
  pending: {
    label: "ยังไม่ชำระ",
    icon: "!",
    className: "border-gold-400/50 bg-gold-400/10 text-gold-700",
    mark: "bg-gold-500 text-white",
  },
};

export default function PaymentBadge({ status }) {
  const s = STATES[status] || STATES.pending;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-semibold ${s.className}`}
    >
      <span
        aria-hidden="true"
        className={`grid h-3.5 w-3.5 place-items-center rounded-full text-[9px] font-bold ${s.mark}`}
      >
        {s.icon}
      </span>
      {s.label}
    </span>
  );
}
